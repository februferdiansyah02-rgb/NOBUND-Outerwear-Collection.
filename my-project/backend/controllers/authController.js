// Stub auth (Account). Ganti dengan DB + hashing password (bcrypt) di produksi.
const users = [];

exports.register = (req, res) => {
  const { name, email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "email dan password wajib diisi" });
  if (users.find((u) => u.email === email)) return res.status(409).json({ message: "Email sudah terdaftar" });
  const user = { id: Date.now(), name: name || null, email };
  users.push({ ...user, password }); // NOTE: hash password di produksi
  res.status(201).json({ data: user });
};

exports.login = (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Email atau password salah" });
  const { password: _pw, ...safe } = user;
  res.json({ data: safe, token: "dummy-token" });
};

exports.me = (req, res) => {
  // Contoh: baca user dari token/session
  res.json({ data: null });
};
