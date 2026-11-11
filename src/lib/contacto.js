// Arma los enlaces de contacto a partir de lo guardado en la base de datos.
// Sirve para vendedoras (tienda) y, más adelante, para las ofertas (comunidad).

// "+56 9 1234 5678", "912345678" o "56912345678" → "https://wa.me/56912345678?text=..."
export function enlaceWhatsapp(numero, mensaje = "") {
  if (!numero) return null;
  let digitos = String(numero).replace(/\D/g, "");
  if (digitos.length === 9) digitos = "56" + digitos; // celular chileno sin código de país
  if (digitos.length < 11) return null;
  const texto = mensaje ? `?text=${encodeURIComponent(mensaje)}` : "";
  return `https://wa.me/${digitos}${texto}`;
}

// "@usuaria", "usuaria" o una URL completa → URL de Instagram
export function enlaceInstagram(valor) {
  if (!valor) return null;
  const limpio = String(valor).trim();
  if (limpio.startsWith("http")) return limpio;
  const usuaria = limpio.replace(/^@/, "");
  return usuaria ? `https://www.instagram.com/${usuaria}/` : null;
}
