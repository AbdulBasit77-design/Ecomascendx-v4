const express = require('express');
const router = express.Router();
const {
    getBlogs: getPosts,
    getBlogBySlug: getPostBySlug,
    createBlog: createPost,
    updateBlog: updatePost,
    deleteBlog: deletePost,
    getAdminBlogs: getAdminPosts,
    getPostById,
    getLatestBlogs,
} = require('../controllers/blogController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.get('/latest', getLatestBlogs);
router.get('/', getPosts);
router.get('/slug/:slug', getPostBySlug);
router.get('/:id', getPostById);

// Protected admin/editor routes
router.get('/admin/all', protect, authorize('admin', 'editor'), getAdminPosts);
router.post('/', protect, authorize('admin', 'editor'), createPost);
router.put('/:id', protect, authorize('admin', 'editor'), updatePost);
router.delete('/:id', protect, authorize('admin', 'editor'), deletePost);

module.exports = router;
