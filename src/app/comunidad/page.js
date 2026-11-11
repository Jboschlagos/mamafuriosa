import { sql } from "@/lib/db";
import EncabezadoSeccion from "@/components/EncabezadoSeccion";
import ComunidadExplorador from "@/components/ComunidadExplorador";

export const revalidate = 600;

export default async function Comunidad() {
  const ofertas = await sql`
    SELECT id, titulo, emprendimiento, region, provincia, comuna, modalidad
    FROM ofertas
    WHERE estado = 'publicada'
    ORDER BY creado_en DESC
  `;

  return (
    <div>
      <EncabezadoSeccion
        antetitulo="Mamá Furiosa"
        titulo="Comunidad"
        bajada="Conecta con oportunidades laborales, emprendimientos y personas de nuestra comunidad."
      />

      <ComunidadExplorador ofertas={ofertas} />
    </div>
  );
}
