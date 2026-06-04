const Blog = require('./blog.model');
const Category = require('./category.model');

Category.hasMany(Blog, {
  foreignKey: 'category_id'
});

Blog.belongsTo(Category, {
  foreignKey: 'category_id'
});

module.exports = {
  Blog,
  Category
};