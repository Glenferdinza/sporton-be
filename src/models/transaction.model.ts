import mongoose, { Schema, Document } from "mongoose";

// Interface untuk item yang dibeli
export interface IPurchasedItem {
  productId: mongoose.Types.ObjectId;
  qty: number;
}

// Interface untuk transaction
export interface ITransaction extends Document {
  purchasedItems: IPurchasedItem[];
  totalPayment: number;
  paymentProof: string;
  status: "pending" | "paid" | "rejected";
  customerName: string;
  customerContact: string;
  customerAddress: string;
  createdAt: Date;
  updatedAt: Date;
}

// Schema untuk item yang dibeli
const purchasedItemSchema = new Schema<IPurchasedItem>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    qty: {
      type: Number,
      required: true,
      min: [1, "Quantity minimal 1"],
    },
  },
  { _id: false }
);

// Schema untuk transaction
const transactionSchema = new Schema<ITransaction>(
  {
    purchasedItems: {
      type: [purchasedItemSchema],
      required: [true, "Item yang dibeli wajib diisi"],
    },
    totalPayment: {
      type: Number,
      required: [true, "Total pembayaran wajib diisi"],
    },
    paymentProof: {
      type: String,
      required: [true, "Bukti pembayaran wajib diisi"],
    },
    status: {
      type: String,
      enum: ["pending", "paid", "rejected"],
      default: "pending",
    },
    customerName: {
      type: String,
      required: [true, "Nama customer wajib diisi"],
    },
    customerContact: {
      type: String,
      required: [true, "Kontak customer wajib diisi"],
    },
    customerAddress: {
      type: String,
      required: [true, "Alamat customer wajib diisi"],
    },
  },
  {
    timestamps: true,
  }
);

const Transaction = mongoose.model<ITransaction>("Transaction", transactionSchema);

export default Transaction;
