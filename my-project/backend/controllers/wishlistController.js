let wishlist = [];

exports.getWishlist = (req, res) => {
  res.json({ data: wishlist });
};

exports.addToWishlist = (req, res) => {
  const { productId, name, image, price } = req.body || {};
  if (!productId) return res.status(400).json({ message: "productId wajib diisi" });
  const exists = wishlist.find((i) => i.productId === Number(productId));
  if (exists) return res.status(200).json({ data: exists });
  const item = {
    id: Date.now(),
    productId: Number(productId),
    name: name || null,
    image: image || null,
    price: Number(price || 0),
  };
  wishlist.push(item);
  res.status(201).json({ data: item });
};

exports.removeFromWishlist = (req, res) => {
  const id = Number(req.params.id);
  const before = wishlist.length;
  wishlist = wishlist.filter((i) => i.id !== id);
  if (wishlist.length === before) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Removed" });
};
