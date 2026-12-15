import { z } from "zod";


export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "نام را وارد کنید"),
  lastName: z.string().min(1, "نام خانوادگی را وارد کنید"),
  nationalCode: z.literal("0000000000", { message: "کد ملی آزمایشی: ده صفر" }),
  gender: z.enum(["male", "female"], {
    message: "جنسیت را انتخاب کنید",
  }),
  birthDate: z.string().min(1, "تاریخ تولد را وارد کنید"),
});

export const emailSchema = z.object({
  email: z.string().email("ایمیل معتبر وارد کنید"),
});

export const bankAccountSchema = z.object({
  payment: z.object({
    shaba_code: z
      .string()
      .regex(/^IR0{23}\d$/, "فقط شماره شبای آزمایشی مجاز است"),

    debitCard_code: z.string().regex(/^0{15}\d$/, "فقط شماره کارت آزمایشی مجاز است"),

    accountIdentifier: z.string().regex(/^0{5}\d$/, "فقط شماره حساب آزمایشی مجاز است"),
  }),
});
