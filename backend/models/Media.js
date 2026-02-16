const mongoose = require('mongoose');

const mediaSchema = mongoose.Schema(
    {
        fileName: {
            type: String,
            required: true,
        },
        url: {
            type: String,
            required: true,
        },
        uploadedBy: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Media', mediaSchema);
