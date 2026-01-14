import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#sizes", label: "Sizes" },
  { href: "#patterns", label: "Patterns" },
  { href: "#order", label: "Order PDF" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={"navWrap" + (scrolled ? " navWrapScrolled" : "")}
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="container navInner">
        <a className="brand" href="#top" aria-label="CozyCraft Studio">
          <span className="brandMark" aria-hidden="true">◼</span>
          <span className="brandText">
            <span className="brandName">CozyCraft Studio</span>
            <span className="brandTag">Handmade blankets, made to order</span>
          </span>
        </a>

        <nav className="navLinks" aria-label="Primary">
          {links.map(l => (
            <a key={l.href} className="navLink" href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn btnPrimary navCta" href="#order">
            Start an Order <span className="kbd">PDF</span>
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
