
import { travelKind } from "./travelKind";
import { getTourDuration, toPersianDigits } from "./formatters";

const getTourSummary = (tour) => {
  const date = new Date(tour.startDate);

  const month = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    month: "long",
    timeZone: "UTC",
  }).format(date);

  const monthName = `${month} ماه`;

  const duration = getTourDuration(tour.startDate, tour.endDate);

  const durationDays =
    duration && Number.isFinite(duration.days) && duration.nights >= 0
      ? `${toPersianDigits(duration.days)} روزه`
      : "مدت نامشخص";

  const myTravelKind = travelKind(tour.fleetVehicle);

  return `${monthName} . ${durationDays} - ${myTravelKind} - ${tour.options[1]} ${tour.options[0]}`;
};

export { getTourSummary };
