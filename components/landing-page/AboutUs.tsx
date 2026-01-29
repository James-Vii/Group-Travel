import Image from "next/image";
import Wrapper from "../Wrapper";
import Link from "next/link";

export default function AboutUs() {
  return (
    <Wrapper className="py-15 lg:py-25 flex flex-col gap-15">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="size-fit flex flex-row gap-2 items-center border border-border rounded-lg p-2 shadow-[0px_1px_2px_0px_#6666661A]">
            <Image src="/dots-grid.svg" alt="Grid" width={14} height={14} />
            <span className="text-primary font-neue-montreal text-sm">
              ABOUT US
            </span>
        </div>

        <div>
          <h2 className="text-[32px] lg:text-6xl  font-instrument">
            Mexico business travel and group event logistics - made easy.
          </h2>

          <p className="mt-6 text-[#6C6C6C] text-sm lg:text-xl font-neue-montreal">
            We are former resort executives, certified travel advisors, and
            seasoned event coordinators specializing in orchestrating group
            travel experiences in Mexico tailored to your company’s goals. From
            beachside board meetings, conferences to incentive retreats, we
            manage every detail start to finish.
          </p>
          <br />
          <p className="text-[#6C6C6C] text-sm lg:text-xl font-neue-montreal">
            Great team experiences don’t plan themselves, but we do.
          </p>
        </div>
      </div>

      <div className="flex flex-col-reverse lg:flex-row justify-between gap-2 lg:gap-6">
        <div className="flex flex-row gap-2 lg:gap-6 flex-1">
          <div className="relative w-full aspect-[13/20]">
            <Image
              src="/images/landing-page/about_us_img1.png"
              alt="Image 1"
              className="rounded-2xl object-cover"
              fill
              sizes="(max-width: 1024px) 50vw, 260px"
            />
          </div>
          <div className="relative w-full aspect-[13/20]">
            <Image
              src="/images/landing-page/about_us_img2.png"
              alt="Image 2"
              className="rounded-2xl object-cover"
              fill
              sizes="(max-width: 1024px) 50vw, 260px"
            />
          </div>
        </div>

        <div className="relative w-full aspect-video flex-1">
          <Image
            src="/images/landing-page/about_us_img3.png"
            alt="Image 3"
            className="rounded-2xl object-cover"
            fill
            sizes="(max-width: 1024px) 50vw, 712px"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <span className="text-[#6C6C6C] text-xl font-neue-montreal">
          Click below to get started.
        </span>
        <Link
          href="/"
          className="text-white text-center font-neue-montreal bg-primary rounded-full py-[14.5px] px-6 font-medium hover:bg-[#6D0059] transition-colors hover:cursor-pointer"
        >
          Tell Us About Your Event!
        </Link>
      </div>
    </Wrapper>
  );
}

