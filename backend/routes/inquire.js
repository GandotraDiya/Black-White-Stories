const express = require('express');
const router = express.Router();
const { sendInquiryNotification } = require('../services/twilioService');

// POST /api/inquire  — gallery "Inquire for this event type" button
router.post('/', async (req, res) => {
    const { category } = req.body;
    if (!category) return res.status(400).json({ error: 'category is required' });

    // Fire-and-forget — don't block response if Twilio fails
    sendInquiryNotification({
        name: 'Website Visitor',
        phone: '—',
        email: '—',
        event_type: category,
        event_date: '—',
        message: `Someone clicked "Inquire for ${category}" on the gallery page.`,
    });

    res.json({ success: true });
});

module.exports = router;
