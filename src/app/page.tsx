"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SplitAbout from '@/components/sections/about/SplitAbout';
import { Instagram, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Skills",
          id: "skills",
        },
        {
          name: "Work",
          id: "portfolio",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="NxtGen"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="I design premium, conversion-focused websites for local businesses."
      description="M. Harishwaran — the designer behind NxtGen"
      tag="Creative Web Designer"
      buttons={[
        {
          text: "View My Work",
          href: "#portfolio",
        },
        {
          text: "Let's Talk",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-futuristic-cyborg_23-2151904196.jpg"
      tagIcon={Sparkles}
      imageAlt="abstract geometric avatar dark tech"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="About Me"
      description="I'm M. Harishwaran — the creative mind behind NxtGen. My journey didn't start in a classroom — it started with curiosity, an obsession with clean, minimal aesthetics, and an unshakeable drive to bring ideas to life. I specialize in brand identity and website design, crafting digital experiences that don't just look good — they work. I turn ideas into something real."
      bulletPoints={[
        {
          title: "Creative Mindset",
          description: "Focused on innovation and design integrity.",
        },
        {
          title: "Minimalist Focus",
          description: "Crafting clean and effective digital spaces.",
        },
        {
          title: "Result Driven",
          description: "Designing websites that convert visitors into loyal customers.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-young-woman-dancing_23-2149445846.jpg"
      imageAlt="Medium shot young woman dancing"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Website Design",
          description: "Designing clean, modern websites that convert visitors into customers",
          imageSrc: "http://img.b2bpic.net/free-photo/innovation-development-rocket-graphic-concept_53876-120019.jpg",
          imageAlt: "website design icon minimalist blue",
        },
        {
          title: "Brand Identity",
          description: "Developing cohesive visual brands that resonate with your target audience.",
          imageSrc: "http://img.b2bpic.net/free-vector/20-multimedia-flat-color-icon-presentation_1142-22283.jpg",
          imageAlt: "brand identity icon modern",
        },
        {
          title: "Digital Experiences",
          description: "Crafting interactive user experiences that engage and delight users.",
          imageSrc: "http://img.b2bpic.net/free-vector/mobile-app-development-process-concept_3446-406.jpg",
          imageAlt: "digital user experience icon",
        },
      ]}
      title="What I Do"
      description="Delivering high-quality digital solutions tailored for your business growth."
    />
  </div>

  <div id="skills" data-section="skills">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "html",
          value: "95%",
          title: "HTML & CSS",
          items: [
            "Semantic Markup",
            "CSS Grid/Flexbox",
            "Responsive Design",
          ],
        },
        {
          id: "webflow",
          value: "90%",
          title: "Webflow",
          items: [
            "Advanced Interactions",
            "CMS Integration",
            "Custom Code",
          ],
        },
        {
          id: "design",
          value: "98%",
          title: "Responsive Design",
          items: [
            "UI/UX Principles",
            "Mobile-first approach",
            "Prototyping",
          ],
        },
      ]}
      title="My Skills"
      description="Constantly upgrading my tech stack to deliver modern web solutions."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Ora Smile Dental & Implant Clinic",
          price: "Website Design",
          variant: "Live Project",
          imageSrc: "http://img.b2bpic.net/free-photo/patient-senior-medic-looking-laptop-with-greenscreen-checkup-waiting-room-area-using-computer-with-blank-chroma-key-template-isolated-copyspace-mockup-display_482257-48914.jpg",
          imageAlt: "modern dental clinic website screenshot",
        },
        {
          id: "p2",
          name: "More coming soon...",
          price: "Coming Soon",
          variant: "Upcoming",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-concept-with-prism-light-deflection_23-2148599220.jpg",
          imageAlt: "dark project placeholder futuristic",
        },
        {
          id: "p3",
          name: "More coming soon...",
          price: "Coming Soon",
          variant: "Upcoming",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-living-smart-home-with-futuristic-screen-interior_53876-95831.jpg",
          imageAlt: "dark project placeholder futuristic",
        },
        {
          id: "p4",
          name: "More coming soon...",
          price: "Coming Soon",
          variant: "Upcoming",
          imageSrc: "http://img.b2bpic.net/free-photo/low-poly-background-with-connecting-lines-dots_1048-6130.jpg",
          imageAlt: "dark project placeholder futuristic",
        },
        {
          id: "p5",
          name: "More coming soon...",
          price: "Coming Soon",
          variant: "Upcoming",
          imageSrc: "http://img.b2bpic.net/free-photo/birthday-gift-box-with-bow_23-2148168008.jpg",
          imageAlt: "dark project placeholder futuristic",
        },
        {
          id: "p6",
          name: "More coming soon...",
          price: "Coming Soon",
          variant: "Upcoming",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-low-poly-background-with-connecting-dots-lines_1048-5910.jpg",
          imageAlt: "dark project placeholder futuristic",
        },
      ]}
      title="My Work"
      description="Featured projects showcasing design precision and functionality."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Let's Work Together"
      description="Have a project in mind? Let's talk."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell me about your project...",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/glowing-screen-advanced-technology-digital-remix_53876-124692.jpg"
      imageAlt="Glowing screen advanced technology digital remix"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="NxtGen"
      copyrightText="© 2025 NxtGen — Designed by M. Harishwaran"
      socialLinks={[
        {
          icon: Instagram,
          href: "https://instagram.com/m.harisshhh_",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
