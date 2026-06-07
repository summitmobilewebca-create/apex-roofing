"use client";

import React from "react";
import styles from "./ContactForm.module.css";
import Dropdown from "../Dropdown/dropdown";

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
}

interface ContactFormProps {
  // Main headings for the left text column
  sectionTitle: string;
  sectionSubheading: string;
  
  // Custom headers for the actual form container card
  formTitle?: string;
  formSubheading?: string;

  fields: FormField[];
  formData: Record<string, string>;
  status: "idle" | "loading" | "success" | "error";
  onChange: (name: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onResetStatus?: () => void;
  errorMessage?: string | React.ReactNode;
}

export default function ContactForm({
  sectionTitle,
  sectionSubheading,
  formTitle,
  formSubheading,
  fields,
  formData,
  status,
  onChange,
  onSubmit,
  onResetStatus,
  errorMessage
}: ContactFormProps) {
  
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        {/* Left Side Info Pane */}
        <div className={styles.infoSide}>
          <span className={styles.tagline}>{sectionTitle}</span>
          <p className={styles.description}>{sectionSubheading}</p>
        </div>

        {/* Right Side Form Pane */}
        <div className={styles.formSide}>
          
          {/* Optional Form Headers inside the form card */}
          {(formTitle || formSubheading) && status !== "success" && (
            <div className={styles.formHeaderGroup}>
              {formTitle && <h2 className={styles.formTitle}>{formTitle}</h2>}
              {formSubheading && <p className={styles.formSubheading}>{formSubheading}</p>}
            </div>
          )}

          {status === "success" ? (
            <div className={styles.successMessage}>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. We will respond shortly.</p>
              {onResetStatus && (
                <button onClick={onResetStatus} className={styles.resetButton}>
                  Send another message
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} className={styles.form}>
              {fields.map((field) => (
                <div key={field.name} className={styles.inputGroup}>
                  <label htmlFor={field.name} className={styles.label}>
                    {field.label}
                  </label>
                  
                  {field.type === "select" ? (
                    <Dropdown
                      title=""
                      placeholder={field.placeholder || "Select an option..."}
                      items={field.options || []}
                      value={formData[field.name] || ""}
                      onChange={(selectedValue) => onChange(field.name, selectedValue)}
                    />
                  ) : field.type === "textarea" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      value={formData[field.name] || ""}
                      onChange={(e) => onChange(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      className={styles.textarea}
                    />
                  ) : (
                    <input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      value={formData[field.name] || ""}
                      onChange={(e) => onChange(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      className={styles.input}
                    />
                  )}
                </div>
              ))}

              <button
                type="submit"
                className={styles.submitButton}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>

              {status === "error" && (
                <p className={styles.errorMessage}>
                  {errorMessage || "Something went wrong. Please try again."}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}