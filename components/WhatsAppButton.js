"use client";

import { useLang } from "./LanguageProvider";
import { WhatsAppIcon } from "./Icons";
import { whatsapp, whatsappHref } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  const { lang } = useLang();

  return (
    <a
      href={whatsappHref(lang)}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.label[lang]}
      title={whatsapp.label[lang]}
    >
      <WhatsAppIcon />
    </a>
  );
}