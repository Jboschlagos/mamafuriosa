// Prueba de conexión con Cloudinary (no sube nada)
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

try {
  const respuesta = await cloudinary.api.ping();
  console.log("✅ Conexión OK:", respuesta.status);
} catch (error) {
  console.error("❌ Error:", error.error?.message || error.message);
}
