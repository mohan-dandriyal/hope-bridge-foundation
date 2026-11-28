"use client";

import { useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  Plus,
  Minus,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { FaqData } from "@/types/template.type";

const faq = FaqData;

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<
    number | null
  >(0);

  const reduceMotion = useReducedMotion();

  const toggleFaq = (index: number) => {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden bg-white"
    >

      <Container>
        {/* =========================
            SECTION HEADING
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-10 max-w-[750px]
          text-center lg:mb-14"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="faq-heading"
              subtitle={faq.subtitle}
              title={faq.title}
              highlight={faq.highlight}
              description={faq.description}
              centered
            />
          </motion.div>
        </motion.div>

        {/* =========================
            FAQ MAIN CONTENT
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid items-start gap-8
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-12"
        >
          {/* =========================
              LEFT SIDE IMAGE
          ========================== */}

          <div className="relative min-w-0">
            {/* Decorative Corners */}

            <span
              aria-hidden="true"
              className="absolute -left-2 -top-2
              h-24 w-24 rounded-tl-xl
              border-l-[7px] border-t-[7px]
              border-[#ffdf35]"
            />

            <span
              aria-hidden="true"
              className="absolute -bottom-2 -right-2
              h-24 w-24 rounded-br-xl
              border-b-[7px] border-r-[7px]
              border-[#075e50]"
            />

            {/* Main Image */}

            <div
              className="group relative grid min-h-80 overflow-hidden
              rounded-3xl bg-hope-green sm:min-h-96 lg:min-h-[480px]"
            >
              <Image
                src={faq.image.src}
                alt={faq.image.alt}
                fill
                unoptimized
                className="object-cover object-top
                transition-transform duration-700
                motion-safe:group-hover:scale-105"
              />

              {/* Gradient Overlay */}

              <div
                className="absolute inset-0
                bg-gradient-to-t from-[#043d34]/95
                via-black/20 to-transparent"
              />

              {/* Image Content */}

              <div
                className="relative self-end p-5 sm:p-8"
              >
                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : { y: [0, -6, 0] }
                  }
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-5 flex h-14 w-14
                  items-center justify-center
                  rounded-full bg-[#ffdf35]
                  text-[#075e50]"
                >
                  <HeartHandshake size={28} />
                </motion.div>

                <h3
                  className="font-heading text-2xl
                  font-extrabold leading-tight
                  text-white sm:text-3xl"
                >
                  {faq.image.title}
                </h3>

                <p
                  className="mt-3 max-w-[350px]
                  text-sm leading-relaxed
                  text-white/80 sm:text-base"
                >
                  {faq.image.description}
                </p>

                {/* Contact Button */}

                <motion.a
                  href={faq.button.href}
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.96 }
                  }
                  className="group/button mt-6
                  inline-flex items-center gap-4
                  rounded-full bg-[#ffdf35]
                  py-2 pl-5 pr-2 text-xs
                  font-bold uppercase text-[#202321]
                  transition-colors hover:bg-white"
                >
                  {faq.button.label}

                  <span
                    className="flex h-9 w-9
                    items-center justify-center
                    rounded-full bg-white
                    text-[#075e50]"
                  >
                    <ArrowUpRight
                      size={19}
                      className="transition-transform
                      duration-300
                      group-hover/button:rotate-12"
                    />
                  </span>
                </motion.a>
              </div>
            </div>
          </div>

          {/* =========================
              RIGHT SIDE FAQ ACCORDION
          ========================== */}

          <motion.div
            variants={containerVariants}
            className="min-w-0 space-y-3.5"
          >
            {faq.items.map((item, index) => {
              const isActive =
                activeIndex === index;

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`overflow-hidden
                  rounded-xl border
                  transition-colors duration-300
                  ${
                    isActive
                      ? "border-[#075e50] bg-[#075e50]"
                      : "border-[#e3e9e4] bg-[#f2f5f3] hover:border-[#075e50]/40"
                  }`}
                >
                  {/* FAQ Question */}

                  <h3>
                    <button
                      id={`faq-button-${item.id}`}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleFaq(index)}
                      className="group flex w-full
                      cursor-pointer items-center
                      justify-between gap-4
                      px-5 py-5 text-left
                      focus-visible:outline-2
                      focus-visible:outline-offset-[-3px]
                      focus-visible:outline-[#c49d00]
                      sm:px-6"
                    >
                      <span
                        className={`text-sm font-bold
                        leading-relaxed sm:text-base
                        lg:text-[17px]
                        ${
                          isActive
                            ? "text-white"
                            : "text-[#202321]"
                        }`}
                      >
                        {item.question}
                      </span>

                      {/* Plus / Minus Icon */}

                      <motion.span
                        initial={false}
                        animate={{
                          rotate: isActive ? 180 : 0,
                        }}
                        transition={{
                          duration: reduceMotion
                            ? 0
                            : 0.3,
                        }}
                        className={`flex h-9 w-9
                        shrink-0 items-center
                        justify-center rounded-full
                        transition-colors duration-300
                        ${
                          isActive
                            ? "bg-[#ffdf35] text-[#075e50]"
                            : "bg-white text-[#075e50] group-hover:bg-[#ffdf35]"
                        }`}
                      >
                        {isActive ? (
                          <Minus
                            size={20}
                            strokeWidth={2.5}
                          />
                        ) : (
                          <Plus
                            size={20}
                            strokeWidth={2.5}
                          />
                        )}
                      </motion.span>
                    </button>
                  </h3>

                  {/* FAQ Answer */}

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-button-${item.id}`}
                    aria-hidden={!isActive}
                  >
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion
                              ? 0
                              : 0.4,
                            ease: EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:px-6">
                            <div
                              className="mb-4 h-px
                              w-full bg-white/20"
                            />

                            <p
                              className="text-sm
                              leading-[1.85]
                              text-white/85
                              sm:text-[15px]"
                            >
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
