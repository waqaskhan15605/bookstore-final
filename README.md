# Online Bookstore Management API

A RESTful API built with Node.js, Express, and MongoDB for managing books in an online bookstore. Supports full CRUD operations, search by author and genre, and pagination.

## Tech Stack

- Node.js
- Express
- MongoDB (Atlas)
- Mongoose
- dotenv
- nodemon (development only)

## Project Structure

```
bookstore-api/
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
├── models/
│   └── Book.js
├── routes/
│   └── books.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Setup Instructions

1. Clone the repository or extract the zip folder.
2. Run `npm install` to install dependencies.
3. Create a `.env` file in the root folder (use `.env.example` as a guide) and add your MongoDB connection string and port:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_here
   ```
4. Run `npm run dev` for development (with nodemon) or `npm start` for production.
5. Server runs at `http://localhost:5000`.

## Book Schema

| Field         | Type    | Required | Default |
|---------------|---------|----------|---------|
| title         | String  | Yes      | -       |
| author        | String  | Yes      | -       |
| genre         | String  | No       | -       |
| price         | Number  | Yes      | -       |
| publishedDate | Date    | No       | -       |
| inStock       | Boolean | No       | true    |

## API Endpoints

### Get all books
```
GET /api/books
```
Optional query parameters:
- `author` - filter by author name (case-insensitive partial match)
- `genre` - filter by genre (case-insensitive partial match)
- `page` - page number for pagination (default: 1)
- `limit` - number of results per page (default: 5)

Example:
```
GET /api/books?author=tolkien&genre=fantasy&page=1&limit=5
```

### Get a single book
```
GET /api/books/:id
```

### Add a new book
```
POST /api/books
Content-Type: application/json

{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "price": 1200,
  "publishedDate": "1937-09-21",
  "inStock": true
}
```

### Update a book
```
PUT /api/books/:id
Content-Type: application/json

{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "price": 1500,
  "inStock": false
}
```

### Delete a book
```
DELETE /api/books/:id
```

## Status Codes

| Code | Meaning                          |
|------|-----------------------------------|
| 200  | Success                           |
| 201  | Created                           |
| 400  | Bad request (missing/invalid data)|
| 404  | Not found                         |
| 500  | Server error                      |

## Middleware

- **logger.js** logs every incoming request with method, URL, and timestamp.
- **errorHandler.js** global error handler that returns clear JSON error messages for invalid routes, invalid IDs, validation errors, and other server errors.

## Testing

All routes were tested using Postman. Sample requests for each endpoint are listed above and can be imported manually into Postman by creating a new collection with these requests.
