const express = require('express');
const Stripe = require('stripe');
const Donation = require('../models/Donation');
const router = express.Router();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

router.post('/create-intent', async (req, res) => {
  try {
    const { amount_cents, receipt_email } = req.body;
    if (!amount_cents) return res.status(400).json({ error: 'amount_cents required' });
    const pi = await stripe.paymentIntents.create({
      amount: amount_cents,
      currency: 'usd',
      receipt_email,
      automatic_payment_methods: { enabled: true }
    });
    await Donation.create({ amount_cents, currency: 'usd', stripe_pi_id: pi.id, status: pi.status, receipt_email });
    res.json({ clientSecret: pi.client_secret });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Stripe error' });
  }
});

module.exports = router;
