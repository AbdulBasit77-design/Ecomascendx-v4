const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
        },
        inquiry: {
            type: String,
        },
        message: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["Pending", "Reached Back", "Done"],
            default: "Pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Contact", ContactSchema);
