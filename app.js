const express = require('express');
const bodyParser = require('body-parser');
const weblinksRouter = require('./routes/weblinks');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/weblinks', weblinksRouter);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Weblinks API. Visit /weblinks to get started.' });
});

// Start server
app.listen(3000, () => {
  console.log('Weblinks API running on http://localhost:3000');
});
