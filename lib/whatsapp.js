export const whatsapp = {
  number: "5585996782498",
  label: { pt: "Falar pelo WhatsApp", en: "Chat on WhatsApp" },
  message: {
    pt: "Olá! Vim pelo site do Observatório de Beija-Flores e gostaria de mais informações.",
    en: "Hello! I found the Hummingbird Observatory website and would like more information.",
  },
};

export function whatsappHref(lang = "pt") {
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.message[lang] ?? whatsapp.message.pt)}`;
}