import React from "react";
import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="sectionWrap">
      <div className="container">
        <motion.div
          className="sectionHead"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="eyebrow">{eyebrow}</div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </motion.div>
        <div className="sectionBody">{children}</div>
      </div>
    </section>
  );
}
