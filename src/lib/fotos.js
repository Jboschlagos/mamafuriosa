// Solo mostramos fotos alojadas en Cloudinary (las que permite next.config.mjs).
// Así una URL vacía o de otro sitio no rompe la página.
export function esFotoValida(url) {
  return typeof url === "string" && url.startsWith("https://res.cloudinary.com/");
}
