// Encabezado compartido de las secciones (tienda, comunidad, sobre mí).
// El ancho y el margen exterior los controla layout.js; aquí solo el relleno de la franja blanca.
export default function EncabezadoSeccion({
  antetitulo,
  titulo,
  bajada,
  accion,
  children,
}) {
  return (
    <section className="bg-surface px-3.5 py-8 text-carbon md:px-7 md:py-13.5">
      {antetitulo && (
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-carbon/60">
          {antetitulo}
        </p>
      )}

      <div className="md:flex md:items-center md:justify-between md:gap-8">
        <h1 className="max-w-3xl text-3xl leading-tight md:text-5xl">{titulo}</h1>

        {accion && <div className="mt-6 md:mt-0 md:shrink-0">{accion}</div>}
      </div>

      {bajada && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-carbon/75">
          {bajada}
        </p>
      )}

      {children}
    </section>
  );
}
