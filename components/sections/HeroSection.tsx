"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowUpRight,
  HandHeart,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { HeroData } from "@/types/template.type";

const hero = HeroData;
const subscribeToHydration = () => () => {};
const isBrowser = () => true;
const isPrerender = () => false;

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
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
      duration: 0.85,
      ease: EASE,
    },
  },
};

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const canMountSlider = useSyncExternalStore(subscribeToHydration, isBrowser, isPrerender);

  const renderTitle = (title: string) =>
    title.split(" ").map((word, index) => (
      <span
        key={index}
        className="relative isolate mr-[0.18em] inline-block"
      >
        {word === hero.highlight && (
          <span
            aria-hidden="true"
            className="absolute left-[8%] top-[10%]
            -z-10 h-[85%] w-[65%] -rotate-12
            rounded-full bg-hope-yellow"
          />
        )}

        {word}
      </span>
    ));

  return (
    <Container className="mt-8">
      <section
        aria-labelledby="hero-heading"
        className="relative isolate overflow-hidden rounded-3xl border border-hope-green/10 bg-hope-surface shadow-sm lg:rounded-4xl"
      >
        {/* Background Decorations */}
  
        <div
          className="relative grid grid-cols-1 items-center
          lg:min-h-[680px]
          lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]
          xl:min-h-[700px]"
        >
          {/* =========================
              LEFT SIDE FIXED CONTENT
          ========================== */}
  
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            className="relative z-20 min-w-0 px-5 pt-9 pb-8
            sm:px-10 sm:pt-12 lg:py-24 lg:pr-4 lg:pl-[10%]"
          >
            <motion.div variants={itemVariants}>
              <SectionHeader
                as="h1"
                id="hero-heading"
                subtitle={hero.subtitle}
                title={<>
                  <span className="block">{renderTitle(hero.title1)}</span>
                  <span className="mt-1 block">{renderTitle(hero.title2)}</span>
                </>}
                description={hero.description}
              />
            </motion.div>
  
            {/* Donation button */}
  
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap
              items-center gap-6"
            >
              <motion.a
                href={hero.button.href}
                whileHover={
                  reduceMotion ? {} : { y: -4 }
                }
                whileTap={
                  reduceMotion ? {} : { scale: 0.97 }
                }
                className="group inline-flex items-center
                gap-5 rounded-full bg-[#ffdc35]
                py-2 pl-6 pr-2 text-xs font-bold
                uppercase text-[#202321]
                transition-colors hover:bg-[#efc721]"
              >
                {hero.button.label}
  
                <span
                  className="flex h-10 w-10 items-center
                  justify-center rounded-full bg-white"
                >
                  <ArrowUpRight
                    size={19}
                    className="transition-transform
                    duration-300 group-hover:rotate-12"
                  />
                </span>
              </motion.a>
  
            
            </motion.div>
  
            {/* Floating Charity Icon */}
  
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                      rotate: [-5, 5, -5],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-8 right-12
              hidden text-[#075e50] xl:block"
            >
              <HandHeart
                size={90}
                strokeWidth={1.2}
                fill="#ffdc35"
              />
            </motion.div>
          </motion.div>
  
          {/* =========================
              RIGHT SIDE INFINITE SLIDER
          ========================== */}
          <div
            className="relative h-[clamp(15rem,50vw,26rem)] w-full min-w-0
            overflow-hidden lg:h-auto lg:self-stretch"
          >
            {/* Yellow Background Shape */}
  
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0
              w-[85%] bg-[#ffdc35]"
              style={{
                clipPath:
                  "polygon(28% 0, 100% 0, 100% 100%, 0 100%)",
              }}
            />
  
            {/* Decorative Brush Shape */}
  
            <div
              aria-hidden="true"
              className="absolute left-[12%] top-[12%]
              h-[200px] w-[150px] -rotate-[30deg]
              bg-[#ffdc35]"
              style={{
                clipPath:
                  "polygon(0 10%, 20% 18%, 10% 0, 40% 20%, 50% 0, 65% 18%, 85% 0, 80% 30%, 100% 20%, 90% 100%, 0 90%)",
              }}
            />
  
            {/* Slider Wrapper */}
  
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 60 }
              }
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                ease: EASE,
              }}
              className="absolute -inset-y-[25%]
              -right-[12%] left-[15%]
              flex items-center justify-center"
            >
              {/* Tilted Image Columns */}
  
              <div
                className="grid h-full w-full
                rotate-[20deg] grid-cols-2
                gap-3 sm:gap-4"
              >
                {hero.sliderColumns.map(
                  (column, columnIndex) => (
                    <div
                      key={column.id}
                      className={`relative h-full
                      min-h-0 min-w-0 overflow-hidden ${
                        columnIndex % 2 === 0
                          ? "-translate-y-12"
                          : "translate-y-12"
                      }`}
                    >
                      {canMountSlider ? <Swiper
                        modules={[Autoplay]}
                        direction="vertical"
                        slidesPerView={
                          hero.settings.slidesPerView
                        }
                        spaceBetween={
                          hero.settings.spaceBetween
                        }
                        speed={
                          reduceMotion
                            ? 0
                            : hero.settings.speed
                        }
                        loop={hero.settings.loop}
                        allowTouchMove={false}
                        autoplay={
                          reduceMotion
                            ? false
                            : {
                                delay: 0,
                                disableOnInteraction: false,
                                reverseDirection:
                                  column.reverseDirection,
                                pauseOnMouseEnter: false,
                                waitForTransition: true,
                              }
                        }
                        className="hero-infinite-swiper
                        h-full w-full"
                      >
                        {column.images.map((item) => (
                          <SwiperSlide key={item.id}>
                            <div
                              className="relative h-full
                              w-full overflow-hidden
                              rounded-[12px]
                              border-[5px]
                              border-hope-yellow
                              bg-[#e5e7eb]
                              sm:rounded-[18px]
                              sm:border-[7px]"
                            >
                              <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                sizes="(max-width: 640px) 50vw,
                                (max-width: 1024px) 40vw,
                                25vw"
                                className="object-cover"
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper> : (
                        <div className="grid h-full grid-rows-2 gap-3">
                          {column.images.slice(0, 2).map((item) => (
                            <div key={item.id} className="relative overflow-hidden rounded-xl border-4 border-hope-yellow">
                              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 1023px) 50vw, 25vw" className="object-cover" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Container>
  );
}
