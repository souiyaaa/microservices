const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Blog = sequelize.define(
  'Blog',
  {
    title: DataTypes.STRING,
    excerpt: DataTypes.TEXT,
    content: DataTypes.TEXT,
    author: DataTypes.STRING,
    category_id: DataTypes.INTEGER
  },
  {
    tableName: 'blogs',
    timestamps: false
  }
);

module.exports = Blog;
