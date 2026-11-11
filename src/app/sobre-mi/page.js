import EncabezadoSeccion from "@/components/EncabezadoSeccion";
import Carrusel from "@/components/Carrusel";

// TEXTO PROVISORIO: borrador para revisar y corregir con Javiera.

const destacados = [
  {
    numero: "01",
    categoria: "Crianza",
    titulo: "Criar en igualdad",
    descripcion:
      "La carga de criar no se reparte de forma igual. Defiendo el derecho a criar en igualdad, en la casa y fuera de ella.",
  },
  {
    numero: "02",
    categoria: "Activismo",
    titulo: "Criar también es político",
    descripcion:
      "Lo que pasa en la crianza no es solo privado: se refleja en el trabajo, en el tiempo y en quién puede ser escuchada.",
  },
  {
    numero: "03",
    categoria: "Comunidad",
    titulo: "Acompañarnos",
    descripcion:
      "Un espacio para compartir ofertas de trabajo, emprendimientos e información entre mujeres y madres.",
  },
  {
    numero: "04",
    categoria: "Tienda",
    titulo: "Hecho por nosotras",
    descripcion:
      "Libros, ropa y talleres creados por mujeres de la comunidad, para que su trabajo tenga vitrina.",
  },
];

export default function SobreMi() {
  return (
    <div className="text-carbon">
      <EncabezadoSeccion
        antetitulo="Sobre mí"
        titulo="La furia tiene una voz."
        bajada="Soy Javiera Acosta, creadora de Mamá Furiosa y activista de @larebeliondelcuerpo. Hablo de crianza, desigualdad y de lo que nos pasa a las madres cuando nadie mira."
      >
        <p className="mt-4 max-w-2xl leading-relaxed text-carbon/70">
          Mamá Furiosa nació en Instagram como un lugar para decir en voz alta
          lo que muchas sentimos. Esta plataforma es el siguiente paso: una
          comunidad donde además de reflexionar, podamos encontrar trabajo,
          vender lo que hacemos y acompañarnos.
        </p>
      </EncabezadoSeccion>

      <div className="mt-8">
        <Carrusel
          antetitulo="Lo que me mueve"
          titulo="Ideas que nos conectan"
          items={destacados}
        />
      </div>

      <section className="py-12 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <h2 className="text-3xl leading-tight md:text-4xl">
            Criar también es un acto político.
          </h2>

          <div className="space-y-5 leading-relaxed text-carbon/75">
            <p>
              Cada madre tiene conocimientos, oficios y experiencias que valen.
              Crear espacios para compartirlos es una forma de hacernos fuertes
              juntas.
            </p>

            <p>
              Quiero que Mamá Furiosa sea un punto de partida para nuevas
              conversaciones, trabajos y proyectos. Un espacio que crezca con
              las mujeres que lo hacen suyo.
            </p>

            <p className="font-semibold text-carbon">
              Esto recién comienza. La comunidad también la construyes tú.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
