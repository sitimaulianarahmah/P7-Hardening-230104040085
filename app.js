require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');

const app = express();

// ================= Security Middleware =================
app.use(helmet());

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || "*",
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.RATE_LIMIT || 100,
  message: {
    status: "fail",
    message: "Terlalu banyak request, coba lagi nanti."
  }
});
app.use(limiter);

// ================= Parser =================
app.use(express.json());

// ================= Logging =================
app.use(morgan('combined'));

// ================= Routes =================
const productRoutes = require('./src/routes/products.routes');
app.use('/api/products', productRoutes);

// ================= Health Check =================
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "ok",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// ================= Root =================
app.get('/', (req, res) => {
  res.json({ message: 'API Ready - Praktikum 7 Hardening' });
});

// ================= Error Handler =================
const errorHandler = require('./src/middlewares/errorHandler');
app.use(errorHandler);

// ================= Start Server =================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
