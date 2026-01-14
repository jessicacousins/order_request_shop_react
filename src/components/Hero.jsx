import React from "react";
import { motion } from "framer-motion";
import { SIZES, PATTERNS } from "../data/catalog.js";

export default function Hero({ selectedSize, selectedPattern, onPickSize, onPickPattern }) {
  return (
    <section id="top" className="heroWrap">
      <div className="container heroGrid">
        <div className="heroCopy">
          <motion.div
            className="pill heroPill"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="dot" aria-hidden="true" />
            Made-by-hand • Professional ordering • Warm, modern design
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.05 }}
          >
            Handmade blankets that feel like home — crafted to last.
          </motion.h1>

          <motion.p
            className="heroSub"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
          >
            Choose a size, choose a pattern, and download a ready-to-email order PDF.
            Every order is custom-made, carefully finished, and packaged with care.
          </motion.p>

          <motion.div
            className="heroQuickPick card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.18 }}
          >
            <div className="qpRow">
              <div className="qpLabel">Quick pick</div>
              <div className="qpHint">Preselect options (you can still change them in the form)</div>
            </div>

            <div className="qpGrid">
              <div className="qpBlock">
                <div className="qpTitle">Size</div>
                <div className="qpChips">
                  {SIZES.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      className={"chip" + (selectedSize?.id === s.id ? " chipActive" : "")}
                      onClick={() => onPickSize(s.id)}
                    >
                      <span className="chipTop">{s.name}</span>
                      <span className="chipSub">{s.dimensions}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="qpBlock">
                <div className="qpTitle">Pattern</div>
                <div className="qpChips">
                  {PATTERNS.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      className={"chip" + (selectedPattern?.id === p.id ? " chipActive" : "")}
                      onClick={() => onPickPattern(p.id)}
                    >
                      <span className="chipTop">{p.name}</span>
                      <span className="chipSub">{p.short}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="heroActions">
              <a className="btn btnPrimary" href="#order">Download Order PDF</a>
              <a className="btn" href="#patterns">Browse Patterns</a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="heroMedia card"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.2 }}
        >
          <div className="mediaTop">
            <div className="mediaTitle">Preview</div>
            <div className="mediaMeta">
              <span className="mediaTag">{selectedSize?.name || "Choose a size"}</span>
              <span className="sep" aria-hidden="true">•</span>
              <span className="mediaTag">{selectedPattern?.name || "Choose a pattern"}</span>
            </div>
          </div>

          <div className="mediaImageWrap">
            <motion.img
              src="/placeholder123.png"
              alt="Blanket preview placeholder"
              className="mediaImage"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.25 }}
              draggable={false}
            />
            <div className="mediaOverlay" aria-hidden="true">
              <div className="overlayCard">
                <div className="overlayTitle">Handmade detail</div>
                <div className="overlaySub">Stitching • Edges • Softness • Color matching</div>
              </div>
            </div>
          </div>

          <div className="mediaBottom">
            <div className="miniStat">
              <div className="miniNum">3</div>
              <div className="miniLbl">Sizes</div>
            </div>
            <div className="miniStat">
              <div className="miniNum">6+</div>
              <div className="miniLbl">Patterns</div>
            </div>
            <div className="miniStat">
              <div className="miniNum">1</div>
              <div className="miniLbl">Order PDF</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
