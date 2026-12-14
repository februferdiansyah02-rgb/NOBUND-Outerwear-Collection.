const messages = [];
let nextId = 1;

exports.sendMessage = (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !message) {
    return res.status(400).json({ message: "name dan message wajib diisi" });
  }
  const entry = {
    id: nextId++,
    name,
    email: email || null,
    message,
    createdAt: new Date().toISOString(),
  };
  messages.push(entry);
  res.status(201).json({ data: entry });
};

exports.listMessages = (req, res) => {
  res.json({ data: messages });
};
