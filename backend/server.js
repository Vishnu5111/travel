const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const bookingRoutes = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8080',
  credentials: true
}));

// Parse JSON bodies (except for webhook route)
app.use((req, res, next) => {
  if (req.originalUrl === '/api/webhook') {
    next();
  } else {
    bodyParser.json()(req, res, next);
  }
});

app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Little Krishna Travels API is running',
    timestamp: new Date().toISOString()
  });
});

// Booking routes
app.use('/api', bookingRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error', 
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════╗
  ║                                                   ║
  ║   🚗 Little Krishna Travels API Server 🚗        ║
  ║                                                   ║
  ║   Status: Running ✅                              ║
  ║   Port: ${PORT}                                       ║
  ║   Environment: ${process.env.NODE_ENV || 'development'}                       ║
  ║                                                   ║
  ║   Endpoints:                                      ║
  ║   - GET  /api/health                              ║
  ║   - POST /api/temple-bookings                     ║
  ║   - POST /api/custom-bookings                     ║
  ║   - POST /api/local-bookings                      ║
  ║   - POST /api/contact                             ║
  ║   - POST /api/webhook (Stripe)                    ║
  ║                                                   ║
  ╚═══════════════════════════════════════════════════╝
  `);
});

module.exports = app;
