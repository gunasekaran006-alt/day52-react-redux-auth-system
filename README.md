# React + Redux Toolkit Authentication System

A functional authentication flow built with React 19, Redux Toolkit, and React Router. This project demonstrates how to manage user state globally and protect specific routes from unauthorized access.

## 🚀 Features

- **User Registration**: Store user data in a global Redux state (mock database).
- **User Login**: Validate credentials against the stored state.
- **Protected Routes**: Redirect unauthenticated users away from the Home page.
- **Logout Functionality**: Clear the current user session.
- **State Management**: Handled efficiently using Redux Toolkit slices.

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **State Management**: Redux Toolkit & React Redux
- **Routing**: React Router DOM
- **Icons/Styling**: CSS (Standard)

## 📁 Project Structure

- `src/redux/authSlice.js`: Contains the logic for login, logout, and registration.
- `src/redux/store.js`: Global store configuration.
- `src/pages/`: Contains Home, Login, and Register components.
- `src/App.jsx`: Handles route protection logic.

## ⚙️ How to Run

1. **Clone the repository:**
   ```bash
   git clone [your-repository-link]
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📝 Usage

1. Go to the **Register** page and create an account.
2. You will be redirected to the **Login** page.
3. Enter your credentials to access the **Home** page.
4. If you try to visit `/home` without logging in, the app will automatically redirect you to the Login page.
