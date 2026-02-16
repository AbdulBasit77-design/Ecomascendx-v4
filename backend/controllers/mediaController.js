const Media = require('../models/Media');

// @desc    Upload media
// @route   POST /api/media
// @access  Private (Admin/Editor)
const uploadMedia = async (req, res) => {
    if (!req.file) {
        res.status(400);
        throw new Error('Please upload a file');
    }

    const { path, filename } = req.file;

    const media = await Media.create({
        fileName: filename,
        url: path,
        uploadedBy: req.user._id,
    });

    res.status(201).json(media);
};

// @desc    Get all media
// @route   GET /api/media
// @access  Private (Admin/Editor)
const getMedia = async (req, res) => {
    const media = await Media.find({}).sort({ createdAt: -1 });
    res.json(media);
};

// @desc    Delete media
// @route   DELETE /api/media/:id
// @access  Private (Admin/Editor)
const deleteMedia = async (req, res) => {
    const media = await Media.findById(req.params.id);

    if (media) {
        // Note: Real implementation should also delete from Cloudinary
        await media.deleteOne();
        res.json({ message: 'Media removed' });
    } else {
        res.status(404);
        throw new Error('Media not found');
    }
};

module.exports = {
    uploadMedia,
    getMedia,
    deleteMedia,
};
