"use client";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../config/site";

// OneClick contact targets come from config/site.js (edit them there).
const { whatsapp, website, message } = siteConfig.oneclick;
const WA_LINK = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
const ONECLICK_SITE = website;

function Whats() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.16 0 4.19.84 5.72 2.37a8.06 8.06 0 0 1 2.37 5.73c0 4.47-3.64 8.1-8.1 8.1a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-2.98-.2-.31a8.06 8.06 0 0 1-1.24-4.3c0-4.47 3.64-8.1 8.1-8.1Zm-2.7 4.02c-.14 0-.36.05-.55.26-.19.2-.72.7-.72 1.72s.74 2 .84 2.14c.1.14 1.44 2.3 3.56 3.14 1.77.7 2.13.56 2.51.53.38-.03 1.24-.5 1.42-1 .18-.5.18-.92.12-1.01-.05-.09-.19-.14-.4-.24-.21-.11-1.24-.61-1.43-.68-.19-.07-.33-.1-.47.1-.14.21-.54.68-.66.82-.12.14-.24.16-.45.05-.21-.1-.88-.32-1.68-1.03-.62-.55-1.04-1.24-1.16-1.45-.12-.21-.01-.32.09-.43.09-.09.21-.24.31-.36.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.36-.05-.1-.46-1.13-.64-1.55-.17-.4-.34-.35-.47-.36l-.4-.01Z"/>
    </svg>
  );
}

export default function DemoModal() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    // Any contact/order button carries data-demo: intercept and show this dialog.
    const onClick = (e) => {
      const t = e.target.closest && e.target.closest("[data-demo]");
      if (t) { e.preventDefault(); lastFocus.current = t; setOpen(true); }
    };
    const onOpen = (e) => { lastFocus.current = document.activeElement; setOpen(true); };
    document.addEventListener("click", onClick);
    window.addEventListener("oneclick:open", onOpen);
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("oneclick:open", onOpen); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const f = panelRef.current && panelRef.current.querySelector("button, a");
    if (f) f.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={() => setOpen(false)}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="demo-title"
        ref={panelRef} onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-x" aria-label="Close" onClick={() => setOpen(false)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
        <div className="modal-kick"><span /> SAMPLE WEBSITE</div>
        <h2 id="demo-title" className="modal-title">Iron Forge isn't a real gym.</h2>
        <p className="modal-body">
          This page is a demonstration built by OneClick to show what a gym site looks like when it's
          done properly. The name, the prices and the address are invented, so there's no session to
          book and nobody to call.
        </p>
        <p className="modal-body">If you run a business and want one of these, that part is real.</p>
        <a className="btn btn-primary modal-btn" href={WA_LINK} target="_blank" rel="noopener noreferrer">
          <Whats /> Message OneClick on WhatsApp
        </a>
        <a className="btn btn-ghost modal-btn" href={ONECLICK_SITE} target="_blank" rel="noopener noreferrer">
          See OneClick
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" style={{ marginLeft: ".2em" }}>
            <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}
