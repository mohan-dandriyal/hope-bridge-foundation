"use client";

import Image from "next/image";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowUp,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import type { IconType } from "react-icons";

import { FooterData } from "@/types/template.type";
import { getContactLink } from "@/lib/contact-link";

const footer = FooterData;

const EASE = [0.22, 1, 0.36, 1] as const;

const contactIcons: Record<string, LucideIcon> = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
};

const socialIcons: Partial<Record<string, IconType>> = {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
};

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

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer
      className="relative isolate overflow-hidden
      bg-[#043d34] text-white"
    >
      {/* =========================
          BACKGROUND IMAGE
      ========================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <Image
          src={footer.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark Green Overlay */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
        bg-[#043d34]/95"
      />

      {/* Background Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 -z-10 bg-gradient-to-r
        from-[#032d27] via-transparent
        to-[#075e50]/30"
      />

      {/* Decorative Circle */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -bottom-48 -right-48 -z-10
        h-[500px] w-[500px] rounded-full
        border-[60px] border-white/[0.03]"
      />

      {/* Top Yellow Border */}

      <div className="h-1 w-full bg-[#ffdf35]" />

      <div
        className="mx-auto max-w-[1440px]
        px-5 sm:px-8 lg:px-12"
      >
        {/* =========================
            FOUR COLUMN FOOTER
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-10
           sm:grid-cols-2 py-10 md:py-10
          lg:grid-cols-[1.2fr_0.8fr_1fr_1fr]
          lg:gap-8 "
        >
          {/* =========================
              COLUMN 1: LOGO & ABOUT
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="min-w-0"
          >
            <a
              href="#home"
              aria-label={footer.brandTitle}
              className="inline-block"
            >
              <Image
                src={footer.logo}
                alt={footer.logoAlt}
                width={2172}
                height={724}
                className="h-auto w-[190px]
                object-contain sm:w-[220px]"
              />
            </a>

            <p
              className="mt-6 max-w-[300px]
              text-sm leading-[1.9]
              text-white/75"
            >
              {footer.description}
            </p>

            {/* Decorative Hearts */}

            <div className="mt-6 flex items-center gap-2">
              {[0, 1, 2].map((item) => (
                <motion.span
                  key={item}
                  aria-hidden="true"
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          scale: [1, 1.15, 1],
                        }
                  }
                  transition={{
                    duration: 2,
                    delay: item * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Heart
                    size={18}
                    fill="#ffdf35"
                    className="text-[#ffdf35]"
                  />
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* =========================
              COLUMN 2: QUICK LINKS
          ========================== */}

          <motion.div variants={itemVariants}>
            <h3
              className="font-heading text-xl
              font-bold text-white sm:text-2xl"
            >
              {footer.quickLinksTitle}
            </h3>

            <div className="mb-6 mt-3 flex gap-1.5">
              <span
                className="h-[3px] w-10
                rounded-full bg-[#ffdf35]"
              />

              <span
                className="h-[3px] w-2
                rounded-full bg-[#ffdf35]"
              />
            </div>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {footer.quickLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      className="group inline-flex
                      items-center gap-2 text-sm
                      text-white/75 transition-colors
                      duration-300
                      hover:text-[#ffdf35]"
                    >
                      <ChevronRight
                        size={15}
                        aria-hidden="true"
                        className="text-[#ffdf35]
                        transition-transform duration-300
                        motion-safe:group-hover:translate-x-1"
                      />

                      <span
                        className="transition-transform
                        duration-300
                        motion-safe:group-hover:translate-x-1"
                      >
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* =========================
              COLUMN 3: CONTACT DETAILS
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="min-w-0"
          >
            <h3
              className="font-heading text-xl
              font-bold text-white sm:text-2xl"
            >
              {footer.contactTitle}
            </h3>

            <div className="mb-6 mt-3 flex gap-1.5">
              <span
                className="h-[3px] w-10
                rounded-full bg-[#ffdf35]"
              />

              <span
                className="h-[3px] w-2
                rounded-full bg-[#ffdf35]"
              />
            </div>

            <address className="space-y-5 not-italic">
              {footer.contactDetails.map((item) => {
                const href = getContactLink(item);
                const Icon =
                  contactIcons[item.icon] || Mail;

                return (
                  <div
                    key={item.id}
                    className="group flex
                    items-start gap-3"
                  >
                    <motion.div
                      whileHover={
                        reduceMotion
                          ? {}
                          : { scale: 1.1 }
                      }
                      className="flex h-10 w-10
                      shrink-0 items-center
                      justify-center rounded-full
                      border border-white/15
                      bg-white/10 text-[#ffdf35]
                      transition-colors duration-300
                      group-hover:bg-[#ffdf35]
                      group-hover:text-[#075e50]"
                    >
                      <Icon size={18} />
                    </motion.div>

                    <div className="min-w-0">
                      <h4
                        className="mb-1 text-sm
                        font-semibold text-white"
                      >
                        {item.label}
                      </h4>

                      {href ? (
                        <a
                          href={href}
                          className="break-words
                          text-sm leading-relaxed
                          text-white/75
                          transition-colors
                          hover:text-[#ffdf35]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className="break-words
                          text-sm leading-relaxed
                          text-white/75"
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </address>
          </motion.div>

          {/* =========================
              COLUMN 4: SOCIAL LINKS
          ========================== */}

          <motion.div variants={itemVariants}>
            <h3
              className="font-heading text-xl
              font-bold text-white sm:text-2xl"
            >
              {footer.socialTitle}
            </h3>

            <div className="mb-6 mt-3 flex gap-1.5">
              <span
                className="h-[3px] w-10
                rounded-full bg-[#ffdf35]"
              />

              <span
                className="h-[3px] w-2
                rounded-full bg-[#ffdf35]"
              />
            </div>

            <p
              className="max-w-[280px]
              text-sm leading-[1.9]
              text-white/75"
            >
              {footer.socialDescription}
            </p>

            {/* Dynamic Social Icons */}

            <div className="mt-6 flex flex-wrap gap-3">
              {footer.socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];

                if (!Icon) return null;

                const iconClass = `
                  flex h-11 w-11 items-center
                  justify-center rounded-full
                  border border-white/20
                  bg-white/10 text-white
                  transition-colors duration-300
                `;

                // Show disabled icons until real URLs
                // are added to the JSON.

                if (!social.url) {
                  return (
                    <span
                      key={social.id}
                      title={`${social.label} - Coming soon`}
                      aria-label={`${social.label} - Coming soon`}
                      className={`${iconClass} opacity-50`}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </span>
                  );
                }

                return (
                  <motion.a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={
                      reduceMotion
                        ? {}
                        : { y: -5 }
                    }
                    whileTap={
                      reduceMotion
                        ? {}
                        : { scale: 0.9 }
                    }
                    className={`${iconClass}
                    hover:border-[#ffdf35]
                    hover:bg-[#ffdf35]
                    hover:text-[#075e50]`}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* =========================
            FOOTER BOTTOM
        ========================== */}

        <div className="border-t border-white/15">
          <div
            className="flex items-center
            justify-between gap-4 py-4"
          >
            {/* Left Copyright Text */}

            <p
              className="text-xs leading-relaxed
              text-white/70 sm:text-sm"
            >
              &copy; {footer.copyright}
            </p>

            {/* Right Scroll To Top Button */}

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label={footer.scrollTop.label}
              title={footer.scrollTop.label}
              whileHover={
                reduceMotion
                  ? {}
                  : { y: -4 }
              }
              whileTap={
                reduceMotion
                  ? {}
                  : { scale: 0.9 }
              }
              className="group flex h-10 w-10
              shrink-0 cursor-pointer items-center
              justify-center rounded-full
              bg-[#ffdf35] text-[#075e50]
              transition-colors duration-300
              hover:bg-white
              sm:h-12 sm:w-12"
            >
              <ArrowUp
                size={24}
                strokeWidth={2.5}
                className="transition-transform
                duration-300
                motion-safe:group-hover:-translate-y-1"
              />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
