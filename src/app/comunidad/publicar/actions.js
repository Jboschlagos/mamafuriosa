"use server";

import { sql } from "@/lib/db";
import { ubicaciones } from "@/lib/ubicaciones";
import { modalidades } from "@/lib/ofertas";

// Lee un campo del formulario como texto, sin espacios sobrantes
function leer(formData, nombre) {
  return String(formData.get(nombre) || "").trim();
}

// Devuelve un mensaje de error, o null si todo está bien
function validar(v) {
  if (!v.titulo || !v.emprendimiento)
    return "Completa el título y el nombre del emprendimiento.";
  if (v.titulo.length > 120 || v.emprendimiento.length > 120)
    return "El título y el emprendimiento pueden tener hasta 120 caracteres.";
  if (v.descripcion.length > 1000)
    return "La descripción puede tener hasta 1000 caracteres.";

  // La comuna debe existir dentro de la provincia, y la provincia dentro de la región
  const region = ubicaciones.find((r) => r.codigo === v.region);
  const provincia = region?.provincias.find((p) => p.codigo === v.provincia);
  const comuna = provincia?.comunas.find((c) => c.codigo === v.comuna);
  if (!comuna) return "Elige región, provincia y comuna.";

  if (!modalidades.includes(v.modalidad)) return "Elige una modalidad.";

  if (!v.correo && !v.whatsapp && !v.red_social)
    return "Indica al menos un medio de contacto.";
  if ([v.correo, v.whatsapp, v.red_social].some((t) => t.length > 200))
    return "Los datos de contacto son demasiado largos.";
  if (v.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.correo))
    return "El correo no parece válido.";
  if (v.whatsapp && v.whatsapp.replace(/\D/g, "").length < 9)
    return "El WhatsApp debe tener al menos 9 dígitos.";

  return null;
}

export async function crearOferta(estadoPrevio, formData) {
  const valores = {
    titulo: leer(formData, "titulo"),
    emprendimiento: leer(formData, "emprendimiento"),
    descripcion: leer(formData, "descripcion"),
    region: leer(formData, "region"),
    provincia: leer(formData, "provincia"),
    comuna: leer(formData, "comuna"),
    modalidad: leer(formData, "modalidad"),
    correo: leer(formData, "correo"),
    whatsapp: leer(formData, "whatsapp"),
    red_social: leer(formData, "red_social"),
  };

  const error = validar(valores);
  if (error) return { error, valores };

  try {
    await sql`
      INSERT INTO ofertas
        (titulo, emprendimiento, descripcion, region, provincia, comuna,
         modalidad, correo, whatsapp, red_social, estado)
      VALUES
        (${valores.titulo}, ${valores.emprendimiento},
         ${valores.descripcion || null}, ${valores.region},
         ${valores.provincia}, ${valores.comuna}, ${valores.modalidad},
         ${valores.correo || null}, ${valores.whatsapp || null},
         ${valores.red_social || null}, 'pendiente')
    `;
  } catch (e) {
    console.error("Error al guardar la oferta:", e);
    return {
      error:
        "No pudimos guardar tu oferta. Inténtalo de nuevo en unos minutos.",
      valores,
    };
  }

  return { ok: true };
}
