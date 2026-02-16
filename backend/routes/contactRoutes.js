const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const { protect, authorize } = require("../middleware/authMiddleware");

// @desc    Submit a contact message
// @route   POST /api/contact
// @access  Public
router.post("/", async (req, res) => {
    try {
        const { name, email, phone, inquiry, message } = req.body;
        const contact = await Contact.create({
            name,
            email,
            phone,
            inquiry,
            message,
        });
        res.status(201).json(contact);
    } catch (error) {
        res.status(400).json({ message: "Invalid contact data" });
    }
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin
router.get("/", protect, authorize('admin'), async (req, res) => {
    try {
        const contacts = await Contact.find({}).sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// @desc    Update contact status
// @route   PUT /api/contact/:id
// @access  Private/Admin
router.put("/:id", protect, authorize('admin'), async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (contact) {
            contact.status = req.body.status || contact.status;
            const updatedContact = await contact.save();
            res.json(updatedContact);
        } else {
            res.status(404).json({ message: "Contact not found" });
        }
    } catch (error) {
        res.status(400).json({ message: "Invalid status data" });
    }
});

module.exports = router;
