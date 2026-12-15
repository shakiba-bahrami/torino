import { AxiosError } from "axios";
import { getTourById } from "./tourService";

const STORAGE_KEY = "torino-demo-v1";

function initialState() {
  return {
    profile: {
      id: "demo-user",
      mobile: "09120000000",
      email: "demo@example.com",
      firstName: "مسافر",
      lastName: "آزمایشی",
      nationalCode: "0000000000",
      birthDate: "1995-01-01",
      gender: "female",
      payment: {
        shaba_code: "IR" + "0".repeat(24),
        debitCard_code: "0".repeat(16),
        accountIdentifier: "000000"
      }
    },
    basket: null,
    tours: [],
    transactions: []
  };
}

function readState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialState();
  } catch {
    return initialState();
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const MOBILE = "09120000000";
const OTP = "123456";
const ACCESS_TOKEN = "torino-demo-access";
const REFRESH_TOKEN = "torino-demo-refresh";

export async function demoAdapter(config) {
  const method = config.method?.toUpperCase();
  const path = "/" + config.url.replace(/^\/+/, "");

  const body =
    typeof config.data === "string"
      ? JSON.parse(config.data)
      : config.data || {};

  function respond(data, status = 200) {
    const response = {
      data,
      status,
      statusText: String(status),
      headers: {},
      config,
      request: null
    };

    if (status >= 400) {
      throw new AxiosError(
        data.message,
        "ERR_BAD_REQUEST",
        config,
        null,
        response
      );
    }

    return response;
  }

  if (method === "POST" && path === "/auth/send-otp") {
    if (body.mobile !== MOBILE) {
      return respond({
        message: "لطفا شماره آزمایشی را وارد کنید."
      }, 400);
    }

    return respond({
      message: "کد ورود آزمایشی آماده است.",
      code: OTP
    });
  }

  if (method === "POST" && path === "/auth/check-otp") {
    if (body.mobile !== MOBILE || String(body.code) !== OTP) {
      return respond({
        message: "کد تایید اشتباه است."
      }, 400);
    }

    return respond({
      accessToken: ACCESS_TOKEN,
      refreshToken: REFRESH_TOKEN
    });
  }

  if (method === "POST" && path === "/auth/refresh-token") {
    if (body.refreshToken !== REFRESH_TOKEN) {
      return respond({
        message: "نشست آزمایشی معتبر نیست."
      }, 401);
    }

    return respond({
      accessToken: ACCESS_TOKEN
    });
  }

  if (config.headers?.Authorization !== `Bearer ${ACCESS_TOKEN}`) {
    return respond({
      message: "ابتدا وارد حساب کاربری شوید."
    }, 401);
  }


  const state = readState();

  if (method === "GET" && path === "/user/profile") {
    return respond(state.profile);
  }

  if (method === "PUT" && path === "/user/profile") {
    if (body.nationalCode !== undefined && body.nationalCode !== "0000000000") {
      return respond({ message: "فقط کد ملی آزمایشی مجاز است." }, 400);
    }

    const fields = ["firstName", "lastName", "email", "nationalCode", "gender", "birthDate"];
    for (const field of fields) {
      if (typeof body[field] === "string") state.profile[field] = body[field];
    }

    if (body.payment) {
      const p = body.payment;
      if (!/^IR0{23}\d$/.test(p.shaba_code) || !/^0{15}\d$/.test(p.debitCard_code) || !/^0{5}\d$/.test(p.accountIdentifier)) {
        return respond({ message: "فقط اطلاعات بانکی آزمایشی مجاز است." }, 400);
      }
      state.profile.payment = {
        shaba_code: p.shaba_code,
        debitCard_code: p.debitCard_code,
        accountIdentifier: p.accountIdentifier
      };
    }
    saveState(state);
    return respond({ message: "اطلاعات آزمایشی ذخیره شد." });
  }

  if (method === "GET" && path === "/basket") {
    return respond(state.basket);
  }

  if (method === "PUT" && path.startsWith("/basket/")) {
    const tour = getTourById(path.split("/").pop());
    if (!tour) return respond({ message: "تور پیدا نشد." }, 404);
    state.basket = tour;
    saveState(state);
    return respond({ message: "تور به سبد خرید اضافه شد." });
  }

  if (method === "POST" && path === "/order") {
    if (!state.basket) return respond({ message: "سبد خرید خالی است." }, 409);
    if (body.nationalCode !== "0000000000") return respond({ message: "از کد ملی آزمایشی استفاده کنید." }, 400);
    const id = globalThis.crypto.randomUUID();
    state.tours.unshift({ ...state.basket });
    state.transactions.unshift({
      id,
      createdAt: new Date().toISOString(),
      amount: state.basket.price,
      type: "Purchase"
    });
    state.basket = null;
    saveState(state);
    return respond({ message: "رزرو آزمایشی با موفقیت ثبت شد." });
  }

  if (method === "GET" && path === "/user/tours") return respond(state.tours);
  if (method === "GET" && path === "/user/transactions") return respond(state.transactions);

  return respond({ message: "مسیر آزمایشی پیدا نشد." }, 404);
}
