import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="footerWrap">
      <div className="container footerGrid">
        <div className="footerBrand">
          <div className="footerLogo" aria-hidden="true">◼</div>
          <div>
            <div className="footerName">CozyCraft Studio</div>
            <div className="footerTag">Handmade blankets • Made to order</div>
          </div>
        </div>

        <motion.div
          className="footerCard card"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="footerCardTitle">Ready to place an order?</div>
          <div className="footerCardSub">
            Use the order form to download a PDF, then email it to the seller.
            Swap the seller email placeholder with your real business email when you go live.
          </div>
          <div className="footerBtns">
            <a className="btn btnPrimary" href="#order">Go to Order Form</a>
            <a className="btn" href="#top">Back to Top</a>
          </div>
        </motion.div>

        <div className="footerFine">
          <div>© {new Date().getFullYear()} CozyCraft Studio. All rights reserved.</div>
          <div className="muted">Demo layout • placeholder images • PDF generated locally in browser</div>
        </div>
      </div>
    </footer>
  );
}
