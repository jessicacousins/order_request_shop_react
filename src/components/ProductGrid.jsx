import React from "react";
import { motion } from "framer-motion";

export default function ProductGrid({ sizes, selectedSize, onSelectSize }) {
  return (
    <div className="grid3">
      {sizes.map((s, idx) => {
        const active = s.id === selectedSize;
        return (
          <motion.button
            key={s.id}
            type="button"
            className={"sizeCard card" + (active ? " sizeCardActive glowRing" : "")}
            onClick={() => onSelectSize(s.id)}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.05 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="sizeTop">
              <div className="sizeName">{s.name}</div>
              <div className="sizePrice">{s.priceRange}</div>
            </div>
            <div className="sizeDims">{s.dimensions}</div>
            <div className="sizeDesc">{s.description}</div>
            <div className="sizeMeta">
              <div className="metaPill">Best for: <strong>{s.bestFor}</strong></div>
              <div className="metaPill">Lead time: <strong>{s.leadTime}</strong></div>
            </div>
            <div className="sizeFooter">
              <span className={"selectDot" + (active ? " selectDotOn" : "")} aria-hidden="true" />
              <span>{active ? "Selected" : "Select this size"}</span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
