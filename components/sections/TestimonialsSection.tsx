
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import SectionHeader from "@/components/common/SectionHeader";
import dynamic from "next/dynamic";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  HeartHandshake,
  Quote,
  Star,
} from "lucide-react";

import { SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  A11y,
} from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";

import { TestimonialData } from "@/types/template.type";
import Container from "@/components/common/Container";

const testimonials = TestimonialData;
const Swiper = dynamic(() => import("swiper/react").then((module) => module.Swiper), {
  ssr: false,
});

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
    y: 35,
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

export default function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const totalSlides = testimonials.items.length;

  const autoplayEnabled =
    testimonials.settings.autoplay &&
    !reduceMotion &&
    totalSlides > 1;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden
       rounded-2xl bg-[#f2f5f3]  py-10 md:py-14"
    >
      {/* Background Decorative Shapes */}


      <Container className="relative">
        {/* =========================
            SECTION HEADING
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-10 max-w-[950px]
          text-center lg:mb-14"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="testimonials-heading"
              subtitle={testimonials.subtitle}
              title={testimonials.title}
              highlight={testimonials.highlight}
              description={testimonials.description}
              centered
            />
          </motion.div>
        </motion.div>

        {/* =========================
            TESTIMONIAL CONTENT
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid items-stretch gap-8
          lg:grid-cols-[0.9fr_1.1fr]
          lg:gap-12"
        >
          {/* Left Side Image */}

          <motion.div
            variants={itemVariants}
            className="relative min-w-0"
          >
            {/* Decorative Yellow Corner */}

            <span
              aria-hidden="true"
              className="absolute -left-2 -top-2
              h-24 w-24 rounded-tl-xl
              border-l-[7px] border-t-[7px]
              border-[#ffdf35]"
            />

            {/* Decorative Green Corner */}

            <span
              aria-hidden="true"
              className="absolute -bottom-2 -right-2
              h-24 w-24 rounded-br-xl
              border-b-[7px] border-r-[7px]
              border-[#075e50]"
            />

            <div
              className="group relative h-[350px]
              overflow-hidden rounded-2xl
              sm:h-[430px] lg:h-full
              lg:min-h-[440px]"
            >
              <Image
                src={testimonials.photo.image}
                alt={testimonials.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover
                transition-transform duration-700
                motion-safe:group-hover:scale-105"
              />

              {/* Image Gradient */}

              <div
                className="absolute inset-0
                bg-gradient-to-t from-black/80
                via-black/10 to-transparent"
              />

              {/* Image Content */}

              <div
                className="absolute inset-x-0
                bottom-0 p-6 sm:p-8"
              >
                <div
                  className="mb-4 flex h-12 w-12
                  items-center justify-center
                  rounded-full bg-[#ffdf35]
                  text-[#075e50]"
                >
                  <HeartHandshake size={26} />
                </div>

                <h3
                  className="font-heading text-2xl
                  font-bold leading-tight text-white
                  sm:text-3xl"
                >
                  {testimonials.photo.title}
                </h3>

                <p
                  className="mt-3 max-w-[350px]
                  text-sm leading-relaxed
                  text-white/80"
                >
                  {testimonials.photo.description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side Testimonial Slider */}

          <motion.div
            variants={itemVariants}
            className="relative flex min-w-0
            flex-col justify-center rounded-2xl
            border border-[#e2e9e3] bg-white
            p-6 sm:p-8 lg:p-10 xl:p-12"
          >
            {/* Quote Icon */}

            <div
              className="mb-6 flex items-center
              justify-between"
            >
              <div
                className="flex h-16 w-16
                items-center justify-center
                rounded-full bg-[#ffdf35]
                text-[#075e50]"
              >
                <Quote
                  size={32}
                  strokeWidth={1.8}
                  fill="currentColor"
                />
              </div>

              <Quote
                aria-hidden="true"
                size={85}
                strokeWidth={1}
                className="absolute right-8 top-8
                rotate-180 text-[#075e50]/5"
              />
            </div>

            {/* Swiper Slider */}

            <Swiper
              modules={[
                Autoplay,
                EffectFade,
                A11y,
              ]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
              }}
              slidesPerView={1}
              effect="fade"
              fadeEffect={{
                crossFade: true,
              }}
              loop={
                testimonials.settings.loop &&
                totalSlides > 1
              }
              speed={
                reduceMotion
                  ? 0
                  : testimonials.settings.speed
              }
              autoplay={
                autoplayEnabled
                  ? {
                      delay:
                        testimonials.settings.interval,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
                  : false
              }
              className="testimonial-swiper
              w-full min-w-0"
            >
              {testimonials.items.map(
                (item, index) => (
                  <SwiperSlide
                    key={item.id}
                    className="!h-auto"
                  >
                    <motion.div
                      initial={false}
                      animate={
                        activeIndex === index
                          ? {
                              opacity: 1,
                              y: 0,
                            }
                          : {
                              opacity: 0,
                              y: reduceMotion ? 0 : 15,
                            }
                      }
                      transition={{
                        duration: reduceMotion
                          ? 0
                          : 0.6,
                        ease: EASE,
                      }}
                      className="flex h-full flex-col"
                    >
                      {/* Star Rating */}

                      <div
                        aria-label={`${item.rating} out of 5 stars`}
                        className="mb-5 flex
                        items-center gap-1.5"
                      >
                        {Array.from(
                          { length: 5 },
                          (_, starIndex) => (
                            <Star
                              key={starIndex}
                              size={20}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className={
                                starIndex < item.rating
                                  ? "fill-[#ffdf35] text-[#e8bc13]"
                                  : "text-gray-300"
                              }
                            />
                          )
                        )}
                      </div>

                      {/* Testimonial Description */}

                      <blockquote
                        className="mb-8 flex-1
                        text-base font-medium
                        leading-[1.9] text-[#454c46]
                        sm:text-lg xl:text-xl"
                      >
                        &ldquo;{item.description}&rdquo;
                      </blockquote>

                      {/* Profile Information */}

                      <div
                        className="flex items-center
                        gap-4 border-t
                        border-[#e5ebe6] pt-6"
                      >
                        <div
                          aria-hidden="true"
                          className="relative grid size-10 shrink-0 place-items-center overflow-hidden
                          rounded-full border-2 border-hope-yellow bg-hope-surface
                          text-xs font-bold text-hope-green sm:size-12"
                        >
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="(min-width: 640px) 48px, 40px"
                              className="object-cover"
                            />
                          ) : (
                            item.name.trim().split(/\s+/).slice(0, 2).map((word) => word.charAt(0)).join("")
                          )}
                        </div>

                        <div>
                          <h3
                            className="font-heading
                            text-xl font-extrabold
                            text-[#075e50]"
                          >
                            {item.name}
                          </h3>

                          <p
                            className="mt-1 text-sm
                            text-[#707570]"
                          >
                            {item.designation}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </SwiperSlide>
                )
              )}
            </Swiper>

            {totalSlides > 1 && (
              <div className="mt-8 flex justify-end gap-3">
                <motion.button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    swiperRef.current?.slidePrev()
                  }
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.9 }
                  }
                  className="flex h-12 w-12
                  cursor-pointer items-center
                  justify-center rounded-full
                  border border-[#075e50]
                  text-[#075e50]
                  transition-colors duration-300
                  hover:bg-[#075e50]
                  hover:text-white"
                >
                  <ArrowLeft size={21} />
                </motion.button>

                <motion.button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    swiperRef.current?.slideNext()
                  }
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.9 }
                  }
                  className="flex h-12 w-12
                  cursor-pointer items-center
                  justify-center rounded-full
                  border border-[#075e50]
                  text-[#075e50]
                  transition-colors duration-300
                  hover:bg-[#075e50]
                  hover:text-white"
                >
                  <ArrowRight size={21} />
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
