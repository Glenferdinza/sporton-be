import mongoose, { Schema, Document } from "mongoose";

// Interface untuk type safety
export interface ICategory extends Document {
  name: string;
  description: string;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

// Schema definisi
const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, "Nama kategori wajib diisi"],
    },
    description: {
      type: String,
      required: [true, "Deskripsi kategori wajib diisi"],
    },
    imageUrl: {
      type: String,
      required: [true, "Gambar kategori wajib diisi"],
    },
  },
  {
    timestamps: true,
  }
);

const Category = mongoose.model<ICategory>("Category", categorySchema);

export default Category;
