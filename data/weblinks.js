// In-memory data store for weblinks

let weblinks = [
  { id: 1, title: "Google",       url: "https://google.com",          rating: 5 },
  { id: 2, title: "OpenAI",       url: "https://openai.com",           rating: 4 },
  { id: 3, title: "GitHub",       url: "https://github.com",           rating: 5 },
  { id: 4, title: "BBC News",     url: "https://bbc.co.uk",            rating: 3 },
  { id: 5, title: "Stack Overflow", url: "https://stackoverflow.com",  rating: 4 },
];

let nextId = 6;

const getNextId = () => nextId++;

module.exports = { weblinks, getNextId };
