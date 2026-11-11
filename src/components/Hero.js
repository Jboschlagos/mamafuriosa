import Boton from "./Boton";

// Bloque principal de la portada: el titular es el único h1 de la página
export default function Hero({ titular, subtitulo, textoBoton, href }) {
  return (
    <section className="py-10 md:py-16">
      <h1 className="titular-hero">{titular}</h1>
      <p className="mt-4 max-w-prose text-lg">{subtitulo}</p>
      <div className="mt-6">
        <Boton href={href}>{textoBoton}</Boton>
      </div>
    </section>
  );
}
