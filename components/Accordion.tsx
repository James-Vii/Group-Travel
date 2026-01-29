'use client'

import { ReactNode, useState } from "react";

interface AccordionItemProps{
    title: string;
    children: ReactNode
}

export default function AccordionItem({ title, children }: AccordionItemProps){
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full border border-[#E5E5E5] rounded-2xl p-6 flex flex-col gap-3" onClick={() => setIsOpen(!isOpen)}>
            <div className="w-full flex justify-between items-center text-left">
                <span className="font-instrument text-2xl">{title}</span>
                <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className={`size-3 transition-all duration-300 ${isOpen ? "rotate-45" : ""}`}>
                    <path d="M5 5V0H6.66667V5H11.6667V6.66667H6.66667V11.6667H5V6.66667H0V5H5Z" fill="black"/>
                </svg>
            </div>

            <div className={`text-[#6C6C6C] text-sm lg:text-base font-neue-montreal transition-all duration-300 ${isOpen ? '': 'hidden'}`}>
                {children}
            </div>
        </div>
    );

}