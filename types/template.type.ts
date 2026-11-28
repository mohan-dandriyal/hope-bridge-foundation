

import data from "@/data/template.json"

const templateData = data.categories.HopeBridge.sections;

export const HeaderData = templateData.Header.variants.HopeBridgeHeader;
export const FooterData = data.common.Footer;
export type FooterDataType = typeof FooterData;

export const HeroData = templateData.Hero.variants.HopeBridgeHero;
export const AboutData = templateData.AboutUs.variants.HopeBridgeAbout;
export const ServicesData = templateData.Services;
export const WhatWeDoData = templateData.WhatWeDo;
export const GalleryData = templateData.Gallery;
export const TestimonialData = templateData.Testimonials;
export const FaqData = templateData.Faq;
export const ContactData = templateData.Contact;

export type headerDataType = typeof HeaderData;
export type heroDataType = typeof HeroData;
export type aboutDataType = typeof AboutData;
export type ServicesDataType = typeof ServicesData;
export type GalleryDataType = typeof GalleryData;
export type TestimonialDataType = typeof TestimonialData;
export type FaqDataType = typeof FaqData;
export type ContactDataType = typeof ContactData;
