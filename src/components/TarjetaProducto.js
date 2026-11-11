import Link from "next/link";
import Image from "next/image";
import { formatearPrecio } from "@/lib/formato";
import { esFotoValida } from "@/lib/fotos";

export default function TarjetaProducto({ producto }) {
  const { id, nombre, precio, disponible, categoria, vendedora, foto_1 } =
    producto;

  return (
    <Link href={`/tienda/${id}`} className="block bg-surface">
      {/* Foto cuadrada; si no hay foto válida queda el fondo gris cálido */}
      <div className="relative aspect-square bg-gris-calido">
        {esFotoValida(foto_1) && (
          <Image
            src={foto_1}
            alt={nombre}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />
        )}

        {!disponible && (
          <span className="absolute bottom-2 right-2 bg-carbon px-2 py-1 text-xs font-semibold uppercase text-white">
            Agotado
          </span>
        )}
      </div>

      <div className="p-3">
        {categoria && (
          <p className="text-xs uppercase tracking-widest text-carbon/60">
            {categoria}
          </p>
        )}
        <h2 className="mt-1 text-base leading-tight">{nombre}</h2>
        <p className="mt-2 font-semibold">{formatearPrecio(precio)}</p>
        <p className="mt-1 text-xs text-carbon/60">por {vendedora}</p>
      </div>
    </Link>
  );
}
