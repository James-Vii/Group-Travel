import Image from "next/image";
import Wrapper from "../Wrapper";

export default function LandingBanner(){
    return (
        <div className="relative h-[calc(100vh-115px)] w-full">
            <Image src='/images/landing-page/landing_banner.png' alt="Banner" fill className="object-cover object-[70%_50%]" sizes="100vw"/>
            <div className="absolute -bottom-10 left-0 right-0 h-[35%] xl:h-[244px] bg-gradient-to-t from-white from-[20%] to-transparent to-[80%]" />
            <Wrapper className="absolute inset-0">
                <h1 className="font-instrument text-white text-center max-w-[1051px] mx-auto text-5xl md:text-[100px] pt-[135px]">
                    Purposeful company travel, expertly designed.
                </h1>
            </Wrapper>
        </div>
    )
}
