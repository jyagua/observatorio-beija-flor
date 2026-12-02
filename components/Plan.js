"use client";

import { useLang } from "./LanguageProvider";
import { ArrowIcon, CalendarIcon } from "./Icons";
import { whatsappHref } from "@/lib/whatsapp";

export default function Plan() {
  const { t, lang } = useLang();
  const p = t.plan;

  return (
    <section className="plan">
      <div className="container">
        <div className="plan__box">
          <div className="plan__text">
            <p className="eyebrow eyebrow--green">{p.eyebrow}</p>
            <h2>{p.title}</h2>
            <p className="lead">{p.text}</p>
            <a
              href={whatsappHref(lang, "booking")}
              className="btn btn--solid"
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.cta} <ArrowIcon />
            </a>
          </div>

          <div className="plan__arch" aria-hidden="true">
            <small>{p.city}</small>
            <strong>{p.state}</strong>
            <CalendarIcon />
          </div>
        </div>
      </div>
    </section>
  );
}