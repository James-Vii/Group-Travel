import Wrapper from "@/components/Wrapper";
import { Inria_Serif } from "next/font/google";
import Image from "next/image";
import StackPhotos from "../StackPhotos";

const inriaSerif = Inria_Serif({
    subsets: ["latin"],
    weight: ["700"]
})

export default function TravelTwo(){
    
    return (
        <Wrapper className="flex flex-col-reverse lg:flex-row gap-y-15 lg:gap-3 py-15 lg:py-25 items-center">
            <div className="flex flex-col gap-6 flex-1 items-center">
                <span className={`${inriaSerif.className} bg-[#F5F5F5] py-[9px] px-4 rounded-full w-fit self-start text-xs lg:text-base`}>Step 2</span>
                <h2 className="font-instrument text-[32px] lg:text-6xl/20">
                    Need help bringing your group’s next big trip or event to life? That’s what we do!
                </h2>

                <StackPhotos className="block lg:hidden mb-[114.22px]" />

                <button className="bg-primary text-white py-[14.5px] px-6 rounded-full w-fit hover:bg-[#6D0059] self-start transition-colors hover:cursor-pointer">
                    Fill Out Our Event Questionnaire
                </button>
            </div>

            <StackPhotos className="hidden lg:block" />
        </Wrapper>
    )
}