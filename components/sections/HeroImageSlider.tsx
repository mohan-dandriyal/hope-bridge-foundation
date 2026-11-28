"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import styles from "./HeroSection.module.css";

const slides = [
  { label: "Community meals collage", crop: styles.collage },
  { label: "Volunteers packing fresh produce", crop: styles.preparing },
  { label: "Schoolchildren sharing lunch", crop: styles.sharing },
];

export default function HeroImageSlider({ image }: { image: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = slides[activeIndex];

  function moveSlide(offset: number) {
    setActiveIndex((index) => (index + offset + slides.length) % slides.length);
  }

  return (
    <div className={styles.artwork} role="region" aria-roledescription="carousel" aria-label="Community meal photos">
      <div className={styles.viewport}>
        <div className={`${styles.photo} ${slide.crop}`}>
          <Image
            src={image}
            alt={slide.label}
            fill
            preload
            sizes="(min-width: 900px) 96vw, 100vw"
          />
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous photo" onClick={() => moveSlide(-1)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        {slides.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            className={styles.dot}
            aria-label={`Show photo ${index + 1}: ${label}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
          />
        ))}
        <button type="button" aria-label="Next photo" onClick={() => moveSlide(1)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {activeIndex + 1} of {slides.length}. {slide.label}
      </p>
    </div>
  );
}
