import { withBase } from "./asset";

const rawImages = {
  hero: "/images/hero.jpeg",
  garden: "/images/13.jpeg",
  conservation: "/images/14.jpeg",
  observatorio: "/images/13.jpeg",
  bio: ["/images/12.jpeg", "/images/15.jpeg", "/images/7.jpeg"],
  biodiversidade: {
    1: "/images/biodiversidade/1.jpg",
    2: "/images/biodiversidade/2.jpg",
    3: "/images/biodiversidade/3.jpg",
    4: "/images/biodiversidade/4.jpg",
    5: "/images/biodiversidade/5.jpg",
    6: "/images/biodiversidade/6.jpg",
  },
};

// Acrescenta o basePath do GitHub Pages (ex.: "/observatorio-beija-flor") a cada caminho local.
export const images = withBase(rawImages);
