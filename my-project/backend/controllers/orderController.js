const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

// POST /api/orders
// body: { productId, productName, color, quantity, total, customer: { name, email, phone, address } }
exports.createOrder = async (req, res) => {
  const { productId, productName, color, quantity, total, customer } = req.body || {};
  const { name, email, phone, address } = customer || {};

  if (!productId || !quantity || !name || !email || !phone || !address) {
    return res.status(400).json({
      message: "productId, quantity, name, email, phone, dan address wajib diisi",
    });
  }

  const payload = {
    product_id: Number(productId),
    product_name: productName || null,
    color: color || null,
    quantity: Number(quantity),
    total: Number(total || 0),
    customer_name: name,
    customer_email: email,
    customer_phone: phone,
    customer_address: address,
    status: "pending",
  };

  if (!supabase) {
    // fallback sementara kalau env Supabase belum diisi
    return res.status(201).json({ data: { id: Date.now(), ...payload }, note: "Supabase belum dikonfigurasi" });
  }

  const { data, error } = await supabase.from("orders").insert(payload).select().single();
  if (error) return res.status(500).json({ message: error.message });
  res.status(201).json({ data });
};

exports.listOrders = async (req, res) => {
  if (!supabase) return res.json({ data: [] });
  const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json({ data });
};

exports.getOrder = async (req, res) => {
  if (!supabase) return res.status(404).json({ message: "Supabase belum dikonfigurasi" });
  const { data, error } = await supabase.from("orders").select("*").eq("id", req.params.id).single();
  if (error) return res.status(404).json({ message: error.message });
  res.json({ data });
};
