"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/common/Container";
import { GraduationCap, HeartPulse, Stethoscope, Utensils } from "lucide-react";
import SectionHeader from "@/components/common/SectionHeader";
import { ServicesData as services } from "@/types/template.type";

const programIcons: Partial<Record<string, typeof Stethoscope>> = {
  medical: Stethoscope,
  meals: Utensils,
  health: HeartPulse,
  education: GraduationCap,
};

export default function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-hope-surface py-10 md:py-14">
      <Container>
        <div className="mb-8 grid items-end gap-4 border-b border-hope-green/15 pb-6 sm:mb-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <SectionHeader id="services-heading" subtitle={services.subtitle} title={services.title} />
          </div>
          <p className="max-w-md pb-1 text-sm leading-relaxed text-hope-muted sm:text-base">
            {services.description}
          </p>
        </div>

        <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map(({ id, category, title, image, alt, description }, index) => {
            const Icon = programIcons[id];

            return (
              <motion.article
                key={id}
                initial={reduceMotion ? false : { opacity: 0.85, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.07, ease: "easeOut" }}
                className="group row-span-4 grid min-w-0 grid-rows-subgrid rounded-3xl border border-hope-green/15 bg-white p-4 shadow-sm xl:p-5 transition-[translate,box-shadow,border-color] duration-300 hover:border-hope-green/30 hover:shadow-md motion-safe:hover:-translate-y-1"
              >
                <p className="inline-flex w-fit items-center gap-2 self-start rounded-full border border-hope-yellow/55 bg-hope-yellow/20 px-3 py-1.5 text-xs font-bold tracking-wide text-hope-green uppercase">
                  {Icon && <Icon size={14} aria-hidden="true" />}
                  {category}
                </p>
                <h3 className="text-lg leading-tight font-extrabold tracking-tight text-hope-ink xl:text-lg">
                  {title}
                </h3>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-hope-surface">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <p className="self-start border-t border-hope-green/10 pt-3 text-sm leading-relaxed text-hope-muted">{description}</p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
