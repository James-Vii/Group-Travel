import Wrapper from "@/components/Wrapper";
import { Inria_Serif } from "next/font/google";
import Image from "next/image";

const inriaSerif = Inria_Serif({
    subsets: ["latin"],
    weight: ["700"]
})

export default function TravelOne(){
    return (
        <Wrapper className="py-25 flex flex-col gap-12">
            <div className="flex flex-col gap-3 items-center">
                <span className={`${inriaSerif.className} bg-[#F5F5F5] py-[9px] px-4 rounded-full text-xs lg:text-base`}>Step 1</span>
                <h2 className="text-[32px] lg:text-6xl/20 font-instrument max-w-[658px] mx-auto text-center">
                    Choose your group travel starting point:
                </h2>
            </div>

            <div className="flex flex-wrap gap-6 justify-center">
                {/* VIA CORE */}
                <div className="flex flex-col gap-2 flex-1 min-w-[300px] rounded-2xl bg-[#F0E9FF] p-2">
                    <div className="h-45 relative shrink-0">
                        <Image 
                            src="/images/landing-page/step1_img1.png"
                            alt="Step 1"
                            fill 
                            className="object-cover object-top md:object-[50%_15%] rounded-xl"/>
                    </div>

                    <div className="flex flex-col p-3 gap-10 justify-between h-full">
                        <div className="flex flex-col p-3 gap-4">
                            <span className="bg-[#F5E160] py-[6px] px-4 rounded-full w-fit font-neue-montreal font-medium text-primary text-xs lg:text-sm">VIA CORE</span>
                            <div className="flex flex-col gap-2">
                                <h3 className="font-instrument text-2xl lg:text-[32px] leading-[1.4]">The foundation to effortless group travel</h3>
                                <p className="font-neue-montreal text-[#6C6C6C] leading-[1.5] text-sm lg:text-base">
                                    Includes expert venue sourcing, contract negotiation, room block management, 
                                    flight coordination, and airport transfers - everything your group needs to get moving with confidence.
                                </p>
                            </div>
                        </div>
                        <button className="w-fit border border-primary text-primary font-medium rounded-full py-[14.5px] px-6 font-neue-montreal">
                            Free - Learn More
                        </button>
                    </div>
                </div>

                {/* VIA PLUS */}
                <div className="flex flex-col gap-2 flex-1 min-w-[300px] rounded-2xl bg-[#FFEAFB] p-2">
                    <div className="h-45 relative shrink-0">
                        <Image 
                            src="/images/landing-page/step1_img2.png"
                            alt="Step 2"
                            fill 
                            className="object-cover object-[50%_75%] rounded-xl"/>
                    </div>

                    <div className="flex flex-col p-3 gap-10 justify-between h-full">
                        <div className="flex flex-col p-3 gap-4">
                            <span className="bg-[#F5E160] py-[6px] px-4 rounded-full w-fit font-neue-montreal font-medium text-primary text-xs lg:text-sm">VIA PLUS</span>
                            <div className="flex flex-col gap-2">
                                <h3 className="font-instrument text-2xl lg:text-[32px] leading-[1.4]">Smarter planning. Stronger Engagement</h3>
                                <p className="font-neue-montreal text-[#6C6C6C] leading-[1.5] text-sm lg:text-base">
                                    Everything in VIA Core, plus a custom event website, app-based registration,
                                    and segmented group communications for a more personalized and organized attendee experience.
                                </p>
                            </div>
                        </div>

                        <button className="w-fit border border-primary text-primary font-medium rounded-full py-[14.5px] px-6 font-neue-montreal hover:bg-[#6D0059] hover:text-white transition-colors hover:cursor-pointer">
                            Free - Learn More
                        </button>
                    </div>
                </div>

                {/* VIA PRO */}
                <div className="flex flex-col gap-2 flex-1 min-w-[300px] rounded-2xl bg-[#E2F4FF] p-2">
                    <div className="h-45 relative shrink-0">
                        <Image 
                            src="/images/landing-page/step1_img3.png"
                            alt="Step 3"
                            fill 
                            className="object-cover object-top md:object-center rounded-xl"/>
                    </div>

                    <div className="flex flex-col p-3 gap-10 justify-between h-full">
                        <div className="flex flex-col gap-4">
                            <span className="bg-[#F5E160] py-[6px] px-4 rounded-full w-fit font-neue-montreal font-medium text-primary text-xs lg:text-sm">VIA PRO</span>
                            <div className="flex flex-col gap-2">
                                <h3 className="font-instrument text-2xl lg:text-[32px] leading-[1.4]">Your Event Experience- Elevated</h3>
                                <p className="font-neue-montreal text-[#6C6C6C] leading-[1.5] text-sm lg:text-base">
                                    Includes all VIA Plus features with private check-in, professional badging, and a dedicated concierge,
                                    delivering white-glove service from arrival to departure.
                                </p>
                            </div>
                        </div>

                        <button className="w-fit border border-primary text-primary font-medium rounded-full py-[14.5px] px-6 font-neue-montreal hover:bg-[#6D0059] hover:text-white transition-colors hover:cursor-pointer">
                            Free - Learn More
                        </button>
                    </div>
                </div>

            </div>
        </Wrapper>
    )
}