"use client";

import { useLang } from "./LanguageProvider";
import { ArrowIcon, CheckIcon } from "./Icons";
import { comoFuncionaContent } from "@/lib/como-funciona-content";
import { whatsappHref } from "@/lib/whatsapp";

export default function ComoFuncionaPage() {
  const { lang } = useLang();
  const c = comoFuncionaContent[lang];

  return (
    <>
      <section className="obs-hero">
        <div className="obs-hero__inner">
          <p className="eyebrow eyebrow--green eyebrow--noline obs-hero__eyebrow">{c.hero.eyebrow}</p>
          <h1>
            {c.hero.title[0]}
            <br />
            {c.hero.title[1]}
          </h1>
          <p className="obs-hero__text">{c.hero.text}</p>
        </div>
      </section>

      <section className="cf-tips">
        <div className="container">
          <div className="cf-tips__box">
            <div>
              <p className="eyebrow eyebrow--gold">{c.tips.eyebrow}</p>
              <h2>{c.tips.title}</h2>
            </div>
            <ul className="cf-tips__list">
              {c.tips.items.map((item) => (
                <li key={item}>
                  <CheckIcon size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="obs-cta">
        <div className="container">
          <div className="obs-cta__box">
            <div>
              <p className="eyebrow eyebrow--gold-on-dark">{c.cta.eyebrow}</p>
              <h2>
                {c.cta.title[0]}
                <br />
                {c.cta.title[1]}
              </h2>
            </div>
            <a
              href={whatsappHref(lang, "booking")}
              className="btn btn--white"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.cta.button} <ArrowIcon />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}