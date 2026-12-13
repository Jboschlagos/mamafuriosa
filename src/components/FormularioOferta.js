"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ubicaciones } from "@/lib/ubicaciones";
import { modalidades } from "@/lib/ofertas";
import { crearOferta } from "@/app/comunidad/publicar/actions";

const estiloCampo = "w-full rounded border border-gris-calido bg-white p-3";

// Etiqueta + campo, para no repetir el mismo bloque en cada input
function Campo({ id, etiqueta, ayuda, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {etiqueta}
      </label>
      {children}
      {ayuda && <p className="mt-1 text-sm text-carbon/70">{ayuda}</p>}
    </div>
  );
}

export default function FormularioOferta() {
  const [estado, accion, enviando] = useActionState(crearOferta, {});
  const v = estado.valores ?? {};

  // Las listas encadenadas necesitan estado: al cambiar la región cambian las provincias
  const [region, setRegion] = useState("");
  const [provincia, setProvincia] = useState("");
  const [comuna, setComuna] = useState("");

  const provincias =
    ubicaciones.find((r) => r.codigo === region)?.provincias ?? [];
  const comunas = provincias.find((p) => p.codigo === provincia)?.comunas ?? [];

  if (estado.ok) {
    return (
      <div role="status" className="border border-gris-calido bg-surface p-6">
        <h2 className="text-2xl">¡Gracias!</h2>
        <p className="mt-3 text-carbon/75">
          Tu oferta quedó en revisión. Cuando el equipo la apruebe, aparecerá en
          la comunidad.
        </p>
        <Link
          href="/comunidad"
          className="mt-5 inline-block font-semibold underline"
        >
          Volver a la comunidad
        </Link>
      </div>
    );
  }

  return (
    <form action={accion} className="space-y-5">
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-rojo/40 bg-rojo/5 p-3 text-sm text-rojo"
        >
          {estado.error}
        </p>
      )}

      <Campo id="titulo" etiqueta="Título de la oferta">
        <input
          id="titulo"
          name="titulo"
          required
          maxLength={120}
          defaultValue={v.titulo}
          className={estiloCampo}
        />
      </Campo>

      <Campo id="emprendimiento" etiqueta="Emprendimiento o empresa">
        <input
          id="emprendimiento"
          name="emprendimiento"
          required
          maxLength={120}
          defaultValue={v.emprendimiento}
          className={estiloCampo}
        />
      </Campo>

      <Campo id="descripcion" etiqueta="Descripción (opcional)">
        <textarea
          id="descripcion"
          name="descripcion"
          rows={5}
          maxLength={1000}
          defaultValue={v.descripcion}
          className={estiloCampo}
        />
      </Campo>

      <Campo id="region" etiqueta="Región">
        <select
          id="region"
          name="region"
          required
          value={region}
          onChange={(e) => {
            setRegion(e.target.value);
            setProvincia("");
            setComuna("");
          }}
          className={estiloCampo}
        >
          <option value="">Elige una región</option>
          {ubicaciones.map((r) => (
            <option key={r.codigo} value={r.codigo}>
              {r.nombre}
            </option>
          ))}
        </select>
      </Campo>

      <Campo id="provincia" etiqueta="Provincia">
        <select
          id="provincia"
          name="provincia"
          required
          value={provincia}
          disabled={!region}
          onChange={(e) => {
            setProvincia(e.target.value);
            setComuna("");
          }}
          className={estiloCampo}
        >
          <option value="">Elige una provincia</option>
          {provincias.map((p) => (
            <option key={p.codigo} value={p.codigo}>
              {p.nombre}
            </option>
          ))}
        </select>
      </Campo>

      <Campo id="comuna" etiqueta="Comuna">
        <select
          id="comuna"
          name="comuna"
          required
          value={comuna}
          disabled={!provincia}
          onChange={(e) => setComuna(e.target.value)}
          className={estiloCampo}
        >
          <option value="">Elige una comuna</option>
          {comunas.map((c) => (
            <option key={c.codigo} value={c.codigo}>
              {c.nombre}
            </option>
          ))}
        </select>
      </Campo>

      <Campo id="modalidad" etiqueta="Modalidad">
        <select
          id="modalidad"
          name="modalidad"
          required
          defaultValue={v.modalidad ?? ""}
          className={estiloCampo}
        >
          <option value="">Elige una modalidad</option>
          {modalidades.map((m) => (
            <option key={m} value={m} className="capitalize">
              {m}
            </option>
          ))}
        </select>
      </Campo>

      <fieldset className="space-y-5">
        <legend className="mb-1 font-medium">Contacto (al menos uno)</legend>

        <Campo id="correo" etiqueta="Correo">
          <input
            id="correo"
            name="correo"
            type="email"
            maxLength={200}
            defaultValue={v.correo}
            className={estiloCampo}
          />
        </Campo>

        <Campo
          id="whatsapp"
          etiqueta="WhatsApp"
          ayuda="Ejemplo: +56 9 1234 5678"
        >
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            maxLength={200}
            defaultValue={v.whatsapp}
            className={estiloCampo}
          />
        </Campo>

        <Campo id="red_social" etiqueta="Instagram u otra red o enlace">
          <input
            id="red_social"
            name="red_social"
            maxLength={200}
            defaultValue={v.red_social}
            className={estiloCampo}
          />
        </Campo>
      </fieldset>

      <button
        type="submit"
        disabled={enviando}
        className="bg-carbon px-5 py-3 font-semibold text-white hover:bg-ciruela disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Enviar para revisión"}
      </button>
    </form>
  );
}
