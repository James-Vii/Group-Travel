import AboutUs from "@/components/landing-page/AboutUs";
import LandingBanner from "@/components/landing-page/Banner";
import TravelOne from "@/components/landing-page/travel-steps/TravelOne";
import TravelThree from "@/components/landing-page/travel-steps/TravelThree";
import TravelTwo from "@/components/landing-page/travel-steps/TravelTwo";
import TravelNeeds from "@/components/landing-page/TravelNeeds";
import TripTypes from "@/components/landing-page/TripTypes";

export default function LandingPage(){
  return (
    <div>
      <LandingBanner />
      <AboutUs />
      <TravelNeeds />

      {/* Travel Steps */}
      <TravelOne />
      <TravelTwo />
      <TravelThree />

      <TripTypes />
    </div>
  )
}