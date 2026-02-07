import mongoose, { Schema, Document } from "mongoose";

// Interface untuk type safety
export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Schema definisi
const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, "Nama produk wajib diisi"],
    },
    description: {
      type: String,
      required: [true, "Deskripsi produk wajib diisi"],
    },
    price: {
      type: Number,
      required: [true, "Harga produk wajib diisi"],
      min: [0, "Harga tidak boleh negatif"],
    },
    stock: {
      type: Number,
      required: [true, "Stok produk wajib diisi"],
      min: [0, "Stok tidak boleh negatif"],
    },
    imageUrl: {
      type: String,
      required: [true, "Gambar produk wajib diisi"],
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Kategori produk wajib diisi"],
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;
