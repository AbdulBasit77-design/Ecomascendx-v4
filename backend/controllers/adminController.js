const Blog = require('../models/Blog');
const Media = require('../models/Media');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private (Admin/Editor)
const getStats = async (req, res) => {
    const blogCount = await Blog.countDocuments();
    const publishedCount = await Blog.countDocuments({ status: 'published' });
    const draftCount = await Blog.countDocuments({ status: 'draft' });
    const mediaCount = await Media.countDocuments();

    // Calculate total reach (sum of all blog views)
    const blogs = await Blog.find({});
    const totalReach = blogs.reduce((sum, blog) => sum + (blog.views || 0), 0);

    res.json({
        blogCount,
        publishedCount,
        draftCount,
        mediaCount,
        totalReach,
    });
};

const getTotalReach = async (req, res) => {
    const blogs = await Blog.find({});
    const totalReach = blogs.reduce((sum, blog) => sum + (blog.views || 0), 0);
    res.json({ totalReach });
};

module.exports = {
    getStats,
    getTotalReach,
};
