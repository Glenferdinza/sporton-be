import { Request, Response } from "express";
import Bank from "../models/bank.model";

// Tambah bank baru
export const addBank = async (req: Request, res: Response): Promise<void> => {
  try {
    const newBank = new Bank(req.body);
    await newBank.save();

    res.status(201).json({
      success: true,
      message: "Bank berhasil ditambahkan",
      data: newBank,
    });
  } catch (err) {
    console.error("Error tambah bank:", err);
    res.status(500).json({ success: false, message: "Gagal menambah bank" });
  }
};

// Ambil semua bank
export const getAllBanks = async (_req: Request, res: Response): Promise<void> => {
  try {
    const banks = await Bank.find();

    res.status(200).json(banks);
  } catch (err) {
    console.error("Error ambil bank:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data bank" });
  }
};

// Update bank
export const updateBank = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updated = await Bank.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) {
      res.status(404).json({ success: false, message: "Bank tidak ditemukan" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Bank berhasil diupdate",
      data: updated,
    });
  } catch (err) {
    console.error("Error update bank:", err);
    res.status(500).json({ success: false, message: "Gagal mengupdate bank" });
  }
};

// Hapus bank
export const deleteBank = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Bank.findByIdAndDelete(id);

    if (!deleted) {
      res.status(404).json({ success: false, message: "Bank tidak ditemukan" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Bank berhasil dihapus",
    });
  } catch (err) {
    console.error("Error hapus bank:", err);
    res.status(500).json({ success: false, message: "Gagal menghapus bank" });
  }
};
