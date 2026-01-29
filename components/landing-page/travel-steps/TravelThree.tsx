import Wrapper from "@/components/Wrapper";
import Image from "next/image";
import { Inria_Serif } from "next/font/google";

const inriaSerif = Inria_Serif({
    subsets: ["latin"],
    weight: ["700"]
})

export default function TravelThree(){
    return(
        <Wrapper className="py-16">
            <div className="bg-[#F0E9FF] rounded-2xl p-3 flex flex-col md:flex-row gap-3 items-center">
                <div className="flex-1 relative aspect-[2/3] lg:aspect-[311/348] w-full ">
                    <Image
                    src="/images/landing-page/step3.jpg"
                    alt="Call"
                    fill
                    className="rounded-2xl object-cover"
                    />
                </div>

                <div className="flex-1 flex flex-col gap-6 mx-auto bg-white lg:bg-transparent py-[81.5px] px-6 lg:px-16 shrink-0">
                    <span className={`${inriaSerif.className} bg-white py-[9px] px-4 rounded-full w-fit`}>Step 3</span>
                    <h2 className="font-instrument text-2xl lg:text-6xl">
                        Schedule a Call!
                    </h2>
                    <p className="font-neue-montreal text-[#6C6C6C] text-sm lg:text-base">
                        We’d love to chat with you to learn more about what you’re looking for,
                        explain the process and answer your questions! You can find a time to chat with us below:
                    </p>
                    <button className="bg-primary text-white font-neue-montreal rounded-full w-fit py-[14.5px] px-6 hover:bg-[#6D0059] hover:text-white transition-colors hover:cursor-pointer">
                        Let’s Chat
                    </button>
                </div>
            </div>
        </Wrapper>
    )
}