import { enlaceWhatsapp, enlaceInstagram } from "@/lib/contacto";

// Botones de contacto con la vendedora. Si falta un dato, ese botón no aparece.
export default function BotonesContacto({ whatsapp, instagram, mensaje }) {
  const urlWhatsapp = enlaceWhatsapp(whatsapp, mensaje);
  const urlInstagram = enlaceInstagram(instagram);

  if (!urlWhatsapp && !urlInstagram) return null;

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      {urlWhatsapp && (
        <a
          href={urlWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-carbon px-6 py-3 text-center font-semibold text-surface hover:bg-ciruela focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Escribir por WhatsApp
        </a>
      )}

      {urlInstagram && (
        <a
          href={urlInstagram}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-carbon px-6 py-3 text-center font-semibold hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Ver Instagram
        </a>
      )}
    </div>
  );
}
