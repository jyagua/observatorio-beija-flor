// Acrescenta o basePath (ex.: "/observatorio-beija-flor") aos arquivos locais da pasta public.
// Links externos (https://...) e valores vazios passam direto, sem alteração.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path) =>
  typeof path === "string" && path.startsWith("/") ? `${base}${path}` : path;

// Aplica asset() em todos os textos de um objeto/lista, não importa a estrutura.
export function withBase(value) {
  if (typeof value === "string") return asset(value);
  if (Array.isArray(value)) return value.map(withBase);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withBase(v)]));
  }
  return value;
}
