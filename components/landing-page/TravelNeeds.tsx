import Image from "next/image";
import Wrapper from "../Wrapper";

export default function TravelNeeds(){
    return(
        <div className="bg-[#F0E9FF] py-15 lg:py-25">
            <Wrapper className="flex flex-col gap-10 lg:gap-15">
                <h2 className="text-[32px] lg:text-6xl/20 font-instrument max-w-[658px] mx-auto text-center">
                    How we support your company travel needs:
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="bg-[#FFC7F5] rounded-2xl flex flex-col gap-[26px] lg:gap-[66px] p-6 pt-[50px] items-center">
                        <Image
                            src="/images/landing-page/magnifying_glass.svg"
                            alt="Magnifying Glass"
                            width={141.42}
                            height={160} />

                        <div className="text-center flex flex-col gap-3">
                            <h3 className="font-instrument text-2xl">
                                Venue Sourcing, Negotiations + Room Block Management
                            </h3>
                            <p className="font-neue-montreal text-[#804D77] text-sm lg:text-base">Leave the research, contracts and travel bookings to us.</p>
                        </div>
                    </div>

                    <div className="bg-[#FFC7F5] rounded-2xl flex flex-col gap-[26px] lg:gap-[66px] p-6 pt-[50px] items-center">
                        <Image
                            src="/images/landing-page/Tablet.svg"
                            alt="Tablet"
                            width={141.39}
                            height={160} />

                        <div className="text-center flex flex-col gap-3">
                            <h3 className="font-instrument text-2xl">
                                Itinerary + Event <br /> Planning
                            </h3>
                            <p className="font-neue-montreal text-[#804D77] text-sm lg:text-base">
                                We’ll help you create an incredible experience for your team that motivates and inspires.
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#FFC7F5] rounded-2xl flex flex-col gap-[26px] lg:gap-[66px] p-6 pt-[50px] items-center">
                        <Image
                            src="/images/landing-page/phone.svg"
                            alt="Phone"
                            width={108.95}
                            height={160} />

                        <div className="text-center flex flex-col gap-3">
                            <h3 className="font-instrument text-2xl">
                                Custom Event App + <br /> Registration
                            </h3>
                            <p className="font-neue-montreal text-[#804D77] text-sm lg:text-base">
                                We provide all the technology to keep your event running smooth and on time.
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#FFC7F5] rounded-2xl flex flex-col gap-[26px] lg:gap-[66px] p-6 pt-[50px] items-center">
                        <Image
                            src="/images/landing-page/box.svg"
                            alt="box"
                            width={88.89}
                            height={160} />

                        <div className="text-center flex flex-col gap-3">
                            <h3 className="font-instrument text-2xl">
                                Personal Group Concierge Services
                            </h3>
                            <p className="font-neue-montreal text-[#804D77] text-sm lg:text-base">
                                Rooms, flights, airport transfers and private group check-ins - we’ve got you covered from A to Z.
                            </p>
                        </div>
                    </div>
                </div>
            </Wrapper>
        </div>
    )
}
