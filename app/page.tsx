"use client";

import { useState } from "react";
import Hero from "./Presets/Hero/Hero";
import styles from "./page.module.css";
import ServiceGrid from "./Presets/Service Grid/ServiceGrid";
import SplitSection from "./Presets/SplitSection/SplitSection";
import ContactForm, { FormField } from "./Presets/ContactForm/ContactForm";

export default function Home() {
  // ==========================================
  // 1. TOP HERO ESTIMATE FORM STATE & CONFIG
  // ==========================================
  const [topFormData, setTopFormData] = useState<Record<string, string>>({
    name: "",
    phone: "",
    service: ""
  });
  const [topStatus, setTopStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const topFormFieldsConfig: FormField[] = [
    { name: "name", label: "Full Name", type: "text", placeholder: "John Doe", required: true },
    { name: "phone", label: "Phone #", type: "tel", placeholder: "403-555-0199", required: true },
    {
      name: "service",
      label: "Selected Service",
      type: "select",
      placeholder: "Select a service...",
      required: true,
      options: [
        { label: "Emergency Leak Repair", value: "Emergency Leak Repair" },
        { label: "Complete Replacement", value: "Complete Replacement" },
        { label: "Gutter Installation", value: "Gutter Installation" }
      ]
    }
  ];

  // ==========================================
  // 2. BOTTOM LEAD CAPTURE FORM STATE & CONFIG
  // ==========================================
  const [bottomFormData, setBottomFormData] = useState<Record<string, string>>({
    name2: "",
    phone2: "",
    message: ""
  });
  const [bottomStatus, setBottomStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const bottomFormFieldsConfig: FormField[] = [
    { name: "name2", label: "Full Name", type: "text", placeholder: "John Doe", required: true },
    { name: "phone2", label: "Phone Number", type: "tel", placeholder: "403-555-0199", required: true },
    { name: "message", label: "Message / Project Notes", type: "textarea", placeholder: "Tell us about your roofing project details...", required: true }
  ];

  return (
    <>
      {/* Above-the-Fold Container Section */}
      <main className={styles.heroContactContainer}>
        <Hero 
          title="Need a Roof Repair or Replacement in Calgary? Get a Fast Mobile Estimate." 
          subtitle="Don't let a small leak turn into an expensive disaster. Our local crews dispatch fast to protect your home with durable, weather-ready roofing solutions." 
          backgroundImage="/shingles.webp" 
          button={false}
          buttonLink=""
        /> 
        
        <ContactForm
          // Headers
          sectionTitle="Emergency? We Got You"
          sectionSubheading="If you have an emergency, select it under service and we will call you back within 5 minutes. No matter the problem."
          formTitle="Get an Estimate in 60 Seconds"
          formSubheading="Provide your details below to lock in your priority callback."
          
          // Separate Top State Management
          fields={topFormFieldsConfig}
          formData={topFormData}
          status={topStatus}
          onChange={(name, value) => setTopFormData((prev) => ({ ...prev, [name]: value }))}
          onSubmit={(e) => {
            e.preventDefault();
            setTopStatus("loading");
            // Mimicking rapid lead handling pipeline
            setTimeout(() => setTopStatus("success"), 600);
          }}
          onResetStatus={() => setTopStatus("idle")}
        />
      </main>

      {/* Core Features / Services Showcase */}
      <div id="service">
        <ServiceGrid />
      </div>

      {/* SEO Foundations Semantic Block */}
      <SplitSection  
        tagline="Why Choose Apex Roofing?" 
        title="Professional Residential Services in Calgary, AB" 
        description="We are proud to be the trusted choice for homeowners across Calgary. From prompt response times to clear communication, we ensure your family stays completely safe and dry under a rock-solid roof. No shortcuts, no hidden fees—just quality local workmanship you can depend on."
        imageAlt="Calgary House Roofing Project"
        imageUrl="/person.webp"
      />

      {/* Final Bottom Conversion Closing Loop */}
      <div id="contact">
        <ContactForm
          // Headers
          sectionTitle="Ready to Protect Your Home?"
          sectionSubheading="Drop your information below, and a local roofing specialist will call you back within 10 minutes to schedule your inspection."
          formTitle=""
          formSubheading="Emergency? Please use our rapid response form at the top of the page."
          
          // Separate Bottom State Management
          fields={bottomFormFieldsConfig}
          formData={bottomFormData}
          status={bottomStatus}
          onChange={(name, value) => setBottomFormData((prev) => ({ ...prev, [name]: value }))}
          onSubmit={(e) => {
            e.preventDefault();
            setBottomStatus("loading");
            setTimeout(() => setBottomStatus("success"), 600);
          }}
          onResetStatus={() => setBottomStatus("idle")}
        />
      </div>
    </>
  );
}