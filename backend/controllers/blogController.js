const Blog = require('../models/Blog');
const { slugify } = require('../utils/slugify');

// @desc    Get all published blogs
// @route   GET /api/blogs
// @access  Public
const getBlogs = async (req, res) => {
    const blogs = await Blog.find({ status: 'published' }).sort({ createdAt: -1 }).populate('author', 'name');
    res.json(blogs);
};

// @desc    Get single blog by slug
// @route   GET /api/blogs/:slug
// @access  Public
const getBlogBySlug = async (req, res) => {
    const blog = await Blog.findOneAndUpdate(
        { slug: req.params.slug, status: 'published' },
        { $inc: { views: 1 } },
        { new: true }
    ).populate('author', 'name');

    if (blog) {
        res.json(blog);
    } else {
        res.status(404);
        throw new Error('Blog not found');
    }
};

// @desc    Create a blog
// @route   POST /api/admin/blogs
// @access  Private (Admin/Editor)
const createBlog = async (req, res) => {
    const {
        title, slug: manualSlug, content, excerpt, featuredImage, status,
        category, metaTitle, metaDescription, focusKeyword,
        canonicalUrl, publishedAt
    } = req.body;

    if (!title || !content) {
        res.status(400);
        throw new Error('Please add title and content');
    }

    const slug = manualSlug || slugify(title);

    // Check if slug exists
    const slugExists = await Blog.findOne({ slug });
    if (slugExists) {
        return res.status(400).json({ message: 'A blog with this slug already exists' });
    }

    const blog = new Blog({
        title,
        content,
        excerpt,
        featuredImage,
        status,
        slug,
        category,
        metaTitle,
        metaDescription,
        focusKeyword,
        canonicalUrl,
        publishedAt: publishedAt || Date.now(),
        author: req.user._id,
    });

    const createdBlog = await blog.save();
    res.status(201).json(createdBlog);
};

// @desc    Update a blog
// @route   PUT /api/admin/blogs/:id
// @access  Private (Admin/Editor)
const updateBlog = async (req, res) => {
    const {
        title, slug: manualSlug, content, excerpt, featuredImage, status,
        category, metaTitle, metaDescription, focusKeyword,
        canonicalUrl, publishedAt
    } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (blog) {
        blog.title = title || blog.title;
        blog.content = content || blog.content;
        blog.excerpt = excerpt || blog.excerpt;
        blog.featuredImage = featuredImage || blog.featuredImage;
        blog.status = status || blog.status;
        blog.category = category || blog.category;
        blog.metaTitle = metaTitle || blog.metaTitle;
        blog.metaDescription = metaDescription || blog.metaDescription;
        blog.focusKeyword = focusKeyword || blog.focusKeyword;
        blog.canonicalUrl = canonicalUrl || blog.canonicalUrl;
        blog.publishedAt = publishedAt || blog.publishedAt;

        if (manualSlug) {
            blog.slug = manualSlug;
        } else if (title) {
            blog.slug = slugify(title);
        }

        const updatedBlog = await blog.save();
        res.json(updatedBlog);
    } else {
        res.status(404);
        throw new Error('Blog not found');
    }
};

// @desc    Delete a blog
// @route   DELETE /api/admin/blogs/:id
// @access  Private (Admin/Editor)
const deleteBlog = async (req, res) => {
    const blog = await Blog.findById(req.params.id);

    if (blog) {
        await blog.deleteOne();
        res.json({ message: 'Blog removed' });
    } else {
        res.status(404);
        throw new Error('Blog not found');
    }
};

// @desc    Get all blogs (including drafts) with pagination and sorting
// @route   GET /api/admin/blogs/all
// @access  Private (Admin/Editor)
const getAdminBlogs = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const sort = req.query.sort || '-createdAt';

    // Handle sort mapping
    let sortOptions = {};
    if (sort === 'alphabetical') {
        sortOptions = { title: 1 };
    } else if (sort === 'oldest') {
        sortOptions = { createdAt: 1 };
    } else {
        sortOptions = { createdAt: -1 }; // newest or default
    }

    const totalBlogs = await Blog.countDocuments({});
    const blogs = await Blog.find({})
        .populate('author', 'name')
        .sort(sortOptions)
        .skip(skip)
        .limit(limit);

    res.json({
        blogs,
        totalPages: Math.ceil(totalBlogs / limit),
        currentPage: page,
        totalBlogs,
    });
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
// @access  Public/Admin
const getPostById = async (req, res) => {
    try {
        const post = await Blog.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        ).populate('author', 'name');
        if (post) {
            res.json(post);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        // Fallback for slug if ID fetch fails (optional but prompt says :id)
        res.status(404).json({ message: 'Post not found' });
    }
};

const getLatestBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ status: 'published' })
            .sort({ createdAt: -1 })
            .limit(4)
            .populate('author', 'name');
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getBlogs,
    getBlogBySlug,
    createBlog,
    updateBlog,
    deleteBlog,
    getAdminBlogs,
    getPostById,
    getLatestBlogs,
};
