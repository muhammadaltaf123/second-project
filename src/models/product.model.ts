import { Schema, model } from "mongoose";

const productSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  quantity: { type: Number },
  category: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export const Product = model("Product", productSchema);
