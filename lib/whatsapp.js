export const whatsapp = {
  number: "5585996782498",
  label: { pt: "Falar pelo WhatsApp", en: "Chat on WhatsApp" },
  message: {
    // Botão "Tirar dúvidas"
    pt: "Olá! Vim pelo site do Observatório de Beija-Flores e gostaria de mais informações.",
    en: "Hello! I found the Hummingbird Observatory website and would like more information.",
  },
  booking: {
    // Botão "Agendar visita"
    pt: "Olá! Vim pelo site do Observatório de Beija-Flores e gostaria de agendar uma visita.",
    en: "Hello! I found the Hummingbird Observatory website and would like to book a visit.",
  },
};

export function whatsappHref(lang = "pt", type = "message") {
  const texts = whatsapp[type] ?? whatsapp.message;
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(texts[lang] ?? texts.pt)}`;
}