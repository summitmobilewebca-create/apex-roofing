"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./dropdown.module.css";

type DropdownItem = {
  label: string;
  value: string;
};

type DropdownProps = {
  title?: string;
  items: DropdownItem[];
  placeholder?: string;
  value?: string; // Add value prop to read from parent state
  onChange: (selectedValue: string) => void;
};

export default function Dropdown({ title, items, placeholder = "Select an option...", value, onChange }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<DropdownItem | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync dropdown visual selection with the parent form state (critical for form resetting)
  useEffect(() => {
    if (value === "") {
      setSelectedItem(null);
    } else {
      const matchedItem = items.find((item) => item.value === value);
      if (matchedItem) setSelectedItem(matchedItem);
    }
  }, [value, items]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (item: DropdownItem) => {
    setSelectedItem(item);
    setIsOpen(false);
    onChange(item.value);
  };

  return (
    <div className={styles.dropdownContainer} ref={dropdownRef}>
      {title && <span className={styles.dropdownLabel}>{title}</span>}

      <button
        type="button"
        className={styles.dropdownTriggerBox}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span className={selectedItem ? styles.selectedValue : styles.placeholder}>
          {selectedItem ? selectedItem.label : placeholder}
        </span>
        <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <ul className={styles.dropdownMenu}>
          {items.map((item, index) => (
            <li key={index} className={styles.dropdownItem}>
              <button 
                type="button" 
                onClick={() => handleSelect(item)}
                className={item.value === selectedItem?.value ? styles.activeItem : ""}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}