import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function PatternGallery({ patterns, selectedPattern, onSelectPattern }) {
  const groups = useMemo(() => {
    const featured = patterns.filter(p => p.featured);
    const rest = patterns.filter(p => !p.featured);
    return { featured, rest };
  }, [patterns]);

  return (
    <div className="patternWrap">
      <div className="patternGrid">
        {groups.featured.map((p, i) => {
          const active = p.id === selectedPattern;
          return (
            <motion.button
              key={p.id}
              type="button"
              className={"patternCard card" + (active ? " patternCardActive glowRing" : "")}
              onClick={() => onSelectPattern(p.id)}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.06 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="patternThumb">
                <img src="/placeholder123.png" alt={`${p.name} preview placeholder`} draggable={false} />
                <div className="patternRibbon" aria-hidden="true">{p.tag}</div>
              </div>
              <div className="patternInfo">
                <div className="patternName">{p.name}</div>
                <div className="patternShort">{p.short}</div>
                <div className="patternNote">{p.note}</div>
              </div>
              <div className="patternPick">
                <span className={"selectDot" + (active ? " selectDotOn" : "")} aria-hidden="true" />
                <span>{active ? "Selected" : "Select pattern"}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="patternList card">
        <div className="patternListHead">
          <div>
            <div className="patternListTitle">More options</div>
            <div className="patternListSub">Click to select — your choice carries into the order form.</div>
          </div>
          <div className="patternListHint">Tip: choose <strong>Custom Made</strong> to describe your own print.</div>
        </div>

        <div className="patternPills">
          {groups.rest.map((p) => {
            const active = p.id === selectedPattern;
            return (
              <button
                key={p.id}
                type="button"
                className={"pill pillSelect" + (active ? " pillSelectOn" : "")}
                onClick={() => onSelectPattern(p.id)}
              >
                <span className={"selectDot" + (active ? " selectDotOn" : "")} aria-hidden="true" />
                <span className="pillText">
                  <span className="pillTop">{p.name}</span>
                  <span className="pillSub">{p.short}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
