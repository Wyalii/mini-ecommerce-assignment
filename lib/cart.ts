export type CartItem = {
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
