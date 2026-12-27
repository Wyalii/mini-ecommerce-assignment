import mongoose, { Schema } from "mongoose";
const OrderSchema = new Schema(
  {
    items: [
      {
        productId: Schema.Types.ObjectId,
        quantity: Number,
        price: Number,
      },
    ],
    subtotal: Number,
    total: Number,
    createdAt: Date,
  },
  { timestamps: true },
);
const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
export default Order;
