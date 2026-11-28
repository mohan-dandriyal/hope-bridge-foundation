
"use client";

import Image from "next/image";
import SectionHeader from "@/components/common/SectionHeader";
import { Check } from "lucide-react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { WhatWeDoData } from "@/types/template.type";
import Container from "@/components/common/Container";

const whyChooseUs = WhatWeDoData;

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className=" relative overflow-hidden bg-white"
    >
      <Container>

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative grid items-center
          gap-8 rounded-[30px] bg-[#f2f5f3]
          
          lg:grid-cols-[1fr_1.15fr_0.8fr]
          lg:gap-10 p-10 md:p-14"
        >

          {/* =========================
              LEFT SIDE IMAGE
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="relative min-w-0 p-2"
          >
            {/* Top Right Corner */}

            <motion.span
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.6 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                ease: EASE,
              }}
              className="absolute -right-2 -top-2
              z-10 h-20 w-20 rounded-tr-sm
              border-r-[8px] border-t-[8px]
              border-[#ffdf35]
              sm:h-24 sm:w-24"
            />

            {/* Bottom Left Corner */}

            <motion.span
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.6 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.2,
                ease: EASE,
              }}
              className="absolute -bottom-2 -left-2
              z-10 h-20 w-20 rounded-bl-sm
              border-b-[8px] border-l-[8px]
              border-[#075e50]
              sm:h-24 sm:w-24"
            />

            {/* Main Image */}

            <div
              className="group relative h-[280px]
              w-full overflow-hidden border-4
              border-white sm:h-[350px]
              lg:h-[320px] xl:h-[380px]"
            >
              <Image
                src={whyChooseUs.photo.image}
                alt={whyChooseUs.photo.alt}
                fill
                unoptimized
                className="object-cover object-center
                transition-transform duration-700
                motion-safe:group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* =========================
              CENTER CONTENT
          ========================== */}

          <motion.div
            variants={containerVariants}
            className="relative min-w-0"
          >
            <motion.div variants={itemVariants}>
              <SectionHeader
                id="why-choose-heading"
                subtitle={whyChooseUs.subtitle}
                title={whyChooseUs.title}
                highlight={whyChooseUs.highlight}
                description={whyChooseUs.description}
              />
            </motion.div>
          </motion.div>

          {/* =========================
              RIGHT SIDE KEY BENEFITS
          ========================== */}

          <motion.div
            variants={containerVariants}
            className="flex h-full flex-col
            justify-center border-t
            border-[#d5ded8] pt-6
            lg:border-l lg:border-t-0
            lg:pl-8 lg:pt-0"
          >
            <ul className="space-y-5 sm:space-y-6">
              {whyChooseUs.points.map((point) => (
                <motion.li
                  key={point.id}
                  variants={itemVariants}
                  className="group flex items-center
                  gap-3 sm:gap-4"
                >
                  {/* Check Icon */}

                  <motion.span
                    whileHover={
                      reduceMotion
                        ? {}
                        : {
                            scale: 1.12,
                            rotate: 8,
                          }
                    }
                    className="flex h-8 w-8
                    shrink-0 items-center
                    justify-center rounded-full
                    bg-[#ffdf35] text-[#075e50]
                    sm:h-9 sm:w-9"
                  >
                    <Check
                      size={21}
                      strokeWidth={3}
                    />
                  </motion.span>

                  {/* Benefit Title */}

                  <h3
                    className="text-sm font-bold
                    leading-relaxed text-[#075e50]
                    sm:text-base xl:text-lg"
                  >
                    {point.title}
                  </h3>
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </motion.div>
      </Container>
    </section>
  );
}
