import EncabezadoSeccion from "@/components/EncabezadoSeccion";
import FormularioOferta from "@/components/FormularioOferta";
import Boton from "@/components/Boton";

export const metadata = { title: "Publicar una oferta · Mamá Furiosa" };

export default function PublicarOferta() {
  return (
    <div>
      <EncabezadoSeccion
        antetitulo="Mamá Furiosa"
        titulo="Comunidad"
        bajada="Conecta con oportunidades laborales, emprendimientos y personas de nuestra comunidad."
        accion={<Boton href="/comunidad/publicar">publicar una oferta</Boton>}
      />
      <div className="mt-8 max-w-2xl">
        <FormularioOferta />
      </div>
    </div>
  );
}
