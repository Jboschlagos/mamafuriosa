"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Carrusel de tarjetas reutilizable. Recibe:
// items: [{ numero, categoria, titulo, descripcion }]
export default function Carrusel({ antetitulo, titulo, items }) {
  const carruselRef = useRef(null);

  function desplazar(direccion) {
    if (!carruselRef.current) return;

    const tarjeta = carruselRef.current.querySelector("article");
    const distancia = tarjeta ? tarjeta.clientWidth + 24 : 300;

    carruselRef.current.scrollBy({
      left: direccion === "derecha" ? distancia : -distancia,
      behavior: "smooth",
    });
  }

  return (
    <section
      aria-labelledby="carrusel-titulo"
      className="border-y border-gris-calido bg-gris-calido/20 px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          {antetitulo && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-carbon/60">
              {antetitulo}
            </p>
          )}
          <h2 id="carrusel-titulo" className="text-3xl md:text-4xl">
            {titulo}
          </h2>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => desplazar("izquierda")}
            aria-label="Ver tarjetas anteriores"
            className="flex size-11 items-center justify-center rounded-full border border-gris-calido transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>

          <button
            type="button"
            onClick={() => desplazar("derecha")}
            aria-label="Ver tarjetas siguientes"
            className="flex size-11 items-center justify-center rounded-full border border-gris-calido transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>

      <div
        ref={carruselRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4"
      >
        {items.map((item) => (
          <article
            key={item.numero}
            className="flex min-h-[280px] min-w-[85%] snap-start flex-col rounded-2xl border border-gris-calido bg-surface p-6 sm:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)]"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-carbon/60">
                {item.categoria}
              </span>
              <span className="font-titulo text-2xl text-carbon/30">
                {item.numero}
              </span>
            </div>

            <h3 className="font-titulo text-2xl">{item.titulo}</h3>

            <p className="mt-4 text-sm leading-relaxed text-carbon/70">
              {item.descripcion}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-2 text-xs text-carbon/55">
        Desliza las tarjetas o utiliza las flechas para explorar.
      </p>
    </section>
  );
}
