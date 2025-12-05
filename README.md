# BookLend - Book Management Application

A full-stack application for managing book lending with user authentication.

---

## 🚀 How to Run This Project

### Prerequisites

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **MySQL Server** running ([Download](https://www.mysql.com/downloads/))

---

### STEP 1: Create Database

Open MySQL and run this SQL code:

```sql
CREATE DATABASE IF NOT EXISTS booklend;
USE booklend;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  borrower_name VARCHAR(255) NOT NULL,
  borrow_date DATE NOT NULL,
  return_date DATE,
  status ENUM('borrowed', 'returned') DEFAULT 'borrowed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_user_id ON books(user_id);
CREATE INDEX idx_status ON books(status);
```

---

### STEP 2: Run Backend

```bash
# Navigate to backend folder
cd BookLend-backend

# Install dependencies
npm install

# Start the server
npm start
```

**Backend runs on:** http://localhost:5000

---

### STEP 3: Run Frontend (New Terminal)

```bash
# Open a NEW terminal
# Navigate to frontend folder
cd BookLend-frontend

# Install dependencies
npm install

# Start the app
npm start
```

**Frontend runs on:** http://localhost:3000

---

## ✨ Features

- ✅ User Authentication (Sign Up & Login)
- ✅ Book Management (Add, Edit, Delete)
- ✅ Search and Filter Books
- ✅ Track Lending Status
- ✅ Responsive Design
- ✅ Secure Password Storage

---

## 📝 Usage

1. **Sign Up** - Create a new account
2. **Login** - Log in with your credentials
3. **Add Books** - Click "+" button to add a book
4. **Search/Filter** - Use the search bar to find books
5. **Edit** - Click "Edit" to modify book details
6. **Delete** - Click "Delete" to remove a book
7. **Logout** - Click "Logout" to exit

---

**Happy Lending! 📚**
