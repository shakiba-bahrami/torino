import { searchTours, getTourById } from "@/core/demo/tourService";

export const serverFetch = async (
  endpoint,
  cache = { cache: "force-cache" },
  searchParams
) => {
  if (endpoint === "/tour") {
    return searchTours(searchParams);
  }

  if (endpoint?.startsWith("/tour/")) {
    const tour = getTourById(endpoint.split("/").pop());

    if (!tour) {
      throw new Error("Tour not found");
    }

    return tour;
  }

  throw new Error(`Unknown demo endpoint: ${endpoint}`);
};
