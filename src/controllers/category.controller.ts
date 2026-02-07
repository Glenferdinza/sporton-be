import { Request, Response } from "express";
import Category from "../models/category.model";

// Tambah kategori baru
export const addCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = req.body;

    // Jika ada file upload, simpan path-nya
    if (req.file) {
      data.imageUrl = req.file.path;
    }

    const newCategory = new Category(data);
    await newCategory.save();

    res.status(201).json({
      success: true,
      message: "Kategori berhasil ditambahkan",
      data: newCategory,
    });
  } catch (err) {
    console.error("Error tambah kategori:", err);
    res.status(500).json({ success: false, message: "Gagal menambah kategori" });
  }
};

// Ambil semua kategori
export const getAllCategories = async (_req: Request, res: Response): Promise<void> => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json(categories);
  } catch (err) {
    console.error("Error ambil kategori:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data kategori" });
  }
};

// Ambil kategori berdasarkan ID
export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) {
      res.status(404).json({ success: false, message: "Kategori tidak ditemukan" });
      return;
    }

    res.status(200).json(category);
  } catch (err) {
    console.error("Error ambil kategori:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data kategori" });
  }
};

// Update kategori
export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const data = req.body;

    // Jika ada file baru, update imageUrl
    if (req.file) {
      data.imageUrl = req.file.path;
    }

    const updated = await Category.findByIdAndUpdate(id, data, { new: true });

    if (!updated) {
      res.status(404).json({ success: false, message: "Kategori tidak ditemukan" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Kategori berhasil diupdate",
      data: updated,
    });
  } catch (err) {
    console.error("Error update kategori:", err);
    res.status(500).json({ success: false, message: "Gagal mengupdate kategori" });
  }
};

// Hapus kategori
export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Category.findByIdAndDelete(id);

    if (!deleted) {
      res.status(404).json({ success: false, message: "Kategori tidak ditemukan" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Kategori berhasil dihapus",
    });
  } catch (err) {
    console.error("Error hapus kategori:", err);
    res.status(500).json({ success: false, message: "Gagal menghapus kategori" });
  }
};
