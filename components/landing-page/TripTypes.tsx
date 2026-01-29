import AccordionItem from "../Accordion";
import Wrapper from "../Wrapper";

export default function TripTypes(){
    return(
        <Wrapper className="flex flex-col gap-10 lg:gap-16 items-center justify-center py-16">
            <h2 className="font-instrument text-[32px] lg:text-6xl text-center">
                Trip Types:
            </h2>
            <div className="max-w-[628px] w-full mx-auto flex flex-col gap-3 hover:cursor-pointer">
                <AccordionItem title="Meetings">
                    Ready to trade boardrooms for beach views while your team reconnects face-to-face? Let Mexico set the stage.
                </AccordionItem>
                <AccordionItem title="Incentives">
                    No Content Yet.
                </AccordionItem>
                <AccordionItem title="Conferences">
                    No Content Yet.
                </AccordionItem>
                <AccordionItem title="Events">
                    No Content Yet.
                </AccordionItem>
                <AccordionItem title="Retreats">
                    No Content Yet.
                </AccordionItem>
                <AccordionItem title="Tradeshows">
                    No Content Yet.
                </AccordionItem>
            </div>
            <button className="bg-primary text-white font-neue-montreal rounded-full w-fit py-[14.5px] px-6 hover:bg-[#6D0059] hover:text-white transition-colors hover:cursor-pointer">
                Tell Us All About It!
            </button>
        </Wrapper>
    )
}