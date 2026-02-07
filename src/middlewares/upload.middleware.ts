import multer from "multer";
import path from "path";
import fs from "fs";

// Folder untuk menyimpan file upload
const UPLOAD_DIR = "uploads";

// Buat folder jika belum ada
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Konfigurasi penyimpanan file
const storageConfig = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, UPLOAD_DIR);
  },
  filename: (_req, file, callback) => {
    // Format: timestamp-randomnumber.extension
    const timestamp = Date.now();
    const randomNum = Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    callback(null, `${timestamp}-${randomNum}${ext}`);
  },
});

// Filter hanya file gambar
const imageFilter = (
  _req: any,
  file: Express.Multer.File,
  callback: multer.FileFilterCallback
) => {
  // Cek apakah file adalah gambar
  const isImage = file.mimetype.startsWith("image/");
  if (isImage) {
    callback(null, true);
  } else {
    callback(new Error("File harus berupa gambar"));
  }
};

// Export multer instance
export const upload = multer({
  storage: storageConfig,
  fileFilter: imageFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // Max 5MB
  },
});
