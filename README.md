# SecretOfBeauty - Frontend 💄✨

**Full-stack E-commerce Beauty Store - React Frontend (Part 2 of 2)**

A modern, responsive beauty e-commerce platform built with React.

---

## 🔗 Project Links

- **Frontend Repository** (You are here): [SecretOfBeauty-Frontend](https://github.com/rabeeaib/SecretOfBeauty-Frontend)
- **Backend Repository**: [SecretOfBeauty-Backend](https://github.com/rabeeaib/SecretOfBeauty-Backend)

> This project is split into two separate repositories as part of the full-stack architecture.

---

## 📋 About The Project

SecretOfBeauty is a complete e-commerce platform for beauty products featuring:

- 🛍️ Product browsing by category (Makeup, Skin Care, Body Care)
- 🔍 Smart search functionality
- ❤️ Favorites/Wishlist system
- 🛒 Shopping cart with real-time updates
- 📦 Order management with pending/completed status
- 👤 User authentication and account management
- 📍 Shipping address tracking
- 💳 Complete checkout process

---

## 🛠️ Built With

- **React** - Frontend framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running (see Backend repository)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rabeeaib/SecretOfBeauty-Frontend.git
```

2. Navigate to project directory:
```bash
cd SecretOfBeauty-Frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm start
```

5. Open your browser and visit:
```
http://localhost:3009
```

---

## 📁 Project Structure
```
frontend/
├── public/
│   ├── images/
│   │   ├── logo.png
│   │   └── products/
│   └── index.html
├── src/
│   ├── assets/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.js
│   └── index.js
└── package.json
```

---

## 🌟 Features

### User Features
- ✅ Browse 30+ beauty products
- ✅ Search products by name
- ✅ Filter by category
- ✅ Add to favorites
- ✅ Shopping cart management
- ✅ Create and manage orders
- ✅ Pending order system
- ✅ Complete payment flow
- ✅ Delete account option

### UI/UX
- ✅ Responsive design
- ✅ Modern, clean interface
- ✅ Real-time cart updates
- ✅ User-friendly navigation
- ✅ Professional product displays

---

## 🔗 API Integration

This frontend connects to the Spring Boot backend API:

- **Base URL**: `http://localhost:8080/api`
- **Endpoints**:
  - `/auth/login` - User login
  - `/auth/register` - User registration
  - `/products` - Get all products
  - `/cart` - Cart operations
  - `/favorites` - Favorites operations
  - `/orders` - Order management

---

## 👤 Author

**Rabeea Ibrahim**

- GitHub: [@rabeeaib](https://github.com/rabeeaib)

---

## 📝 License

This project was created as part of a Full-stack Web Development course.

---

## 🙏 Acknowledgments

- Product images from beauty brands
- Icons and design inspiration from modern e-commerce platforms

---

## 📧 Contact

For questions or feedback, please open an issue in this repository.

---

**Note**: Make sure the backend server is running before starting the frontend application.
Update README with project details
