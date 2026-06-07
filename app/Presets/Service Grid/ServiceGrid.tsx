"use client";

import React from "react";
import styles from "./ServiceGrid.module.css";
import { Droplets, House, Zap } from "lucide-react";

// 1. Define the TypeScript type for a single Service Item
type ServiceItemProps = {
  title: string;
  description: string;
  icon: React.ReactNode; // Allows you to pass Lucide icons, SVGs, or emojis
  link?: string;
};

// 2. The Isolated Sub-Component Function for individual customization
export function ServiceCard({ title, description, icon, link }: ServiceItemProps) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrapper}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      {/* {link && (
        <a href={link} className={styles.cardLink}>
          Learn more <span className={styles.arrow}>&rarr;</span>
        </a>
      )} */}
    </div>
  );
}

// 3. The Main Grid Component
export default function ServiceGrid() {
  return (
    <section className={styles.services}>
      <div className={styles.header}>
        <span className={styles.tagline}>Our Expertise</span>
        <h2 className={styles.sectionTitle}>Services We Provide</h2>
      </div>

      {/* The 3-Column Layout Grid */}
      <div className={styles.grid}>
        
        {/* Column 1 */} 
        <ServiceCard 
          icon={<Zap color="#0f172a" size={40}/>}
          title="Emergency Roof Repairs" 
          description="Leaky roof? Structural damage? We dispatch local crews fast to secure your home before minor leaks turn into expensive disasters." 
        />

        {/* Column 2 */}
        <ServiceCard 
          icon={<House color="#0f172a" size={40}/>}
          title="Complete Roof Replacements" 
          description="Premium asphalt shingles and metal roofing engineered to handle tough Canadian winters. Built to last, backed by a 10-year workmanship warranty."/>

        {/* Column 3 */}
        <ServiceCard 
          icon={<Droplets color="#0f172a" size={40}/>} 
          title="Soffit, Fascia, & Eavestroughing" 
          description="Protect your home’s foundation with seamless gutter installations and heavy-duty aluminum fascia profiling."/>

      </div>
    </section>
  );
}