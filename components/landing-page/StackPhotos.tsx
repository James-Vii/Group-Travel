import Image from "next/image";

interface StackPhotosProps {
    className?: string
}

export default function StackPhotos({ className = '' }: StackPhotosProps){
    return(
        <div className={`relative max-w-3xs xl:max-w-[600px] aspect-[15/17] w-full flex-1 ${className}`}>
            <div className="absolute top-15 left-4 aspect-[15/17] w-full max-w-[600px] rounded-2xl overflow-hidden rotate-[11.74deg]">
                <Image 
                    src="/images/landing-page/step2_back.png"
                    alt="Back Image"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width: 1024px) 100dw, 600px"/>
            </div>

            <div className="absolute top-7 left-2 aspect-[15/17] w-full max-w-[600px] rounded-2xl overflow-hidden rotate-[5.74deg]">
                <Image 
                    src="/images/landing-page/step2_middle.png"
                    alt="Back Image"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width: 1024px) 100dw, 600px"/>
            </div>

            <div className="absolute top-0 rounded-2xl aspect-[15/17] w-full max-w-[600px] overflow-hidden">
                <Image 
                    src="/images/landing-page/step2_front.jpg"
                    alt="Back Image"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width: 1024px) 100dw, 600px" />
            </div>
        </div>
    )
}
