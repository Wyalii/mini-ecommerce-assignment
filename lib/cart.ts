import { getTraceItems } from "next/dist/next-devtools/dev-overlay/components/request-insights/trace-viewer";

type CartItem = {
  price: number;
  quantity: number;
};

export function calculateSubtotal(items: CartItem[]) {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.quantity;
  }
  return subtotal;
}
