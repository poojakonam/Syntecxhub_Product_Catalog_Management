# Product Catalog Management API

## Project Description
The Product Catalog Management API is a RESTful backend application developed using Node.js, Express.js, MongoDB, and Mongoose. It helps manage product information and provides features such as product creation, searching, filtering, pagination, and aggregation.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- Postman

## Features
- User Registration and Login
- Password Hashing
- JWT Authentication
- Add New Products
- View All Products
- Get Product by ID
- Update Product Details
- Delete Products
- Search Products by Name
- Filter Products by Category
- Pagination
- Price Range Filtering
- MongoDB Aggregation
- Category-wise Product Summary
- Price Statistics
- Input Validation
- Protected API Endpoints

## Project Structure

```text
Syntecxhub_Product_Catalog_Management/
│
├── config/
│   └── db.js
├── models/
│   ├── User.js
│   └── Product.js
├── controllers/
│   ├── authController.js
│   └── productController.js
├── middleware/
│   └── authMiddleware.js
├── routes/
│   ├── authRoutes.js
│   └── productRoutes.js
├── server.js
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/poojakonam/Syntecxhub_Product_Catalog_Management.git
```

2. Open the project folder:

```bash
cd Syntecxhub_Product_Catalog_Management
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| POST | /api/products | Add Product |
| GET | /api/products | Get All Products |
| GET | /api/products/:id | Get Product by ID |
| PUT | /api/products/:id | Update Product |
| DELETE | /api/products/:id | Delete Product |
| GET | /api/products/summary/categories | Category Summary |
| GET | /api/products/summary/prices | Price Statistics |

## Search and Filtering Examples

Search by product name:

```text
/api/products?search=Laptop
```

Filter by category:

```text
/api/products?category=Electronics
```

Pagination:

```text
/api/products?page=1&limit=5
```

Filter by price:

```text
/api/products?minPrice=1000&maxPrice=60000
```

## API Testing
The API endpoints were tested using Postman.

## Internship
**Project 2 – Product Catalog Management**

Developed as part of the Syntecxhub Internship Program.
