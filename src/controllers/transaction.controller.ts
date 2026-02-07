import { Request, Response } from "express";
import Transaction from "../models/transaction.model";
import Product from "../models/product.model";

// Buat transaksi baru (checkout)
export const createCheckout = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = req.body;

    console.log("Request body:", data);
    console.log("Request file:", req.file);

    // Validasi file bukti pembayaran
    if (!req.file) {
      res.status(400).json({ 
        success: false, 
        message: "Bukti pembayaran wajib diupload" 
      });
      return;
    }
    data.paymentProof = req.file.path;

    // Parse purchasedItems jika dikirim sebagai string
    if (typeof data.purchasedItems === "string") {
      try {
        data.purchasedItems = JSON.parse(data.purchasedItems);
      } catch (parseErr) {
        console.error("Parse error:", parseErr);
        res.status(400).json({ 
          success: false, 
          message: "Format purchasedItems tidak valid" 
        });
        return;
      }
    }

    // Set status default ke pending
    data.status = "pending";

    console.log("Final data:", data);

    const newTransaction = new Transaction(data);
    await newTransaction.save();

    res.status(201).json({
      success: true,
      message: "Checkout berhasil",
      data: newTransaction,
    });
  } catch (err: any) {
    console.error("Error checkout:", err);
    console.error("Error details:", err.message);
    res.status(500).json({ 
      success: false, 
      message: "Gagal melakukan checkout",
      error: err.message 
    });
  }
};

// Ambil semua transaksi (admin only)
export const getAllTransactions = async (_req: Request, res: Response): Promise<void> => {
  try {
    const transactions = await Transaction.find()
      .populate("purchasedItems.productId")
      .sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (err) {
    console.error("Error ambil transaksi:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data transaksi" });
  }
};

// Ambil transaksi berdasarkan ID
export const getTransactionById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const transaction = await Transaction.findById(id)
      .populate("purchasedItems.productId");

    if (!transaction) {
      res.status(404).json({ success: false, message: "Transaksi tidak ditemukan" });
      return;
    }

    res.status(200).json(transaction);
  } catch (err) {
    console.error("Error ambil transaksi:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data transaksi" });
  }
};

// Update status transaksi (admin only)
export const updateTransactionStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Cari transaksi yang akan diupdate
    const existingTrx = await Transaction.findById(id);
    if (!existingTrx) {
      res.status(404).json({ success: false, message: "Transaksi tidak ditemukan" });
      return;
    }

    // Jika status berubah menjadi "paid", kurangi stok produk
    if (status === "paid" && existingTrx.status !== "paid") {
      for (const item of existingTrx.purchasedItems) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { stock: -item.qty },
        });
      }
    }

    // Update status
    const updated = await Transaction.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Status transaksi berhasil diupdate",
      data: updated,
    });
  } catch (err) {
    console.error("Error update transaksi:", err);
    res.status(500).json({ success: false, message: "Gagal mengupdate transaksi" });
  }
};
