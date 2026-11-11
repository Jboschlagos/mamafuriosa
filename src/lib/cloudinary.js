// Conexión central con Cloudinary (solo se usa en el servidor)
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Reglas de las fotos (las usará también la validación del formulario)
export const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
export const PESO_MAXIMO = 5 * 1024 * 1024; // 5 MB en bytes

// Carpeta de cada producto: mamafuriosa/productos/12
function carpetaProducto(idProducto) {
  return `mamafuriosa/productos/${idProducto}`;
}

// Sube una foto y devuelve su URL
export async function subirFoto(archivo, idProducto, numero) {
  const carpeta = carpetaProducto(idProducto);

  // El archivo del formulario se convierte a texto base64 para enviarlo
  const bytes = Buffer.from(await archivo.arrayBuffer());
  const datos = `data:${archivo.type};base64,${bytes.toString("base64")}`;

  const resultado = await cloudinary.uploader.upload(datos, {
    public_id: `${carpeta}/foto_${numero}`, // nombre único: .../12/foto_1
    asset_folder: carpeta, // carpeta visible en Cloudinary
    overwrite: true,
    transformation: [
      { width: 1200, crop: "limit", quality: "auto" }, // optimiza al subir
    ],
  });

  return resultado.secure_url;
}

// Borra todas las fotos de un producto y su carpeta
export async function borrarCarpetaProducto(idProducto) {
  const carpeta = carpetaProducto(idProducto);
  await cloudinary.api.delete_resources_by_prefix(`${carpeta}/`);
  await cloudinary.api.delete_folder(carpeta);
}

export default cloudinary;
