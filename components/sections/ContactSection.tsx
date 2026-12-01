
"use client";

import { useState, type FormEvent } from "react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  HeartHandshake,
  ArrowUpRight,
  ChevronDown,
  LoaderCircle,
  CircleCheck,
  CircleAlert,
  type LucideIcon,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { ContactData } from "@/types/template.type";
import { getContactLink } from "@/lib/contact-link";

const contact = ContactData;

const EASE = [0.22, 1, 0.36, 1] as const;

const contactIcons: Record<string, LucideIcon> = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
  clock: Clock,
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

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const inputClass = `
  w-full rounded-xl border border-hope-green/15
  bg-hope-surface px-4 py-3
  font-body text-base text-hope-ink outline-none sm:text-sm
  transition-all duration-300
  placeholder:text-hope-muted/80
  focus:border-hope-green
  focus:bg-white
  focus:ring-2 focus:ring-hope-green/20
`;

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] =
    useState(initialForm);

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (status !== "loading") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (status === "loading") return;

    setStatus("loading");

    try {
      const response = await fetch(
        contact.form.endpoint,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setFormData(initialForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Container>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative isolate overflow-hidden rounded-3xl
         bg-hope-surface px-3 sm:px-6 lg:px-8  py-10 md:py-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute
          -bottom-32 -right-32 -z-10 size-[350px]
          rounded-full bg-hope-green/5"
        />

        {/* =========================
            SECTION HEADING
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-6 max-w-[1050px]
          text-center sm:mb-8"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="contact-heading"
              subtitle={contact.subtitle}
              title={contact.title}
              highlight={contact.highlight}
              description={contact.description}
              centered
            />
          </motion.div>
        </motion.div>

        {/* =========================
            CONTACT LAYOUT
        ========================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid items-start gap-5
          md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]
          xl:gap-8"
        >
          {/* =========================
              LEFT CONTACT DETAILS
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="relative isolate flex
            min-w-0 flex-col overflow-hidden
            rounded-3xl bg-hope-green
            p-5 text-white shadow-sm sm:p-7"
          >
            {/* Decorative Shape */}

            <div
              aria-hidden="true"
              className="absolute -bottom-20
              -right-20 -z-10 h-64 w-64
              rounded-full border-[35px]
              border-white/5"
            />

            <div
              className="mb-5 flex h-14 w-14
              items-center justify-center
              rounded-full bg-[#ffdf35]
              text-[#075e50]"
            >
              <HeartHandshake size={29} />
            </div>

            <h3
              className="font-heading text-2xl
              font-extrabold leading-tight
              xl:text-3xl"
            >
              {contact.contactDetails.title}
            </h3>

            <p
              className="mt-4 text-sm
              leading-[1.85] text-white/75"
            >
              {contact.contactDetails.description}
            </p>

            {/* Dynamic Contact Details */}

            <div className="mt-5 space-y-3">
              {contact.contactDetails.items.map(
                (item) => {
                  const href = getContactLink(item);
                  const Icon =
                    contactIcons[item.icon] || Mail;

                  return (
                    <div
                      key={item.id}
                      className="group flex items-start
                      gap-4 border-b border-white/15
                      pb-3 last:border-none last:pb-0"
                    >
                      <motion.div
                        whileHover={
                          reduceMotion
                            ? {}
                            : { scale: 1.1, rotate: -5 }
                        }
                        className="flex h-11 w-11
                        shrink-0 items-center
                        justify-center rounded-full
                        bg-white/10 text-[#ffdf35]
                        transition-colors duration-300
                        group-hover:bg-[#ffdf35]
                        group-hover:text-[#075e50]"
                      >
                        <Icon size={20} />
                      </motion.div>

                      <div className="min-w-0">
                        <h4
                          className="mb-1 text-sm
                          font-bold text-[#ffdf35]"
                        >
                          {item.label}
                        </h4>

                        {href ? (
                          <a
                            href={href}
                            className="break-words
                            text-sm leading-relaxed
                            text-white/85
                            hover:text-[#ffdf35]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p
                            className="break-words
                            text-sm leading-relaxed
                            text-white/85"
                          >
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </motion.div>


          {/* =========================
              RIGHT CONTACT FORM
          ========================== */}

          <motion.div
            variants={itemVariants}
            className="min-w-0 rounded-3xl
            border border-hope-green/10 bg-white
            p-5 shadow-sm sm:p-7 lg:p-8"
          >
            <h3
              className="font-heading text-2xl
              font-extrabold leading-tight
              text-[#075e50] xl:text-3xl"
            >
              {contact.form.title}
            </h3>

            <p
              className="mb-6 mt-3 text-sm
              leading-relaxed text-hope-muted"
            >
              {contact.form.description}
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              aria-busy={status === "loading"}
            >
              <fieldset
                disabled={status === "loading"}
                className="min-w-0 space-y-4
                disabled:opacity-70"
              >
                {/* Full Name and Email */}

                <div className="grid grid-cols-1
                  gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm
                    font-semibold text-[#303530]"
                    >
                      {contact.form.fields.name.label}
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      value={formData.name}
                      onChange={(event) =>
                        handleChange(
                          "name",
                          event.target.value
                        )
                      }
                      placeholder={
                        contact.form.fields.name
                          .placeholder
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm
                      font-semibold text-[#303530]"
                    >
                      {contact.form.fields.email.label}
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={formData.email}
                      onChange={(event) =>
                        handleChange(
                          "email",
                          event.target.value
                        )
                      }
                      placeholder={
                        contact.form.fields.email
                          .placeholder
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* phone and Select Subject */}
                <div
                  className="grid grid-cols-1
                  gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm
                      font-semibold text-[#303530]"
                    >
                      {contact.form.fields.phone.label}
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={20}
                      value={formData.phone}
                      onChange={(event) =>
                        handleChange(
                          "phone",
                          event.target.value
                        )
                      }
                      placeholder={
                        contact.form.fields.phone
                          .placeholder
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-sm
                    font-semibold text-[#303530]"
                    >
                      {contact.form.fields.subject.label}
                    </label>

                    <div className="relative">
                      <select
                        id="contact-subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={(event) =>
                          handleChange(
                            "subject",
                            event.target.value
                          )
                        }
                        className={`${inputClass}
                      cursor-pointer appearance-none pr-10`}
                      >
                        <option value="" disabled>
                          {
                            contact.form.fields.subject
                              .placeholder
                          }
                        </option>

                        {contact.options.map((option) => (
                          <option
                            key={option.id}
                            value={option.id}
                          >
                            {option.title}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="pointer-events-none
                      absolute right-4 top-1/2
                      -translate-y-1/2 text-[#075e50]"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm
                    font-semibold text-[#303530]"
                  >
                    {contact.form.fields.message.label}
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    minLength={10}
                    maxLength={2000}
                    value={formData.message}
                    onChange={(event) =>
                      handleChange(
                        "message",
                        event.target.value
                      )
                    }
                    placeholder={
                      contact.form.fields.message
                        .placeholder
                    }
                    className={`${inputClass}
                    min-h-24 resize-y`}
                  />
                </div>
              </fieldset>

              {/* Success and Error Messages */}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3
                  rounded-lg bg-green-50 p-3
                  text-sm text-green-800"
                >
                  <CircleCheck
                    size={20}
                    className="shrink-0"
                  />

                  {contact.form.successMessage}
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3
                  rounded-lg bg-red-50 p-3
                  text-sm text-red-700"
                >
                  <CircleAlert
                    size={20}
                    className="shrink-0"
                  />

                  {contact.form.errorMessage}
                </div>
              )}

              {/* Submit Button */}

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileTap={
                  reduceMotion ? {} : { scale: 0.98 }
                }
                className="group flex w-full
                cursor-pointer items-center
                justify-between gap-4
                rounded-full bg-[#ffdf35]
                py-2 pl-6 pr-2 text-sm
                font-bold text-[#075e50]
                transition-colors duration-300
                hover:bg-[#075e50] hover:text-white
                disabled:cursor-not-allowed
                disabled:opacity-60"
              >
                {status === "loading"
                  ? contact.form.loadingText
                  : contact.form.button}

                <span
                  className="flex h-10 w-10
                  shrink-0 items-center
                  justify-center rounded-full
                  bg-white text-[#075e50]"
                >
                  {status === "loading" ? (
                    <LoaderCircle
                      size={20}
                      className="animate-spin"
                    />
                  ) : (
                    <ArrowUpRight
                      size={21}
                      className="transition-transform
                      duration-300
                      group-hover:rotate-12"
                    />
                  )}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </section>
    </Container>
  );
}
