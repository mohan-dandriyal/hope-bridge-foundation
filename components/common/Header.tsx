"use client";

import { Heart, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { headerDataType } from "@/types/template.type";
import Container from "./Container";

export default function Header({ data }: { data: headerDataType }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = data.navLinks.flatMap(({ url }) => {
      if (!url.startsWith("#") || url === "#home") return [];
      const section = document.getElementById(url.slice(1));
      return section ? [{ url, section }] : [];
    });
    let frame: number | null = null;

    const updateActiveLink = () => {
      frame = null;
      const { scrollY, innerHeight } = window;
      const atBottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = (headerRef.current?.getBoundingClientRect().bottom ?? 65) + 32;
      let current = "#home";
      let closestTop = -Infinity;

      if (scrollY > 0) {
        for (const { url, section } of sections) {
          const top = section.getBoundingClientRect().top;
          if ((top <= threshold || atBottom) && top > closestTop) {
            current = url;
            closestTop = top;
          }
        }
      }
      setActiveLink(current);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveLink);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [data.navLinks]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-hope-green/10 bg-[#f8f7f3] text-hope-ink">
      <Container>
        <div className="relative grid min-h-(--header-row-height) grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-5">
          <a href="#home" className="block w-[190px] max-w-full sm:w-[220px]" onClick={() => setMenuOpen(false)}>
            <Image
              src={data.logo}
              alt={`${data.brandName} ${data.brandSuffix}`}
              width={2172}
              height={724}
              sizes="(min-width: 640px) 220px, 190px"
              className="h-auto w-full"
            />
          </a>

          <button
            id="header-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="header-navigation"
            className="order-2 grid size-11 place-items-center rounded-full text-hope-green hover:bg-hope-green/10 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>

          <nav
            id="header-navigation"
            aria-label="Main navigation"
            className={`${menuOpen ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"} absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain rounded-b-xl border border-hope-green/10 bg-[#f8f7f3] px-3 py-2 shadow-md motion-safe:transition-[visibility,opacity,translate] motion-safe:duration-200 motion-safe:ease-out lg:pointer-events-auto lg:visible lg:static lg:order-2 lg:max-h-none lg:translate-y-0 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none lg:transition-none`}
          >
            <ul className="flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-[clamp(0.65rem,1.6vw,1.5rem)]">
              {data.navLinks.map(({ id, label, url }) => (
                <li key={id}>
                  <a
                    href={url}
                    aria-current={activeLink === url ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="relative flex min-h-10 items-center rounded-lg px-2 text-[13px] font-semibold whitespace-nowrap transition-colors hover:bg-hope-green/5 hover:text-hope-green focus-visible:outline-2 focus-visible:outline-hope-green aria-[current=location]:bg-hope-green/10 aria-[current=location]:text-hope-green lg:min-h-14 lg:px-0 lg:hover:bg-transparent lg:aria-[current=location]:bg-transparent lg:after:absolute lg:after:inset-x-0 lg:after:bottom-2.5 lg:after:h-0.5 lg:after:origin-left lg:after:scale-x-0 lg:after:rounded-full lg:after:bg-hope-yellow lg:motion-safe:after:transition-transform lg:hover:after:scale-x-100 lg:focus-visible:after:scale-x-100 lg:aria-[current=location]:after:scale-x-100 lg:aria-[current=location]:after:bg-hope-green"
                  >
                    {label}
                  </a>
                </li>
              ))}

              <li className="md:hidden ">
                 <a
            href={data.donateButton.url}
            onClick={() => setMenuOpen(false)}
            className="order-3 w-full inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-hope-yellow px-3 text-xs font-extrabold whitespace-nowrap text-hope-ink transition-colors hover:bg-[#f5cf21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hope-green sm:px-5 sm:text-sm "
          >
            <Heart size={16} aria-hidden="true" className=" block" />
            {data.donateButton.text}
          </a>
              </li>
            </ul>
          </nav>

          <a
            href={data.donateButton.url}
            onClick={() => setMenuOpen(false)}
            className="order-3 sm:inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-hope-yellow px-3 text-xs font-extrabold whitespace-nowrap text-hope-ink transition-colors hover:bg-[#f5cf21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hope-green sm:px-5 sm:text-sm hidden"
          >
            <Heart size={16} aria-hidden="true" className="hidden sm:block" />
            {data.donateButton.text}
          </a>

        </div>
      </Container>
    </header>
  );
}
