import Wrapper from "@/components/Wrapper";
import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
  return (
    <main className="bg-white">
      <section className="relative h-[500px] xl:h-[1000px] overflow-hidden max-w-[1920px] mx-auto">
        <Image
          src="/images/aboutusimage001-1.png"
          alt="About Us"
          width={1440}
          height={900}
          className="w-full h-full object-cover"
          quality={100}
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(53, 130, 208, 0.5) 26.63%, rgba(53, 130, 208, 0) 79.5%)",
          }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center -mt-15">
          <div className="w-full max-w-[1400px] h-[220px] text-center font-instrument font-normal text-[100px] xl:text-[100px] leading-[110%] text-white mx-auto">
            <p className="hidden xl:block">We're passionate about your</p>
            <p className="hidden xl:block">Mexico travel event experiences.</p>

            <p className="block xl:hidden text-[50px] leading-[110%] mt-10">
              Purposeful company travel, expertly designed.
            </p>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-[250px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 100%)",
          }}
        ></div>
      </section>

      <section className="bg-white py-[20px] px-[20px] xl:py-[100px] xl:px-[80px] flex flex-col gap-[80px] items-center max-w-[1920px] mx-auto">
        <div className="w-full xl:w-auto">
          <div className="size-fit flex flex-row gap-2 items-center border border-border rounded-lg p-2 shadow-[0px_1px_2px_0px_#6666661A]">
            <Image src="/dots-grid.svg" alt="Grid" width={14} height={14} />
            <span className="text-primary font-neue-montreal text-sm">
              ABOUT US
            </span>
          </div>
        </div>
        <div className="text-left xl:text-center font-instrument font-normal text-[40px] xl:text-[60px] leading-[120%] text-[#000000]">
          <p>
            Our passionate pros bring heart, hustle, and years of experience to
            designing seamless resort experiences in Mexico.
          </p>
        </div>

        <div className="text-center font-neue-montreal font-normal text-[20px] leading-[140%] text-[#6C6C6C]">
          <p>
            Our team brings together seasoned travel agents, former resort
            executives, and
          </p>
          <p>
            detail-loving planners, each with deep expertise in the country's
            most
          </p>
          <p>breathtaking resorts.</p>
        </div>

        <Image
          src="/images/aboutusimage002.png"
          alt="About Us Team"
          width={1440}
          height={800}
          className="w-full h-auto rounded-[16px] gap-[10px]"
        />
      </section>

      <section
        className="py-[20px] px-[20px] xl:py-[100px] xl:px-[80px] max-w-[1920px] mx-auto"
        style={{
          background: "linear-gradient(180deg, #FFC6F5 36.44%, #FFFFFF 100%)",
        }}
      >
        <div className="block text-center space-y-4 xl:flex xl:gap-[80px] md:space-y-0">
          <div className="flex-1 flex flex-col justify-between">
            <p className="font-instrument font-normal text-[32px] xl:text-[50px] leading-[120%] text-[#111111] mb-[20px] md:mb-[20px]">
              From unforgettable corporate retreats, to incentive trips and
              everything in between, we know the ins and outs of planning
              experiences that are equal parts seamless and impactful.
            </p>

            <p className="font-neue-montreal font-normal text-[20px] leading-[140%] text-[#111111] mb-7 xl:mb-0">
              We've walked every beachfront, tested every event space, and built
              lasting relationships with the people who make these resorts
              magical. Together, we combine our insider knowledge and personal
              connections and creativity to craft celebrations and escapes that
              feel inspiring, authentic, and unforgettable.
            </p>
          </div>

          <div className="flex-1">
            <Image
              src="/images/aboutusimage003.png"
              alt="Section 3 Image"
              width={640}
              height={720}
              className="w-full h-[720px] object-cover rounded-[16px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-[20px] px-[20px] xl:py-[100px] xl:px-[80px] flex flex-col gap-[80px] items-center max-w-[1920px] mx-auto">
        <div className="size-fit flex flex-row gap-2 items-center border border-border rounded-lg p-2 shadow-[0px_1px_2px_0px_#6666661A]">
          <Image src="/dots-grid.svg" alt="Grid" width={14} height={14} />
          <span className="text-primary font-neue-montreal text-sm">
            ABOUT YOU
          </span>
        </div>

        <p className="text-center font-instrument font-normal text-[60px] leading-[100%] text-[#111111]">
          Why Plan Team Travel?
        </p>

        <div className="flex flex-col gap-[40px] w-full">
          <div className="flex gap-[40px] p-[40px] rounded-[16px] bg-[#F0E9FF] grid xl:flex justify-center xl:justify-start">
            <div className="p-[24px] rounded-[16px] w-full xl:w-[367px] h-[320px] flex justify-start xl:justify-center items-center">
              <Image
                src="/images/aboutus_mosaiclamp.png"
                alt="Section 1"
                width={500}
                height={400}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <p className="font-instrument font-normal text-[32px] leading-[100%] text-[#000000] mb-[60px] xl:mb-0">
                01
              </p>
              <div className="flex-1 flex flex-col justify-end gap-[20px]">
                <h3 className="font-instrument font-normal text-[40px] leading-[100%] text-[#000000]">
                  Strengthen Company Culture
                </h3>
                <div className="font-neue-montreal font-normal text-[20px] leading-[140%] text-[#6C6C6C]">
                  <p>
                    Company trips are a powerful way to deepen relationships and
                    build a sense of unity across
                  </p>
                  <p>
                    teams. Whether it's a beachfront strategy session or a
                    sunset catamaran cruise, shared
                  </p>
                  <p>
                    experiences outside the office strengthen communication,
                    trust and collaboration. These{" "}
                  </p>
                  <p>
                    moments create stronger bonds that translate into better
                    teamwork back in office.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-[40px] p-[40px] rounded-[16px] bg-[#FFEAFB] grid xl:flex justify-center xl:justify-start">
            <div className="p-[24px] rounded-[16px] w-full xl:w-[367px] h-[320px] flex justify-start xl:justify-center items-center">
              <Image
                src="/images/aboutus_gift.png"
                alt="Section 2"
                width={500}
                height={400}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <p className="font-instrument font-normal text-[32px] leading-[100%] text-[#000000] mb-[60px] xl:mb-0">
                02
              </p>
              <div className="flex-1 flex flex-col justify-end gap-[20px]">
                <h3 className="font-instrument font-normal text-[40px] leading-[100%] text-[#000000]">
                  Reward Your Team
                </h3>
                <div className="font-neue-montreal font-normal text-[20px] leading-[140%] text-[#6C6C6C]">
                  <p>
                    Recognition matters. Nothing says "we see you" like an
                    all-expenses-paid getaway. Incentive{" "}
                  </p>
                  <p>
                    trips are a proven way to celebrate high achievers, increase
                    motivation, and reduce turnover.{" "}
                  </p>
                  <p>
                    When employees feel valued, they're more likely to stay
                    engaged, loyal, and excited to hit their{" "}
                  </p>
                  <p>next goal.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-[40px] p-[40px] rounded-[16px] bg-[#E2F4FF] grid xl:flex justify-center xl:justify-start">
            <div className="p-[24px] rounded-[16px] w-full xl:w-[367px] h-[320px] flex justify-start xl:justify-center items-center">
              <Image
                src="/images/aboutus_certificate.png"
                alt="Section 3"
                width={500}
                height={400}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <p className="font-instrument font-normal text-[32px] leading-[100%] text-[#000000] mb-[60px] xl:mb-0">
                03
              </p>
              <div className="flex-1 flex flex-col justify-end gap-[20px]">
                <h3 className="font-instrument font-normal text-[40px] leading-[100%] text-[#000000]">
                  Business Travel Tax Deduction
                </h3>
                <div className="font-neue-montreal font-normal text-[20px] leading-[140%] text-[#6C6C6C]">
                  <p>
                    Here's a bonus that makes your CFO smile: company trips like
                    training, planning sessions, or{" "}
                  </p>
                  <p>
                    client meetings, can often be written off as a business
                    expense. From airfare and lodging to{" "}
                  </p>
                  <p>
                    meals and meeting spaces, many trip-related costs may
                    qualify for BIG tax deductions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
