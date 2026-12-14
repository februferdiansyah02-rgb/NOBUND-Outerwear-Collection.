// Cart sederhana in-memory (per server). Untuk produksi, ikat ke user/session.
let cart = [];

// GET /api/cart
exports.getCart = (req, res) => {
  res.json({ data: cart });
};

// POST /api/cart  body: { productId, name, price, color, quantity, image }
exports.addToCart = (req, res) => {
  const { productId, name, price, color, quantity, image } = req.body || {};
  if (!productId) return res.status(400).json({ message: "productId wajib diisi" });
  const qty = Number(quantity || 1);
  const existing = cart.find((i) => i.productId === Number(productId) && i.color === color);
  if (existing) {
    existing.quantity += qty;
    return res.status(200).json({ data: existing });
  }
  const item = {
    id: Date.now(),
    productId: Number(productId),
    name: name || null,
    price: Number(price || 0),
    color: color || null,
    quantity: qty,
    image: image || null,
  };
  cart.push(item);
  res.status(201).json({ data: item });
};

// DELETE /api/cart/:id
exports.removeFromCart = (req, res) => {
  const id = Number(req.params.id);
  const before = cart.length;
  cart = cart.filter((i) => i.id !== id);
  if (cart.length === before) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Removed" });
};
