"use client";

import { useSearchParams } from "next/navigation";
import { searchTours } from "@/core/demo/tourService";
import TourList from "./TourList";
import EmptyState from "../EmptyState";

export default function DemoTourResults() {
  const searchParams = useSearchParams();
  const tours = searchTours(Object.fromEntries(searchParams.entries()));
  return tours.length ? <TourList toursData={tours} /> : <EmptyState />;
}
