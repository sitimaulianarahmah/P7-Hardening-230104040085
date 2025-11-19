module.exports = (req, res, next) => {
  const { name, price } = req.body;
  if (!name) return res.status(400).json({ success: false, message: "Product name required" });
  if (!price) return res.status(400).json({ success: false, message: "Product price required" });
  next();
};
