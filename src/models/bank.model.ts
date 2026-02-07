import mongoose, { Schema, Document } from "mongoose";

// Interface untuk type safety
export interface IBank extends Document {
  bankName: string;
  accountName: string;
  accountNumber: string;
}

// Schema definisi
const bankSchema = new Schema<IBank>({
  bankName: {
    type: String,
    required: [true, "Nama bank wajib diisi"],
  },
  accountName: {
    type: String,
    required: [true, "Nama pemilik rekening wajib diisi"],
  },
  accountNumber: {
    type: String,
    required: [true, "Nomor rekening wajib diisi"],
  },
});

const Bank = mongoose.model<IBank>("Bank", bankSchema);

export default Bank;
