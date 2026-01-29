import Image from "next/image";

export default function Footer() {
  return (
    <footer>
      {/* Top Gradient Section */}
     <section
  className="gap-[64px] 
             px-[24px] py-[24px]
             max-lg:gap-[48px] max-md:gap-[32px] max-sm:gap-[20px]
             max-lg:px-[24px] max-md:px-[20px] max-sm:px-[16px]
             max-lg:py-[32px] max-md:py-[28px] max-sm:py-[24px]"
  style={{
    background: "linear-gradient(180deg, #FFFFFF 0%, #442784 100%)",
  }}
>
  {/* ✅ This container stays relative */}
  <div
    className="relative max-w-[1440px] mx-auto rounded-[16px] overflow-hidden 
               max-sm:max-w-[343px] max-sm:h-[490px] max-sm:mx-auto"
  >
    {/* Background Image */}
    <Image
      src="/images/aboutusimage004.png"
      alt="Footer Image"
      width={1440}
      height={400}
      className="w-full h-auto object-cover rounded-[16px]
                 max-sm:w-full max-sm:h-full max-sm:object-cover max-sm:scale-170 transition-transform duration-500"
    />

    {/* Overlay gradient */}
    <div className="absolute inset-0 bg-[#170514] opacity-40 rounded-[16px]" />

    {/* ✅ Text & Button Overlay — now INSIDE the same relative container */}
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-4 z-10">
      <h2
        className="font-instrument font-normal text-white 
                   text-[90px] max-xl:text-[70px] max-lg:text-[60px] 
                   max-md:text-[45px] max-sm:text-[40px] 
                   leading-[110%]"
      >
        Let’s kickstart
        <br className="hidden max-sm:block" />
        your event!
      </h2>

      <p
        className="font-inter font-normal text-white leading-[150%] 
                   text-[20px] max-md:text-[18px] max-sm:text-[14px] max-sm:mb-6"
      >
        We'll be with you every step of the way.
      </p>

      <button
        className="py-[12px] px-[24px] rounded-[74px] bg-white gap-[10px] 
                   font-neue-montreal font-medium text-[16px] leading-[100%] 
                   text-[#86006F] hover:bg-[#6D0059] hover:text-white 
                   transition-colors hover:cursor-pointer
                   max-sm:text-[16px] max-sm:w-[180px]"
      >
        Let's Chat
      </button>
    </div>
  </div>
</section>


      {/* Bottom Info Section */}
      <section className="bg-[#442784] p-[64px] max-lg:p-[48px] max-md:p-[32px] max-sm:px-[16px] max-sm:py-[64px]">
        <div
          className="max-w-[1440px] mx-auto 
               grid grid-cols-2 grid-rows-2 gap-y-[20px] 
               max-lg:gap-y-[16px] max-md:gap-y-[14px] max-sm:gap-y-[24px]
               max-md:grid-cols-1 max-md:grid-rows-[auto_auto_auto]
               max-sm:flex max-sm:flex-col max-sm:items-start max-sm:text-left"
        >
          {/* Logo and Tagline */}
          <div className="max-sm:flex max-sm:flex-col max-sm:items-start max-sm:text-left">
            <Image
              src="/aboutuslogo_white.svg"
              alt="Logo"
              width={107}
              height={40}
              className="h-[40px] w-auto"
            />
            <div
              className="font-inria font-normal text-[18px] 
                   leading-[140%] mt-[30px] text-white"
            >
              <p>MICE: Meetings, Incentives,</p>
              <p>Conference and Event Experts</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div
            className="flex flex-col font-instrument font-normal text-[24px] leading-[100%] gap-[20px] 
                 justify-self-end mr-[72px] text-[#FFFFFFFF]
                 max-sm:items-start max-sm:text-left max-sm:mx-0 max-sm:mr-0 
                 max-sm:self-start max-sm:justify-self-start max-sm:w-full max-sm:mt-[30px]"
          >
            <p>Programs</p>
            <p>Press</p>
            <p>Contact</p>
          </div>

          {/* Spacer hidden on mobile */}
          <div className="max-md:hidden"></div>

          {/* Social Icons */}
          <div
            className="flex gap-[10px] max-md:gap-[8px] mt-[48px] justify-end 
                 max-md:justify-start max-sm:justify-start
                 text-right max-md:text-left max-sm:text-left
                 mt-[10px] max-md:mt-[20px]"
          >
            {[
              { src: "/aboutusicon_linkedin.svg", alt: "LinkedIn" },
              { src: "/aboutusicon_instagram.svg", alt: "Instagram" },
              { src: "/aboutusicon_fb.svg", alt: "Facebook" },
            ].map((icon, i) => (
              <div
                key={i}
                className="w-[44px] h-[44px] max-sm:w-[44px] max-sm:h-[44px] 
                     rounded-[64px] bg-white border border-[#C4CFC5] p-[12px] 
                     flex items-center justify-center hover:scale-105 transition-transform"
              >
                <Image src={icon.src} alt={icon.alt} width={20} height={20} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </footer>
  );
}
