const express = require('express');

const blogRoutes = require('./routes/blog.routes');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    service: 'content-service',
    status: 'ok'
  });
});

app.use('/blogs', blogRoutes);

module.exports = app;