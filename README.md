# Weblinks API

A RESTful API built with Node.js and Express for managing weblinks with full CRUD functionality.

## Project Structure

```
weblinks-api/
├── app.js                        # Entry point
├── apidoc.json                   # apiDoc config
├── package.json
├── routes/
│   └── weblinks.js               # Route definitions + apiDoc comments
├── controllers/
│   └── weblinksController.js     # Business logic
├── data/
│   └── weblinks.js               # In-memory data store
└── docs/                         # Auto-generated apiDoc (after npm run doc)
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Generate API documentation
npm run doc

# 3. Start the server
npm start
```

Server runs on: http://localhost:3000

## API Endpoints

| Method | Route                       | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /weblinks                   | Get all weblinks         |
| GET    | /weblinks/filter/rating?min=4 | Get weblinks by rating |
| GET    | /weblinks/filter/dotcom     | Get .com weblinks        |
| GET    | /weblinks/:id               | Get specific weblink     |
| POST   | /weblinks                   | Create a new weblink     |
| PUT    | /weblinks/:id               | Update a weblink         |
| DELETE | /weblinks/:id               | Delete a weblink         |

## Postman Examples

### Create (POST)
- URL: `http://localhost:3000/weblinks`
- Body (JSON):
```json
{ "title": "Stack Overflow", "url": "https://stackoverflow.com", "rating": 5 }
```

### Update (PUT)
- URL: `http://localhost:3000/weblinks/1`
- Body (JSON):
```json
{ "title": "Google Updated", "rating": 4 }
```

### Delete
- URL: `http://localhost:3000/weblinks/1`

### Filter by Rating
- URL: `http://localhost:3000/weblinks/filter/rating?min=4`

### Filter .com links
- URL: `http://localhost:3000/weblinks/filter/dotcom`
