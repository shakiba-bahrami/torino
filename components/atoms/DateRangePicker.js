import { DatePicker } from "zaman";
import { LuCalendarDays } from "react-icons/lu";
import { dateFormatter, toPersianDigits } from "@/core/utils/formatters";
import { useState } from "react";

function DateRangePicker({ setValue, clearFilter }) {
  const [selectedRange, setSelectedRange] = useState({ from: "", to: "" });
  const [key, setKey] = useState(0);

  const hasRange = Boolean(selectedRange.from || selectedRange.to);

  const handleClear = () => {
    setValue("startDate", "");
    setValue("endDate", "");
    setSelectedRange({ from: "", to: "" });
    clearFilter(["startDate", "endDate"]);
    setKey((prev) => prev + 1);
  };

const formatJalaliDate = (date) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
};

  const dateChangeHandler = (e) => {
    const from = e?.from ? dateFormatter(e.from) : "";
    const to = e?.to ? dateFormatter(e.to) : "";

    setSelectedRange({ from, to });
    setValue("startDate", from);
    setValue("endDate", to);
  };

  return (
    <div className="md:flex-1 relative isolate mt-[15px] md:mt-0">
      {!hasRange && (
        <div className="absolute inset-0 z-10 flex items-center justify-center gap-1 pointer-events-none md:left-auto">
          <LuCalendarDays className="w-[18px] md:w-[24px] text-black/50 md:text-[#2c2c2c]" />
          <span className="text-[14px] text-black/50 md:text-[#2c2c2c] md:text-[18px]">
            تاریخ
          </span>
        </div>
      )}

      {hasRange && (
        <>
          <div className="absolute inset-y-0 right-0 left-[36px] z-10 flex flex-col justify-center pr-[14px] text-right pointer-events-none">
            <span className="text-[14px] leading-[20px] text-black/70">
             از: {formatJalaliDate(selectedRange.from)}
            </span>
            <span className="text-[11px] md:text-[12px] leading-[16px] text-black/70">
              تا: {formatJalaliDate(selectedRange.to)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="absolute left-[10px] top-1/2 z-20 -translate-y-1/2 text-[18px] leading-none"
          >
            ×
          </button>
        </>
      )}

      <DatePicker
        key={key}
        range
        locale="fa"
	inputAttributes={{
  id: "tour-date-range",
  "aria-label": "بازه تاریخ سفر",
  autoComplete: "off",
}}
        onChange={dateChangeHandler}
        accentColor="#28a745"
        round="x2"
        className="rounded-[16px] !bg-white border !border-[#00000040] w-full"
        inputClass={`w-full ${
          hasRange ? "h-[60px]" : "h-[47px]"
        } rounded-[12px] border border-black/15 md:border-none text-transparent caret-transparent`}
      />
    </div>
  );
}

export default DateRangePicker;