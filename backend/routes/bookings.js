const express = require('express');
const router = express.Router();
const db = require('../db');
const nodemailer = require('nodemailer');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Helper function to send confirmation email
const sendConfirmationEmail = async (bookingData, tripType) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to business email
      subject: `New ${tripType} Booking - Little Krishna Travels`,
      html: `
        <h2>New Booking Received</h2>
        <p><strong>Trip Type:</strong> ${tripType}</p>
        <p><strong>Customer Name:</strong> ${bookingData.name}</p>
        <p><strong>Phone:</strong> ${bookingData.phone}</p>
        <p><strong>Details:</strong> ${JSON.stringify(bookingData, null, 2)}</p>
        <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
      `
    };
    
    await transporter.sendMail(mailOptions);
    console.log('✅ Confirmation email sent');
  } catch (error) {
    console.error('❌ Email sending error:', error);
  }
};

// POST /api/temple-bookings - Create Stripe checkout session
router.post('/temple-bookings', async (req, res) => {
  try {
    const { name, phone, package: packageType } = req.body;

    // Validate input
    if (!name || !phone || !packageType) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const price = packageType === 'full' ? 3549 : 1799;

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: `Temple Trip - ${packageType === 'full' ? 'Full Day (12 hours)' : 'Half Day (6 hours)'}`,
              description: 'Little Krishna Travels - Divine Journey Package'
            },
            unit_amount: price * 100 // Convert to paise
          },
          quantity: 1
        }
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}?payment=success`,
      cancel_url: `${process.env.FRONTEND_URL}/book?payment=cancelled`,
      metadata: {
        name,
        phone,
        package: packageType,
        price: price.toString()
      }
    });

    // Store in database with pending status
    const [result] = await db.query(
      'INSERT INTO temple_trips (name, phone, package, price, payment_status, stripe_payment_id) VALUES (?, ?, ?, ?, ?, ?)',
      [name, phone, packageType, price, 'pending', session.id]
    );

    // Send confirmation email
    await sendConfirmationEmail({ name, phone, package: packageType, price }, 'Temple Trip');

    res.json({ 
      success: true, 
      sessionId: session.id,
      url: session.url,
      bookingId: result.insertId 
    });
  } catch (error) {
    console.error('Temple booking error:', error);
    res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
});

// POST /api/custom-bookings - Create custom/tourism booking
router.post('/custom-bookings', async (req, res) => {
  try {
    const { name, phone, pickup, drop, estimatedKm } = req.body;

    // Validate input
    if (!name || !phone || !pickup || !drop || !estimatedKm) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Insert into database
    const [result] = await db.query(
      'INSERT INTO custom_trips (name, phone, pickup, drop_location, estimated_km) VALUES (?, ?, ?, ?, ?)',
      [name, phone, pickup, drop, estimatedKm]
    );

    // Send confirmation email
    await sendConfirmationEmail({ name, phone, pickup, drop, estimatedKm }, 'Custom & Tourism Trip');

    res.json({ 
      success: true, 
      bookingId: result.insertId,
      message: 'Booking received! We will contact you via WhatsApp for pricing confirmation.'
    });
  } catch (error) {
    console.error('Custom booking error:', error);
    res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
});

// POST /api/local-bookings - Create local trip booking
router.post('/local-bookings', async (req, res) => {
  try {
    const { name, phone, durationHours } = req.body;

    // Validate input
    if (!name || !phone || !durationHours) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const price = durationHours * 500; // ₹500 per hour

    // Insert into database
    const [result] = await db.query(
      'INSERT INTO local_trips (name, phone, duration_hours, price) VALUES (?, ?, ?, ?)',
      [name, phone, durationHours, price]
    );

    // Send confirmation email
    await sendConfirmationEmail({ name, phone, durationHours, price }, 'Local Trip');

    res.json({ 
      success: true, 
      bookingId: result.insertId,
      price,
      message: 'Booking received! We will contact you via WhatsApp for confirmation.'
    });
  } catch (error) {
    console.error('Local booking error:', error);
    res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
});

// POST /api/contact - Handle contact form submissions
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form Submission - Little Krishna Travels`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to send message', details: error.message });
  }
});

// Webhook endpoint for Stripe payment confirmation
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle successful payment
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    // Update payment status in database
    await db.query(
      'UPDATE temple_trips SET payment_status = ? WHERE stripe_payment_id = ?',
      ['completed', session.id]
    );
  }

  res.json({ received: true });
});

module.exports = router;
