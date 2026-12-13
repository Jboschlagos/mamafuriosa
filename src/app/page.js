import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero
        titular="La furia tiene una voz."
        subtitulo="Reflexiones, información y una comunidad de mujeres que se acompaña."
        textoBoton="conoce la comunidad"
        href="/comunidad"
      />
      <Hero
        titular="Prueba sección dos."
        subtitulo="Texto de prueba para medir el espacio entre secciones."
        textoBoton="ir a la tienda"
        href="/tienda"
      />
      <Hero
        titular="Prueba sección tres."
        subtitulo="Otro texto de prueba, solo para ver cómo se apilan."
        textoBoton="sobre mí"
        href="/sobre-mi"
      />
    </>
  );
}
