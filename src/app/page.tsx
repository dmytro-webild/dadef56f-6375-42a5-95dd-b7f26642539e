"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { CheckCircle, Clock, MapPin, Shield, ShieldCheck, ThumbsUp, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumLarge"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Bobby's Plumbing Contractors"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Trusted Plumbing Contractors in Miami"
      description="Expert sewer repiping, water heater installation, and emergency leak repairs. Reliable, honest service for your home or business."
      kpis={[
        {
          value: "100+",
          label: "Projects Completed",
        },
        {
          value: "24/7",
          label: "Emergency Support",
        },
        {
          value: "5.0",
          label: "Average Rating",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Call Now",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990696.jpg"
      imageAlt="Bobby's Plumbing Contractors Team"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-man-working-as-plumber_23-2150746310.jpg",
          alt: "Side view man working as plumber",
        },
        {
          src: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721533.jpg",
          alt: "Plumbing professional doing his job",
        },
        {
          src: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721538.jpg",
          alt: "Plumbing professional doing his job",
        },
        {
          src: "http://img.b2bpic.net/free-photo/plumbing-repair-service_181624-27146.jpg",
          alt: "Plumbing repair service",
        },
        {
          src: "http://img.b2bpic.net/free-photo/worker-repairing-water-heater_23-2149334230.jpg",
          alt: "Worker repairing water heater",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Licensed & Insured",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Emergency Response",
          icon: Clock,
        },
        {
          type: "text-icon",
          text: "Professional Quality",
          icon: Wrench,
        },
        {
          type: "text-icon",
          text: "Miami Local",
          icon: MapPin,
        },
        {
          type: "text-icon",
          text: "100% Satisfaction",
          icon: ThumbsUp,
        },
      ]}
    />
  </div>

  <div id="expertise" data-section="expertise">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Unmatched Expertise"
      description="Our team of skilled plumbing experts brings years of experience to every job, from laboratory gas line installations to basement sewage backups."
      metrics={[
        {
          value: "15+",
          title: "Years of Experience",
        },
        {
          value: "500+",
          title: "Satisfied Neighbors",
        },
        {
          value: "100%",
          title: "Job Satisfaction",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/barista-smiling-smartphone-counter-coffee-shop_23-2148326694.jpg"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "1",
          title: "Emergency Leaks",
          descriptions: [
            "Fast response for ceiling and floor leaks.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/barista-prepares-coffee-coffee-holder-gloved-hands_1157-47296.jpg",
        },
        {
          id: "2",
          title: "Sewer Systems",
          descriptions: [
            "Expert sewer repiping and sewer backup clearing.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/plumber-making-time-out-gesture_1368-773.jpg",
        },
        {
          id: "3",
          title: "Water Heaters",
          descriptions: [
            "Professional tankless and traditional water heater installation.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-sink-being-disinfected_23-2148561063.jpg",
        },
      ]}
      title="Our Professional Plumbing Services"
      description="We specialize in both emergency response and complex installations."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: CheckCircle,
          title: "Straightforward Pricing",
          value: "Honest",
        },
        {
          id: "m2",
          icon: Clock,
          title: "Punctual Arrival",
          value: "Timely",
        },
        {
          id: "m3",
          icon: Shield,
          title: "Quality Craftsmanship",
          value: "Guaranteed",
        },
      ]}
      title="Why Miami Trusts Bobby's"
      description="Our commitment to honesty, reliability, and precision sets us apart from typical service companies."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-moving-new-home-together-african-american-couple-with-cardboard-boxes_1157-40328.jpg",
        },
        {
          id: "2",
          name: "Dennis Dixon",
          imageSrc: "http://img.b2bpic.net/free-photo/female-with-radiant-smile-sitting-room_259150-60488.jpg",
        },
        {
          id: "3",
          name: "Grant Woodward",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-restaurant_23-2148395357.jpg",
        },
        {
          id: "4",
          name: "Kevin Barrera",
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-portrait-beautiful-positive-young-european-female-blue-shirt-dress-relaxing-home-looking-front-with-easy-carefree-smile_343059-3894.jpg",
        },
        {
          id: "5",
          name: "jaden obrien",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-glasses-shaking-hands-with-female-partner-meeting-co-working-space_74855-10006.jpg",
        },
      ]}
      cardTitle="Client Stories"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you provide same-day service?",
          content: "Yes, we strive for same-day service for emergency leaks and urgent repairs.",
        },
        {
          id: "q2",
          title: "Are you licensed and insured?",
          content: "Yes, we are a fully licensed and insured plumbing contractor team.",
        },
        {
          id: "q3",
          title: "What plumbing jobs do you handle?",
          content: "From complex sewer repiping and specialized gas lines to everyday faucet replacements, we handle it all.",
        },
      ]}
      title="Common Plumbing Questions"
      description="Find answers to the most frequent questions from our customers."
      faqsAnimation="blur-reveal"
      imageSrc="http://img.b2bpic.net/free-photo/plumber-with-his-tools_1368-956.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get in touch"
      title="Ready to fix your plumbing problem?"
      description="Call the professionals at Bobby's Plumbing Contractors. Let's get your pipes back in order today."
      buttons={[
        {
          text: "Contact Us",
          href: "tel:+13055550199",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/candy-girl-kitchen_1150-9993.jpg"
      logoText="Bobby's Plumbing"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "Home",
              href: "#",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
