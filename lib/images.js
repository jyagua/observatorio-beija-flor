// Em produção no GitHub Pages o site fica em /observatorio-beija-flor; o basePath do Next.js
// não é aplicado automaticamente a caminhos de arquivos da pasta public/, então prefixamos aqui.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const p = (path) => (path ? base + path : path);

export const images = {
  hero: "",
  garden: p("/images/13.jpeg"),
  conservation: p("/images/14.jpeg"),
  observatorio: p("/images/13.jpeg"),
  bio: [p("/images/12.jpeg"), p("/images/15.jpeg"), p("/images/7.jpeg")],
  biodiversidade: {
    1: p("/images/biodiversidade/1.jpg"),
    2: p("/images/biodiversidade/2.jpg"),
    3: p("/images/biodiversidade/3.jpg"),
    4: p("/images/biodiversidade/4.jpg"),
    5: p("/images/biodiversidade/5.jpg"),
    6: p("/images/biodiversidade/6.jpg"),
  },
};