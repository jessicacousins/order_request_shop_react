import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import PatternGallery from "./components/PatternGallery.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Footer from "./components/Footer.jsx";
import { SIZES, PATTERNS } from "./data/catalog.js";

export default function App() {
  const [selectedSize, setSelectedSize] = useState(SIZES[1].id);
  const [selectedPattern, setSelectedPattern] = useState(PATTERNS[0].id);

  const selected = useMemo(() => {
    const size = SIZES.find(s => s.id === selectedSize) || SIZES[0];
    const pattern = PATTERNS.find(p => p.id === selectedPattern) || PATTERNS[0];
    return { size, pattern };
  }, [selectedSize, selectedPattern]);

  return (
    <div className="appShell">
      <Navbar />
      <main>
        <Hero
          selectedSize={selected.size}
          selectedPattern={selected.pattern}
          onPickSize={setSelectedSize}
          onPickPattern={setSelectedPattern}
        />

        <Section
          id="sizes"
          eyebrow="Sizes"
          title="Choose the perfect fit"
          subtitle="Three thoughtfully-sized options for gifting, lounging, and full couch coverage. Every order is made by hand with careful finish work."
        >
          <ProductGrid
            sizes={SIZES}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
          />
        </Section>

        <Section
          id="patterns"
          eyebrow="Patterns"
          title="Prints that feel personal"
          subtitle="Military, Sunflowers, Cats, Moose, and more — plus a custom-made option for your exact vision."
        >
          <PatternGallery
            patterns={PATTERNS}
            selectedPattern={selectedPattern}
            onSelectPattern={setSelectedPattern}
          />
        </Section>

        <Section
          id="order"
          eyebrow="Order"
          title="Request an order PDF in seconds"
          subtitle="Fill out the form and download a clean, professional PDF you can email to the seller. You’ll keep a copy, and your details will be nicely formatted."
        >
          <OrderForm
            sizes={SIZES}
            patterns={PATTERNS}
            defaultSizeId={selectedSize}
            defaultPatternId={selectedPattern}
          />
        </Section>

        <motion.section
          className="trustStrip"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="trustCard">
            <div>
              <h3>Professional, friendly, and transparent</h3>
              <p>
                Clear sizing, clear patterns, and a downloadable order summary.
                Your PDF includes everything needed to quote and confirm your blanket.
              </p>
            </div>
            <div className="trustBadges">
              <div className="badge">Handmade</div>
              <div className="badge">Custom Options</div>
              <div className="badge">Order PDF</div>
              <div className="badge">Responsive</div>
            </div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
