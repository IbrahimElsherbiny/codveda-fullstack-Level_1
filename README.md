# Codveda Internship — Level 1 (Basic)

Full-stack mini project covering all three Level 1 tasks:
1. **Development Environment Setup**
2. **REST API with CRUD (Node.js + Express + MongoDB)**
3. **Frontend (HTML, CSS, vanilla JavaScript)**

---

## 📁 Project Structure

```
level1-project/
├── backend/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── products.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

---

## ✅ Task 1 — Environment Setup

Steps performed to prepare the development environment:

1. **Install Node.js and npm**
   - Download from https://nodejs.org (LTS version)
   - Verify installation:
     ```
     node -v
     npm -v
     ```

2. **Install Git and set up a repository**
   ```
   git init
   git add .
   git commit -m "Initial commit - Level 1 setup"
   ```
   Then create a repo on GitHub and push:
   ```
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
   ```

3. **Install a database — MongoDB**
   - Option A (local): Install MongoDB Community Server from https://www.mongodb.com/try/download/community
   - Option B (cloud, easier): Create a free cluster on MongoDB Atlas (https://www.mongodb.com/atlas) and copy the connection string.

4. **Basic terminal commands used**
   - `cd` (change directory), `ls`/`dir` (list files), `mkdir` (create folder), `npm install` (install dependencies), `npm start` (run server).

---

## ✅ Task 2 — REST API (Backend)

### Setup steps
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/codveda_level1
```
(If using MongoDB Atlas, paste the Atlas connection string instead.)

### Run the server
```bash
npm start
```
You should see:
```
Connected to MongoDB
Server running on http://localhost:5000
```

### API Endpoints (CRUD on "Products")

| Method | Endpoint              | Description           |
|--------|-----------------------|------------------------|
| POST   | /api/products          | Create a new product  |
| GET    | /api/products          | Get all products      |
| GET    | /api/products/:id      | Get a single product  |
| PUT    | /api/products/:id      | Update a product      |
| DELETE | /api/products/:id      | Delete a product      |

### Test with Postman / Thunder Client
Example request body (POST/PUT):
```json
{
  "name": "Wireless Mouse",
  "description": "Ergonomic wireless mouse",
  "price": 15.99,
  "quantity": 50
}
```

All errors return a proper HTTP status code (400 for bad input, 404 for not found, 500 for server errors) with a JSON `{ "error": "..." }` message.

---

## ✅ Task 3 — Frontend

The `frontend/` folder is a plain HTML/CSS/JS app — no build tools needed.

### How to run
Simply open `frontend/index.html` in your browser (or use the "Live Server" extension in VS Code for auto-reload).

Make sure the backend server (Task 2) is running first, since the frontend calls `http://localhost:5000/api/products`.

### Features
- Add a new product via a form
- View all products in a responsive grid
- Edit an existing product (pre-fills the form)
- Delete a product with a confirmation prompt
- Basic client-side validation and status messages

---

## 🎥 For Submission (per Codveda instructions)
- Push this project to a public GitHub repository.
- Record a short video demoing: adding, viewing, editing, and deleting a product.
- Post on LinkedIn tagging **@Codveda**, using hashtags `#CodvedaJourney` `#CodvedaExperience` `#FutureWithCodveda`, and include the GitHub link.
