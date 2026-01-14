import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import { formatMoney, todayISO, safeText } from "../utils/format.js";

const EMAIL_PLACEHOLDER = "seller@example.com";

function makePdf({ form, size, pattern }) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const margin = 54;
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const line = (y) => {
    doc.setDrawColor(31, 35, 40);
    doc.setLineWidth(0.6);
    doc.line(margin, y, pageW - margin, y);
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("CozyCraft Studio — Blanket Order Request", margin, 70);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(31, 35, 40);
  doc.text(`Generated: ${todayISO()}`, margin, 92);
  doc.text(
    "This PDF is intended to be emailed to the seller to request a quote/confirmation.",
    margin,
    110
  );
  line(126);

  const leftX = margin;
  const rightX = pageW / 2 + 6;
  let y = 154;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Customer Information", leftX, y);
  doc.text("Order Details", rightX, y);
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  const rowsLeft = [
    ["Name", form.customerName],
    ["Email", form.customerEmail],
    ["Phone", form.customerPhone || "—"],
    ["Preferred contact", form.preferredContact],
    ["Shipping city/state", form.cityState || "—"],
  ];

  const rowsRight = [
    ["Size", `${size.name} (${size.dimensions})`],
    ["Pattern", pattern.name],
    ["Quantity", String(form.quantity)],
    ["Requested colors", form.colorNotes || "—"],
    ["Personalization", form.personalization || "—"],
    ["Custom details", form.customDetails || "—"],
    ["Budget range", form.budgetRange || "—"],
  ];

  const drawKV = (x, y0, rows) => {
    let yv = y0;
    rows.forEach(([k, v]) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${k}:`, x, yv);
      doc.setFont("helvetica", "normal");
      const text = safeText(v);
      const maxW = pageW / 2 - margin - 20;
      const lines = doc.splitTextToSize(text, maxW);
      doc.text(lines, x + 98, yv);
      yv += 16 + (lines.length - 1) * 12;
    });
    return yv;
  };

  const yLeftEnd = drawKV(leftX, y, rowsLeft);
  const yRightEnd = drawKV(rightX, y, rowsRight);

  y = Math.max(yLeftEnd, yRightEnd) + 16;
  line(y);
  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Notes & Timing", margin, y);
  y += 16;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const notesText = safeText(form.notes || "—");
  const notesLines = doc.splitTextToSize(notesText, pageW - margin * 2);
  doc.text(notesLines, margin, y);
  y += 14 + (notesLines.length - 1) * 12;

  y += 8;
  doc.setFont("helvetica", "bold");
  doc.text("Estimated price range:", margin, y);
  doc.setFont("helvetica", "normal");
  doc.text(
    `${size.priceRange} (final quote confirmed by seller)`,
    margin + 150,
    y
  );

  y += 22;
  doc.setFont("helvetica", "bold");
  doc.text("Suggested email subject:", margin, y);
  doc.setFont("helvetica", "normal");
  doc.text(`Order Request — ${size.name} — ${pattern.name}`, margin + 165, y);

  y += 18;
  doc.setFont("helvetica", "bold");
  doc.text("Send to:", margin, y);
  doc.setFont("helvetica", "normal");
  doc.text(form.sellerEmail || EMAIL_PLACEHOLDER, margin + 50, y);

  // Footer
  doc.setTextColor(31, 35, 40);
  doc.setFontSize(10);
  doc.text(
    "Thank you! This document was generated on the client (no data is uploaded).",
    margin,
    pageH - 48
  );
  doc.text("CozyCraft Studio — Handmade Blanket Orders", margin, pageH - 34);

  return doc;
}

export default function OrderForm({
  sizes,
  patterns,
  defaultSizeId,
  defaultPatternId,
}) {
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    preferredContact: "Email",
    cityState: "",
    sellerEmail: "",
    sizeId: defaultSizeId,
    patternId: defaultPatternId,
    quantity: 1,
    colorNotes: "",
    personalization: "",
    customDetails: "",
    budgetRange: "",
    notes: "",
  });

  useEffect(() => {
    setForm((f) => ({
      ...f,
      sizeId: defaultSizeId,
      patternId: defaultPatternId,
    }));
  }, [defaultSizeId, defaultPatternId]);

  const size = useMemo(
    () => sizes.find((s) => s.id === form.sizeId) || sizes[0],
    [sizes, form.sizeId]
  );
  const pattern = useMemo(
    () => patterns.find((p) => p.id === form.patternId) || patterns[0],
    [patterns, form.patternId]
  );

  const isCustom = pattern?.id === "custom";
  const canDownload =
    form.customerName.trim() &&
    form.customerEmail.trim() &&
    form.sizeId &&
    form.patternId;

  const update = (key) => (e) => {
    const val =
      e?.target?.type === "number" ? Number(e.target.value) : e.target.value;
    setForm((f) => ({ ...f, [key]: val }));
  };

  const downloadPdf = () => {
    const doc = makePdf({ form, size, pattern });
    const fileSafeName = `${form.customerName || "customer"}_${size.name}_${
      pattern.name
    }`
      .replace(/[^a-z0-9_\- ]/gi, "")
      .trim()
      .replace(/\s+/g, "_");
    doc.save(`CozyCraft_Order_${fileSafeName || "Request"}.pdf`);
  };

  return (
    <div className="orderGrid">
      <motion.div
        className="card orderCard"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="orderHead">
          <div>
            <div className="orderTitle">Order Request</div>
            <div className="orderSub">
              Download a PDF with all details for emailing.
            </div>
          </div>
          <div className="orderMini">
            <div className="miniLabel">Selected</div>
            <div className="miniValue">
              {size.name} • {pattern.name}
            </div>
          </div>
        </div>

        <div className="formGrid">
          <div className="field">
            <label>Name *</label>
            <input
              value={form.customerName}
              onChange={update("customerName")}
              placeholder="Your name"
            />
          </div>

          <div className="field">
            <label>Email *</label>
            <input
              value={form.customerEmail}
              onChange={update("customerEmail")}
              placeholder="you@email.com"
              type="email"
            />
          </div>

          <div className="field">
            <label>Phone</label>
            <input
              value={form.customerPhone}
              onChange={update("customerPhone")}
              placeholder="(optional)"
            />
          </div>

          <div className="field">
            <label>Preferred contact</label>
            <select
              value={form.preferredContact}
              onChange={update("preferredContact")}
            >
              <option>Email</option>
              <option>Phone</option>
            </select>
          </div>

          <div className="field">
            <label>City / State</label>
            <input
              value={form.cityState}
              onChange={update("cityState")}
              placeholder="(optional)"
            />
          </div>

          <div className="field">
            <label>Seller email</label>
            <input
              value={form.sellerEmail}
              onChange={update("sellerEmail")}
              placeholder={EMAIL_PLACEHOLDER}
            />
          </div>

          <div className="field">
            <label>Size *</label>
            <select value={form.sizeId} onChange={update("sizeId")}>
              {sizes.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.dimensions}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Pattern *</label>
            <select value={form.patternId} onChange={update("patternId")}>
              {patterns.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Quantity</label>
            <input
              value={form.quantity}
              onChange={update("quantity")}
              type="number"
              min="1"
              max="10"
            />
          </div>

          <div className="field">
            <label>Budget range</label>
            <input
              value={form.budgetRange}
              onChange={update("budgetRange")}
              placeholder="(optional) e.g., $120–$160"
            />
          </div>

          <div className="field fieldSpan2">
            <label>Requested colors / theme</label>
            <input
              value={form.colorNotes}
              onChange={update("colorNotes")}
              placeholder="(optional) e.g., navy + cream, warm earth tones, etc."
            />
          </div>

          <div className="field fieldSpan2">
            <label>Personalization</label>
            <input
              value={form.personalization}
              onChange={update("personalization")}
              placeholder="(optional) name embroidery, initials, message tag, etc."
            />
          </div>

          <div className="field fieldSpan2">
            <label>Custom details {isCustom ? "(recommended)" : ""}</label>
            <textarea
              value={form.customDetails}
              onChange={update("customDetails")}
              placeholder={
                isCustom
                  ? "Describe your custom print/pattern request in detail..."
                  : "(optional) special requests, alternate print, etc."
              }
              rows={4}
            />
          </div>

          <div className="field fieldSpan2">
            <label>Notes</label>
            <textarea
              value={form.notes}
              onChange={update("notes")}
              placeholder="(optional) gifting date, shipping notes, allergies, preferred material weight, etc."
              rows={4}
            />
          </div>
        </div>

        <div className="orderActions">
          <button
            type="button"
            className={"btn btnPrimary" + (!canDownload ? " btnDisabled" : "")}
            onClick={downloadPdf}
            disabled={!canDownload}
          >
            Download Order PDF
          </button>
          <div className="orderHelper">
            <div>
              <strong>Required:</strong> name + email + size + pattern
            </div>
            <div className="muted">
              Your PDF is generated locally — nothing is uploaded.
            </div>
          </div>
        </div>
      </motion.div>

      <motion.aside
        className="card orderAside"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
      >
        <div className="asideHead">
          <div className="asideTitle">What happens next?</div>
          <div className="asideSub">
            A clear process that feels professional.
          </div>
        </div>

        <div className="steps">
          <div className="step">
            <div className="stepNum">1</div>
            <div>
              <div className="stepTitle">Download the PDF</div>
              <div className="stepBody">
                Your order details are formatted and ready to email.
              </div>
            </div>
          </div>
          <div className="step">
            <div className="stepNum">2</div>
            <div>
              <div className="stepTitle">Email the seller</div>
              <div className="stepBody">
                Use the suggested subject line and attach the PDF.
              </div>
            </div>
          </div>
          <div className="step">
            <div className="stepNum">3</div>
            <div>
              <div className="stepTitle">Confirm & quote</div>
              <div className="stepBody">
                Seller replies with timeline, final pricing, and confirmation.
              </div>
            </div>
          </div>
        </div>

        <hr className="soft" />

        <div className="asidePreview">
          <div className="previewLabel">Included in your PDF</div>
          <ul>
            <li>Customer info + contact preference</li>
            <li>Selected size, dimensions, and pattern</li>
            <li>Customization notes for any size (including Custom Made)</li>
            <li>Quantity + requested colors + budget range</li>
            <li>Suggested email subject line</li>
          </ul>
        </div>

        <div className="asideNote">
          <strong>Tip:</strong> If you choose <em>Custom Made</em>, describe
          your idea clearly (theme, colors, and any inspiration).
        </div>
      </motion.aside>
    </div>
  );
}
