"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CircleCheck, HeartHandshake } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { AboutData as about } from "@/types/template.type";

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState(about.tabs[0].id);
  const reduceMotion = useReducedMotion();
  const currentTab = about.tabs.find(({ id }) => id === activeTab) ?? about.tabs[0];

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white">
      <Container>
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
          <div className="relative mx-auto aspect-[4/3] w-[90%] max-w-md overflow-hidden rounded-3xl bg-hope-surface sm:aspect-[16/9] lg:aspect-[5/6]">
            <Image
              src={about.imageMain}
              alt="Illustration of volunteers preparing grocery bags"
              fill
              sizes="(min-width: 540px) 448px, 90vw"
              className="object-cover"
            />
            <span aria-hidden="true" className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-2xl bg-hope-yellow text-hope-green sm:bottom-6 sm:left-6 sm:size-14">
              <HeartHandshake size={26} />
            </span>
          </div>

          <div className="min-w-0">
            <SectionHeader id="about-heading" subtitle={about.subtitle} title={about.title1} highlight={about.title2} />

            <div role="group" aria-label="About our organization" className="mt-6 grid grid-cols-3 gap-1 rounded-2xl bg-hope-surface p-1.5">
              {about.tabs.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activeTab === id}
                  aria-controls="about-tab-content"
                  onClick={() => setActiveTab(id)}
                  className="relative isolate min-h-11 cursor-pointer rounded-xl px-1.5 py-2 text-xs font-bold text-hope-green transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hope-green aria-pressed:text-white sm:text-sm"
                >
                  {activeTab === id && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={reduceMotion ? undefined : "about-selected-tab"}
                      className="absolute inset-0 -z-10 rounded-xl bg-hope-green shadow-sm"
                      transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                    />
                  )}
                  {label}
                </button>
              ))}
            </div>

            <div id="about-tab-content" className="mt-4 min-h-64 rounded-2xl border border-hope-green/10 p-4 sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentTab.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -5, transition: { duration: 0.12 } }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                >
                  <h3 className="text-base font-extrabold leading-snug text-hope-green sm:text-lg">
                    {currentTab.highlight}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-hope-muted sm:text-base">{currentTab.description}</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-hope-ink">
                    {currentTab.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CircleCheck size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-hope-green" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
