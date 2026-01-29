"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Wrapper from "./Wrapper";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "id">("en");

  const options = [
    { value: "en", label: "English", flag: "/aboutususflag.svg" },
    { value: "id", label: "Indonesian", flag: "/aboutusindoflag.svg" },
  ];

  const selected = options.find((o) => o.value === lang)!;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 shadow-sm bg-white">
      <div className="flex items-center justify-center bg-[#7751CB] py-3 px-6 text-white">
        <p className="text-sm max-sm:text-[12px]">
          Enjoy an exclusive 10% coupon for your first purchase.{" "}
          <a href="/packages" className="underline hover:no-underline">
            Packages
          </a>
        </p>
      </div>

      <Wrapper>
        <div className="grid grid-cols-3 max-md:grid-cols-1 items-center bg-white py-3 content-center h-[72px] max-lg:px-0 relative">
          <div className="flex items-center justify-between max-md:w-full ">
            <a href="/" className="w-fit flex items-center">
              <Image
                src="/aboutuslogo.svg"
                alt="Logo"
                width={107}
                height={40}
                className="h-10 w-auto max-sm:h-[30px]"
              />
            </a>

            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((s) => !s)}
              className="max-md:flex hidden items-center justify-center w-10 h-10 rounded-md border-none hover:bg-gray-50 transition z-50"
            >
              <svg
                className="w-8 h-8 text-[#292D32]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    mobileOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16 M4 11h16M4 16h16"
                  }
                />
              </svg>
            </button>
          </div>

          <nav className="flex justify-center max-lg:justify-normal max-md:hidden">
            <ul className="flex gap-8 text-[#111111]">
              {[
                { href: "/about-us", label: "About" },
                { href: "/packages", label: "Packages" },
                { href: "#", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:border-b border-[#111111] transition-all"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-4 items-center justify-end">
            <div className="flex gap-4 items-center justify-end max-md:hidden max-lg:gap-1">
              <div className="relative flex items-center gap-1">
                <Image
                  src={selected.flag}
                  alt="Flag"
                  width={18}
                  height={14}
                  className="object-cover"
                />
                <button
                  onClick={() => setOpen(!open)}
                  className="font-[Inria_Serif] text-[18px] bg-transparent border-none outline-none cursor-pointer text-sm flex items-center gap-2 max-lg:text-[14px]"
                >
                  {selected.label}
                  <span>
                    <img src="/vector.svg" alt="arrow down" />
                  </span>
                </button>
                {open && (
                  <div className="absolute top-full right-0 mt-1 w-40 bg-white rounded-lg shadow-md ring-1 ring-gray-200 overflow-hidden z-50">
                    {options.map((opt) => (
                      <div
                        key={opt.value}
                        onClick={() => {
                          setLang(opt.value as "en" | "id");
                          setOpen(false);
                        }}
                        className={`
                        flex items-center gap-3 px-3 py-2 cursor-pointer transition
                        border-b last:border-b-0
                        ${
                          opt.value === lang
                            ? "bg-[#F3E8FF] ring-1 ring-[#D7B8FF]"
                            : "hover:bg-gray-50"
                        }
                      `}
                      >
                        <Image
                          src={opt.flag}
                          alt="Flag"
                          width={18}
                          height={14}
                          className="object-cover"
                        />
                        <span className="font-[Inria_Serif] text-[16px] ">
                          {opt.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button className="px-6 py-3 rounded-full border border-[#E5E5E5] bg-white text-[#111111] hover:bg-gray-50 transition-colors hover:cursor-pointer max-lg:py-2 max-lg:text-sm max-lg:px-3">
                Login
              </button>
              <button className="px-6 py-3 rounded-full bg-[#86006F] text-white hover:bg-[#6D0059] transition-colors hover:cursor-pointer max-lg:py-2 max-lg:text-sm max-lg:px-3">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </Wrapper>

      {mobileOpen && (
        <div className="fixed inset-0 z-40" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-[120px] right-0 left-0 bg-white shadow-lg rounded-2xl mx-4 mt-0 p-4 z-50 max-md:mx-3">
            <nav className="mb-4">
              <ul className="flex flex-col gap-3 text-[#111111]">
                {[
                  { href: "/about-us", label: "About" },
                  { href: "/packages", label: "Packages" },
                  { href: "#", label: "Contact" },
                ].map(({ href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="block py-2 px-2 rounded-md hover:bg-gray-50 transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">Language</p>
              <div className="flex flex-col gap-2">
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setLang(opt.value as "en" | "id");
                      setMobileOpen(false);
                    }}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-left transition
                      ${
                        opt.value === lang
                          ? "bg-[#F3E8FF] ring-1 ring-[#D7B8FF]"
                          : "hover:bg-gray-50"
                      }
                    `}
                  >
                    <Image
                      src={opt.flag}
                      alt={opt.label}
                      width={18}
                      height={14}
                      className="object-cover"
                    />
                    <span className="text-sm">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href="/login"
                className="flex-1 text-center px-4 py-2 rounded-full border border-[#E5E5E5] bg-white text-[#111111] hover:bg-gray-50 transition"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </a>
              <a
                href="/join"
                className="flex-1 text-center px-4 py-2 rounded-full bg-[#86006F] text-white hover:bg-[#6D0059] transition"
                onClick={() => setMobileOpen(false)}
              >
                Join Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
