const { Blog, Category } = require('../models');

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.findAll({
      include: [
        {
          model: Category
        }
      ]
    });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findByPk(
      req.params.id,
      {
        include: [
          {
            model: Category
          }
        ]
      }
    );

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found'
      });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};