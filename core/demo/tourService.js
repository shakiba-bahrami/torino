import fixtures from "./tours.json";
import { publicAsset } from "./publicAsset";

const DAY = 86400000;

function getTours() {
  const today = new Date(`${process.env.NEXT_PUBLIC_DEMO_BUILD_DATE}T00:00:00Z`);
  today.setUTCHours(0, 0, 0, 0);

  const firstDate = Math.min(
    ...fixtures.map(tour => Date.parse(tour.startDate))
  );

  const offset = today.getTime() + 7 * DAY - firstDate;

  return fixtures.map(tour => ({
    ...tour,
    image: publicAsset(tour.image),
    startDate: new Date(
      Date.parse(tour.startDate) + offset
    ).toISOString(),
    endDate: new Date(
      Date.parse(tour.endDate) + offset
    ).toISOString()
  }));
}

export function searchTours(params = {}) {
  const {
    originId,
    destinationId,
    startDate,
    endDate
  } = params || {};

  return getTours().filter(tour => {
    if (originId && String(tour.origin.id) !== String(originId))
      return false;

    if (destinationId && String(tour.destination.id) !== String(destinationId))
      return false;

    if (startDate && Date.parse(tour.startDate) < Date.parse(startDate))
      return false;

    if (endDate && Date.parse(tour.endDate) > Date.parse(endDate))
      return false;

    return true;
  });
}

export function getTourById(id) {
  return getTours().find(tour => tour.id === id);
}
