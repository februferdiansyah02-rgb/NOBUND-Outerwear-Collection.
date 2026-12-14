const { products } = require("../data");

exports.listProducts = (req, res) => {
  res.json({ data: products });
};

exports.getProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ data: product });
};

exports.searchProducts = (req, res) => {
  const q = String(req.query.q || "").toLowerCase().trim();
  const data = q
    ? products.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    : products;
  res.json({ data, query: q });
};
