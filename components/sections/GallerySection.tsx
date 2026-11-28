"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import SectionHeader from "@/components/common/SectionHeader";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import { GalleryData } from "@/types/template.type";
import Container from "@/components/common/Container";

const gallery = GalleryData;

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
    y: 35,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

export default function GallerySection() {
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const featuredImage = gallery.items.find(
    (item) => item.featured
  );

  const galleryItems = [
    ...(featuredImage ? [featuredImage] : []),
    ...gallery.items.filter(
      (item) => item.id !== featuredImage?.id
    ),
  ];

  const activeImage =
    activeIndex !== null
      ? galleryItems[activeIndex]
      : null;

  const closeGallery = () => {
    setActiveIndex(null);
  };

  const nextImage = () => {
    setActiveIndex((previous) =>
      previous === null
        ? null
        : (previous + 1) % galleryItems.length
    );
  };

  const previousImage = () => {
    setActiveIndex((previous) =>
      previous === null
        ? null
        : (previous - 1 + galleryItems.length) %
          galleryItems.length
    );
  };

  const isOpen = activeIndex !== null;

  // Open and close native accessible dialog

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Prevent background scrolling

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-white"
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
          className="mx-auto mb-10 max-w-[850px]
          text-center lg:mb-14"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="gallery-heading"
              subtitle={gallery.subtitle}
              title={gallery.title}
              highlight={gallery.highlight}
              description={gallery.description}
              centered
            />
          </motion.div>
        </motion.div>

        {/* =========================
            MASONRY GALLERY GRID
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid auto-rows-[200px]
          grid-cols-1 gap-3
          sm:auto-rows-[230px] sm:grid-cols-2
          lg:auto-rows-[240px] lg:grid-cols-4
          xl:auto-rows-[270px] xl:gap-4
          2xl:auto-rows-[300px]"
        >
          {galleryItems.map((item, index) => {
            const isFeatured =
              item.id === featuredImage?.id;

            return (
              <motion.button
                key={item.id}
                type="button"
                variants={itemVariants}
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${item.title}`}
                className={`group relative isolate
                min-h-0 min-w-0 cursor-pointer
                overflow-hidden rounded-xl
                bg-[#e8eee9] text-left
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#075e50]
                ${
                  isFeatured
                    ? "row-span-2 sm:col-span-1"
                    : "row-span-1"
                }`}
              >
                {/* Gallery Image */}

                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={
                    isFeatured
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover object-center
                  transition-transform duration-700
                  ease-out
                  motion-safe:group-hover:scale-110"
                />

                {/* Hover Overlay */}

                <div
                  className="absolute inset-0
                  bg-gradient-to-t
                  from-black/80 via-black/20
                  to-transparent opacity-0
                  transition-opacity duration-500
                  group-hover:opacity-100
                  group-focus-visible:opacity-100"
                />

                {/* Expand Icon */}

                <div
                  className="absolute right-4 top-4
                  flex h-11 w-11 items-center
                  justify-center rounded-full
                  bg-[#ffdf35] text-[#075e50]
                  opacity-0 transition-all
                  duration-500
                  group-hover:opacity-100
                  group-focus-visible:opacity-100
                  motion-safe:translate-y-[-10px]
                  motion-safe:group-hover:translate-y-0
                  motion-safe:group-focus-visible:translate-y-0"
                >
                  <Maximize2
                    size={19}
                    strokeWidth={2}
                  />
                </div>

                {/* Hover Content */}

                <div
                  className="absolute inset-x-0 bottom-0
                  p-5 opacity-0 transition-all
                  duration-500
                  group-hover:opacity-100
                  group-focus-visible:opacity-100
                  motion-safe:translate-y-5
                  motion-safe:group-hover:translate-y-0
                  motion-safe:group-focus-visible:translate-y-0"
                >
                  <span
                    className="mb-2 block h-1 w-10
                    rounded-full bg-[#ffdf35]"
                  />

                  <h3
                    className="font-heading text-xl
                    font-bold leading-tight text-white"
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mt-2 line-clamp-2
                    text-xs leading-relaxed
                    text-white/80 sm:text-sm"
                  >
                    {item.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </Container>

      {/* =========================
          FULL SCREEN IMAGE LIGHTBOX
      ========================== */}

      <dialog
        ref={dialogRef}
        aria-label="Gallery image preview"
        onClose={closeGallery}
        onCancel={closeGallery}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            nextImage();
          }

          if (event.key === "ArrowLeft") {
            event.preventDefault();
            previousImage();
          }
        }}
        className="fixed inset-0 m-0 h-dvh
        max-h-none w-screen max-w-none
        border-none bg-black/95 p-0
        text-white backdrop:bg-black/90"
      >
        {activeImage && (
          <div
            className="pointer-events-none relative
            flex min-h-full flex-col
            items-center justify-center
            px-5 py-20 sm:px-20"
          >
            {/* Close Button */}

            <button
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              autoFocus
              className="pointer-events-auto absolute
              right-5 top-5 z-30 flex h-12 w-12
              cursor-pointer items-center
              justify-center rounded-full
              bg-white/10 transition-colors
              hover:bg-[#ffdf35]
              hover:text-[#075e50]"
            >
              <X size={25} />
            </button>

            {/* Previous Button */}

            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous image"
              className="pointer-events-auto absolute
              left-3 top-1/2 z-20 flex h-10 w-10
              -translate-y-1/2 cursor-pointer
              items-center justify-center
              rounded-full bg-white/15
              transition-colors
              hover:bg-[#ffdf35]
              hover:text-[#075e50]
              sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={25} />
            </button>

            {/* Next Button */}

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="pointer-events-auto absolute
              right-3 top-1/2 z-20 flex h-10 w-10
              -translate-y-1/2 cursor-pointer
              items-center justify-center
              rounded-full bg-white/15
              transition-colors
              hover:bg-[#ffdf35]
              hover:text-[#075e50]
              sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight size={25} />
            </button>

            {/* Active Image */}

            <motion.div
              key={activeImage.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                ease: EASE,
              }}
              className="pointer-events-auto relative
              h-[55dvh] w-full max-w-[1100px]
              sm:h-[65dvh]"
            >
              <Image
                src={activeImage.image}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            {/* Active Image Content */}

            <div
              aria-live="polite"
              className="pointer-events-auto mt-6
              max-w-[650px] text-center"
            >
              <h3
                className="font-heading text-xl
                font-bold sm:text-3xl"
              >
                {activeImage.title}
              </h3>

              <p
                className="mt-3 text-sm
                leading-relaxed text-white/70"
              >
                {activeImage.description}
              </p>

              <div
                className="mt-4 text-sm font-semibold
                text-[#ffdf35]"
              >
                {(activeIndex ?? 0) + 1} /{" "}
                {galleryItems.length}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
