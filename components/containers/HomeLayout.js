import { Suspense } from "react";
import { searchTours } from "@/core/demo/tourService";
import Banner from "../Banner";
import TourList from "../TourList/TourList";
import TourSearchSection from "../TourSearchSection";
import DemoTourResults from "../TourList/DemoTourResults";
import PhonePurchase from "../PhonePurchase";
import WhyTorino from "../WhyTorino";

function HomeLayout() {
  return (
    <div>
      <Banner />
      <Suspense fallback={<div className="min-h-[70px]" aria-hidden="true" />}>
        <TourSearchSection />
      </Suspense>
      <Suspense fallback={<TourList toursData={searchTours()} />}>
        <DemoTourResults />
      </Suspense>
      <PhonePurchase />
      <WhyTorino />
    </div>
  );
}

export default HomeLayout;
