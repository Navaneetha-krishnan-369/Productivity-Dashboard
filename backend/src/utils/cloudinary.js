import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dniqmxpsi',
  api_key: process.env.CLOUDINARY_API_KEY || '497759432784581',
  api_secret: process.env.CLOUDINARY_API_SECRET || '9V6nGJmJMj4bm3PLp94pH2Zy7bM',
});

export async function uploadBufferOrFallback(buffer) {
  const hasCreds = Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
  if (!hasCreds) {
    return { secure_url: `data:image/jpeg;base64,${buffer.toString("base64")}` };
  }
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: "reports" }, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
    stream.end(buffer);
  });
}

export default cloudinary;