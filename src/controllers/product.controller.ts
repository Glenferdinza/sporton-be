import { Request, Response } from "express";
import Product from "../models/product.model";

// Tambah produk baru
export const addProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = req.body;

    // Handle file upload
    if (req.file) {
      data.imageUrl = req.file.path;
    }

    const newProduct = new Product(data);
    await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Produk berhasil ditambahkan",
      data: newProduct,
    });
  } catch (err) {
    console.error("Error tambah produk:", err);
    res.status(500).json({ success: false, message: "Gagal menambah produk" });
  }
};

// Ambil semua produk
export const getAllProducts = async (_req: Request, res: Response): Promise<void> => {
  try {
    // Populate untuk ambil data kategori juga
    const products = await Product.find()
      .populate("category")
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (err) {
    console.error("Error ambil produk:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data produk" });
  }
};

// Ambil produk berdasarkan ID
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate("category");

    if (!product) {
      res.status(404).json({ success: false, message: "Produk tidak ditemukan" });
      return;
    }

    res.status(200).json(product);
  } catch (err) {
    console.error("Error ambil produk:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data produk" });
  }
};

// Update produk
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const data = req.body;

    // Handle file upload
    if (req.file) {
      data.imageUrl = req.file.path;
    }

    const updated = await Product.findByIdAndUpdate(id, data, { new: true });

    if (!updated) {
      res.status(404).json({ success: false, message: "Produk tidak ditemukan" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Produk berhasil diupdate",
      data: updated,
    });
  } catch (err) {
    console.error("Error update produk:", err);
    res.status(500).json({ success: false, message: "Gagal mengupdate produk" });
  }
};

// Hapus produk
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      res.status(404).json({ success: false, message: "Produk tidak ditemukan" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Produk berhasil dihapus",
    });
  } catch (err) {
    console.error("Error hapus produk:", err);
    res.status(500).json({ success: false, message: "Gagal menghapus produk" });
  }
};
