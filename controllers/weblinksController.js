const store = require('../data/weblinks');

// GET /weblinks - Get all weblinks
const getAllWeblinks = (req, res) => {
  res.json(store.weblinks);
};

// GET /weblinks/filter/rating?min=4 - Get weblinks by minimum rating
const getWeblinksByRating = (req, res) => {
  const min = parseInt(req.query.min) || 1;
  const filtered = store.weblinks.filter(w => w.rating >= min);
  res.json(filtered);
};

// GET /weblinks/filter/dotcom - Get .com weblinks only
const getDotComWeblinks = (req, res) => {
  const dotcom = store.weblinks.filter(w => w.url.includes('.com'));
  res.json(dotcom);
};

// GET /weblinks/:id - Get a specific weblink by ID
const getWeblinkById = (req, res) => {
  const link = store.weblinks.find(w => w.id === parseInt(req.params.id));
  if (!link) {
    return res.status(404).json({ message: 'Weblink not found' });
  }
  res.json(link);
};

// POST /weblinks - Create a new weblink
const createWeblink = (req, res) => {
  const { title, url, rating } = req.body;

  if (!title || !url || !rating) {
    return res.status(400).json({ message: 'title, url and rating are required' });
  }

  const newLink = {
    id: store.getNextId(),
    title,
    url,
    rating: parseInt(rating),
  };

  store.weblinks.push(newLink);
  res.status(201).json(newLink);
};

// PUT /weblinks/:id - Update an existing weblink
const updateWeblink = (req, res) => {
  const index = store.weblinks.findIndex(w => w.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Weblink not found' });
  }

  store.weblinks[index] = { ...store.weblinks[index], ...req.body };
  res.json(store.weblinks[index]);
};

// DELETE /weblinks/:id - Delete an existing weblink
const deleteWeblink = (req, res) => {
  const index = store.weblinks.findIndex(w => w.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Weblink not found' });
  }

  const deleted = store.weblinks.splice(index, 1);
  res.json({ message: 'Deleted successfully', deleted: deleted[0] });
};

module.exports = {
  getAllWeblinks,
  getWeblinksByRating,
  getDotComWeblinks,
  getWeblinkById,
  createWeblink,
  updateWeblink,
  deleteWeblink,
};
