import Image from "next/image";
import Wrapper from "@/components/Wrapper";

export default function PackagesSection() {
  return (
    <main className="">
      <section className="bg-gradient-to-b from-[#F0E9FF] to-[#FFFFFF] py-[20px] max-sm:py-[10px]">
        <Wrapper className="flex flex-col items-center text-center">
          <div className="py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:py-[40px]">
            <h1
              className="font-instrument text-[#111111] text-[100px] leading-none mb-4
                       max-lg:text-[80px] max-md:text-[60px] max-sm:text-[40px] max-[425px]:text-[28px]"
            >
              VIA Packages & Services
            </h1>
            <p
              className="text-[#6C6C6C] font-neue-montreal text-[20px] text-center
                      max-xl:text-[18px] max-lg:text-[17px] max-md:text-[16px] max-sm:text-[14px] max-[425px]:text-[13px]"
            >
              Find complete travel packages designed to meet all your vacation
              needs
            </p>
          </div>

          <div className="flex justify-center gap-4 flex-wrap lg:flex-nowrap w-full">
            <Image
              src="/images/packagesimage01.png"
              alt="Group Travel"
              width={915}
              height={485}
              className="object-cover rounded-2xl 
                   lg:w-[915px] lg:h-[485px] 
                   w-full h-auto"
            />

            <Image
              src="/images/packagesimage02.png"
              alt="Small Group"
              width={915}
              height={485}
              className="object-cover rounded-2xl 
                   lg:w-[170px] lg:h-[485px] 
                   w-full h-auto"
            />

            <Image
              src="/images/packagesimage03.png"
              alt="Team Meeting"
              width={915}
              height={485}
              className="object-cover rounded-2xl 
                   lg:w-[170px] lg:h-[485px] 
                   w-full h-auto"
            />
          </div>
        </Wrapper>
      </section>

      <section className="py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:py-[40px]">
        <Wrapper className="text-center">
          <div className="flex flex-col items-center gap-[24px] mb-[80px] max-md:mb-[60px] max-sm:mb-[40px] max-lg:mb-0">
            <div className="size-fit flex flex-row gap-2 items-center border border-border rounded-lg p-2 shadow-[0px_1px_2px_0px_#6666661A]">
              <Image src="/dots-grid.svg" alt="Grid" width={14} height={14} />
              <span className="text-primary font-neue-montreal text-sm">
                PACKAGES
              </span>
            </div>

            <h2
              className="font-instrument text-[#111111] text-[60px] leading-none text-center
                   max-xl:text-[50px] max-lg:text-[40px] max-md:text-[32px] max-sm:text-[28px] max-[425px]:text-[22px]"
            >
              Choose your package
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px] max-sm:gap-[12px]">
            {[
              { color: "#F0E9FF", label: "VIA CORE" },
              { color: "#FFEAFB", label: "VIA PLUS" },
              { color: "#E2F4FF", label: "VIA PRO" },
            ].map((pkg, i) => (
              <div
                key={i}
                className="bg-white border border-[#E7E7E9] rounded-[16px] p-[8px] flex flex-col justify-between
                     max-sm:p-[6px]"
              >
                <div
                  className="rounded-[16px] p-[24px] flex flex-col items-start h-full
                       max-lg:p-[20px] max-md:p-[18px] max-sm:p-[16px]"
                  style={{ backgroundColor: pkg.color }}
                >
                  <span className="font-neue-montreal bg-[#F5E160] text-[#86006F] text-sm font-semibold px-4 py-2 rounded-full mb-6 max-sm:text-xs max-sm:px-3 max-sm:py-1">
                    {pkg.label}
                  </span>

                  <div className="flex items-baseline mb-4 max-sm:mb-2 max-sm:justify-center w-full">
                    <h3
                      className="text-[110px] font-instrument text-[#111111] leading-none 
                             max-xl:text-[90px] max-lg:text-[70px] max-md:text-[50px] max-sm:text-[40px] max-[425px]:text-[32px]"
                    >
                      $970
                    </h3>
                    <span className="uppercase font-neue-montreal text-[#111111] text-lg ml-2 max-sm:text-sm">
                      / year
                    </span>
                  </div>

                  <p className="font-neue-montreal text-[#475467] mb-8 max-sm:mb-4 max-sm:text-[14px] max-sm:justify-center w-full">
                    Our most popular package
                  </p>
                  <button className="bg-[#86006F] text-white font-neue-montreal text-[16px] py-3 rounded-full w-full hover:bg-[#6D0059] transition mt-4 max-sm:text-[14px] max-sm:py-2 hover:cursor-pointer">
                    Select
                  </button>
                </div>

                <div className="p-6 text-left max-lg:p-5 max-md:p-4 max-sm:p-3 max-sm:items-center">
                  <h4 className="font-neue-montreal font-semibold text-[17px] mb-4 text-[#111111] max-sm:text-[15px]">
                    Exclusive Program Benefits
                  </h4>
                  <ul className="space-y-3 max-sm:space-y-2">
                    {Array(6)
                      .fill("Unlimited lifetime access")
                      .map((benefit, j) => (
                        <li
                          key={j}
                          className="flex items-center gap-4 text-[#242E2C] font-neue-montreal max-sm:gap-2"
                        >
                          <Image
                            src="/check-icon.svg"
                            alt="Check icon"
                            width={24}
                            height={24}
                            className="max-sm:w-[18px] max-sm:h-[18px]"
                          />
                          <span className="max-sm:text-[13px]">{benefit}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
      </section>

      <section className="py-[100px] max-sm:py-[50px]">
        <Wrapper className="flex flex-col md:flex-row items-center gap-[40px] max-md:gap-[60px]">
          <div className="flex flex-col md:flex-row gap-[20px] w-full max-md:flex-col-reverse">
            <div className="flex-1 text-left max-md:text-center">
              <div className="flex items-center gap-2 mb-6 bg-white border border-[#EBEBEB] rounded-lg p-2 shadow-[0_1px_2px_rgba(102,102,102,0.1)] w-max max-md:mx-auto">
                <Image
                  src="/dots-grid.svg"
                  alt="Grid Dots"
                  width={14}
                  height={14}
                />
                <span className="uppercase text-[#86006F] text-[14px] font-neue-montreal tracking-widest">
                  CSR
                </span>
              </div>

              <h2 className="font-instrument text-[#111111] text-[58px] leading-tight mb-6 max-lg:text-[48px] max-md:text-[36px] max-sm:text-[28px]">
                Corporate Social Responsibility
              </h2>

              <p className="font-neue-montreal font-semibold text-[#111111] text-[20px] mb-4 max-md:text-[18px] max-sm:text-[16px]">
                Are you looking for a qualifying activity for your company’s
                corporate social responsibility program? We can help!
              </p>

              <p className="font-neue-montreal text-[#6C6C6C] text-[20px] leading-relaxed mb-4 max-md:text-[18px] max-sm:text-[16px]">
                CSR activities are a fantastic way to align your company’s
                values with meaningful action, especially when paired with a
                destination trip like one in Mexico.
              </p>

              <p className="font-neue-montreal text-[#6C6C6C] text-[20px] leading-relaxed mb-4 max-md:text-[18px] max-sm:text-[16px]">
                As part of your group experience, we offer customized Corporate
                Social Responsibility (CSR) activities that allow your team to
                connect with local communities and leave a positive footprint.
                From beach cleanups to building school supply kits or supporting
                local artisans, we’ll help you find a meaningful way to give
                back that aligns with your company’s values. These activities
                not only strengthen team morale, they foster cultural awareness,
                environmental stewardship, and a sense of shared purpose.
                Whether you want to roll up your sleeves or simply support a
                cause that matters, we’ll help design a CSR experience that’s as
                memorable as it is meaningful.
              </p>

              <p className="font-neue-montreal text-[#111111] text-[16px] font-semibold mt-6 mb-4">
                Let’s create a purpose-filled itinerary that your team will
                never forget:
              </p>

              <button className="bg-[#86006F] text-white font-neue-montreal text-[16px] py-3 px-8 rounded-full hover:bg-[#6D0059] transition max-sm:w-full hover:cursor-pointer">
                Build your CSR Event
              </button>
            </div>

            <div className="flex-1 flex justify-end self-start max-md:justify-center max-md:mb-[40px]">
              <Image
                src="/images/packagesimage04.png"
                alt="Corporate Social Responsibility"
                width={634}
                height={800}
                className="object-cover rounded-2xl max-w-full h-auto"
              />
            </div>
          </div>
        </Wrapper>
      </section>

      <section className="bg-[#F0E9FF] py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:py-[40px]">
        <Wrapper>
          <h2 className="text-[#111111] font-instrument text-[60px] text-center mb-[80px] max-sm:mb-[40px] max-sm:text-[32px]">
            Add Ons:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px]">
            {[
              {
                icon: "/volume-high.svg",
                iconBg: "#F0E9FF",
                title: "Speaker Sourcing",
                desc: [
                  "As an exclusive enhancement to your program, we offer speaker sourcing designed to inspire and elevate.",
                  "We curate voices whose insights resonate with your audience and reflect the vibe of your event. This optional service ensures that each keynote or panel contribution is not only relevant, but delivered with the caliber your gathering deserves, transforming an exceptional event into a truly unforgettable experience.",
                ],
              },
              {
                icon: "/briefcase.svg",
                iconBg: "#FFEAFB",
                title: "Swag Bags",
                desc: [
                  "Enhance the guest experience from the very first moment with our custom swag bag service, integrated into your event’s badging check-in.",
                  "Thoughtfully curated with premium, destination-inspired items or branded gifts, each bag is designed to reflect the tone of your gathering. This optional service adds a layer of exclusivity and hospitality, ensuring your attendees feel both welcomed and valued from the start.",
                ],
              },
              {
                icon: "/note-2.svg",
                iconBg: "#E2F4FF",
                title: "Event Data Collection",
                desc: [
                  "We leverage cutting-edge data tracking technology to provide precise insights into event attendance and engagement.",
                  "This optional service seamlessly integrates with your program, capturing real-time check-ins and participant flow to give you actionable metrics. With clear, reliable data at your fingertips, you’ll be able to measure success, refine future strategies, and demonstrate ROI with confidence.",
                ],
              },
              {
                icon: "/monitor.svg",
                iconBg: "#F0E9FF",
                title: "Event Design",
                desc: [
                  "Our custom event design service transforms your vision into a flawlessly executed atmosphere.",
                  "From décor concepts to lighting, staging, and ambiance, every element is thoughtfully curated to reflect your brand identity and elevate the guest experience.<br /> This optional enhancement ensures your event isn’t just well-organized, but also distinctive, memorable, and visually extraordinary.",
                ],
              },
              {
                icon: "/bucket-square.svg",
                iconBg: "#FFEAFB",
                title: "3D Event Schematics",
                desc: [
                  "For clients who want to visualize every detail in advance, we offer 3D event schematic design as an optional service.",
                  "Using state-of-the-art rendering, we create immersive mock-ups that showcase your event layout, décor, and flow with remarkable accuracy.<br /> This allows you to preview the atmosphere, refine details, and make confident design decisions, ensuring the final experience unfolds exactly as you envisioned.",
                ],
              },
              {
                icon: "/people.svg",
                iconBg: "#E2F4FF",
                title: "Group Excursion Setup",
                desc: [
                  "Extend your program with our offsite group excursion services, curated to balance business with authentic local experiences.",
                  "From private catamaran sails and cultural tours, we design outings that foster connection, reward teams, and showcase the destination at its finest.",
                ],
              },
            ].map((addon, i) => (
              <div
                key={i}
                className="bg-white rounded-[16px] p-[24px] flex flex-col shadow-[0_4px_16px_rgba(0,0,0,0.05)]"
              >
                <div
                  className="w-[80px] max-sm:self-center h-[80px] max-md:w-[70px] max-md:h-[70px] max-sm:w-[60px] max-sm:h-[60px] flex items-center justify-center rounded-[12px] border-[2px] 
                             border-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] mb-[100px] max-md:mb-[50px] max-sm:mb-[40px]"
                  style={{ backgroundColor: addon.iconBg }}
                >
                  <div className="p-[20px] ">
                    <Image
                      src={addon.icon}
                      alt={addon.title}
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>

                <h3 className="text-[#111111] font-instrument text-[24px] leading-[1.3] mb-[16px] max-md:text-[22px] max-sm:text-[20px] max-sm:text-center">
                  {addon.title}
                </h3>

                <div className="text-[#6C6C6C] font-neue-montreal text-[16px] leading-[1.8] space-y-4 max-md:text-[15px] max-sm:text-[14px] ">
                  {addon.desc.map((paragraph, idx) => (
                    <p
                      key={idx}
                      dangerouslySetInnerHTML={{ __html: paragraph }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
      </section>

      <section className="py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:py-[40px]">
        <Wrapper>
          <h2
            className="text-[#111111] font-instrument text-[60px] max-lg:text-[50px] max-md:text-[40px] max-sm:text-[32px]
                 text-start mb-[60px] max-lg:mb-[50px] max-md:mb-[40px] max-sm:mb-[30px]"
          >
            Corporate Event Expertise
          </h2>

          <div
            className="flex flex-col lg:flex-row items-stretch justify-between 
                 gap-[20px] max-lg:gap-[16px] max-md:gap-[14px] max-sm:gap-[12px]
                 h-[585px] max-xl:h-[500px] max-lg:h-auto max-md:h-auto max-sm:h-auto"
          >
            <div className="w-full lg:w-1/2 h-full max-lg:h-[450px] max-md:h-[380px] max-sm:h-[300px]">
              <Image
                src="/images/packagesimage05.png"
                alt="Corporate Event Expertise"
                width={634}
                height={585}
                className="w-full h-full rounded-[16px] object-cover"
              />
            </div>

            <div
              className="w-full lg:w-1/2 flex flex-col justify-between 
                   gap-[20px] max-lg:gap-[16px] max-md:gap-[14px] max-sm:gap-[12px] h-full"
            >
              {[
                {
                  color: "#F0E9FF",
                  title: "The Perfect Itinerary.",
                  desc: `With decades of experience in designing events, attending events and receiving feedback from events – we know the perfect flow to your destination event that keeps your attendees engaged, excited, and wanting to come back for more.`,
                },
                {
                  color: "#FFEAFB",
                  title: "Just The Right Amount of Communication.",
                  desc: `There’s a delicate balance to email communication. You want attendees to stay informed without feeling like their inbox is bombarded. We send just the right amount of emails to keep attendees reading and not hitting the spam button on your event info.`,
                },
                {
                  color: "#E2F4FF",
                  title: "Unique and Memorable Event Ideas.",
                  desc: `Looking to set your event apart from all the others? The sky is the limit when it comes to creative ideas, and we’re here to help your vision come to life — or offer our creative expertise to make some magical moments for your trip.`,
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-[16px] p-[24px] max-lg:p-[22px] max-md:p-[20px] max-sm:p-[16px] 
                       shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex flex-col justify-between"
                  style={{ backgroundColor: card.color }}
                >
                  <h3
                    className="text-[#111111] font-instrument 
                         text-[24px] max-md:text-[20px] max-sm:text-[18px] mb-[12px] max-sm:text-center"
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-[#6C6C6C] font-neue-montreal 
                         text-[16px] max-md:text-[15px] max-sm:text-[14px] leading-[150%]"
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Wrapper>
      </section>
    </main>
  );
}
