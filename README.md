# Bookstore REST API

A simple RESTful API for managing a bookstore built using Node.js, Express.js, and MongoDB. This project provides full CRUD (Create, Read, Update, Delete) functionality for managing books.

---

## 🚀 Features

- Add a new book
- Retrieve all books
- Retrieve a single book by ID
- Update book details
- Delete a book
- MongoDB integration using Mongoose
- Clean and modular backend structure (MVC pattern)

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/bookstore-rest-api.git
```

### 2. Navigate to project folder
```bash
cd bookstore-rest-api
```

### 3. Install dependencies
```bash
npm install
```

### 4. Create environment variables

Create a `.env` file in the root directory and add:

```env
PORT=3000
MONGOOSE_URI=your_mongodb_connection_string
```

### 5. Run the server

```bash
npm run start
```

or

```bash
node index.js
```

---

## 📡 API Endpoints

### ➤ Create a Book

**POST** `/books`

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 20,
  "isbn": "1234567890",
  "publishedDate": "2018-10-16"
}
```

---

### ➤ Get All Books

**GET** `/books`

---

### ➤ Get Book by ID

**GET** `/books/:id`

---

### ➤ Update a Book

**PUT** `/books/:id`

```json
{
  "price": 25
}
```

---

### ➤ Delete a Book

**DELETE** `/books/:id`

---

## 🧪 Testing the API

You can test all endpoints using Postman.

Base URL:
```
http://localhost:3000
```

Example:
```
http://localhost:3000/books
```

---

## 📌 Important Notes

- Ensure MongoDB is running locally or connected via MongoDB Atlas
- Make sure `.env` file is properly configured
- Use JSON format for POST and PUT requests
- All routes return JSON responses

---

## 👨‍💻 Author

Built using Node.js, Express, and MongoDB for backend practice and learning REST API development.
