"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  /** Lowercase label, e.g. "stuff i made". A trailing comma is added. */
  label: string;
}

export default function SectionHeading({ label }: SectionHeadingProps) {
  const reduce = useReducedMotion();

  const content = (
    <p className="section-label">
      {label}
      <span className="label-dot">,</span>
    </p>
  );

  if (reduce) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
}
