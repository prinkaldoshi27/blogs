# Blogs

A simple blogging platform built with React that allows users to create, edit, delete, and view blog posts. The application uses **JSON Server** as a mock REST API and **Axios** for handling API requests.

## 🚀 Features

- View all blog posts
- Create new blog posts
- Edit existing posts
- Delete blog posts
- Individual blog pages
- Responsive user interface
- Client-side routing with React Router
- Mock backend using JSON Server

## 🛠️ Tech Stack

### Frontend

- React
- React Router DOM
- Axios
- CSS

### Backend

- JSON Server

## 📁 Project Structure

```text
blogs/
│
├── data/
│   └── db.json              # Mock database
│
├── public/
│
├── src/
│   ├── api/
│   │   └── posts.js         # Axios configuration
│   │
│   ├── About.js
│   ├── App.js
│   ├── Edit.js
│   ├── Feed.js
│   ├── Footer.js
│   ├── Header.js
│   ├── Home.js
│   ├── Missing.js
│   ├── Navbar.js
│   ├── NewPost.js
│   ├── Post.js
│   ├── PostPage.js
│   ├── index.js
│   └── index.css
│
├── package.json
└── README.md
```

## ⚙️ Prerequisites

Before running the project, ensure you have installed:

- Node.js (v18+ recommended)
- npm

Check versions:

```bash
node -v
npm -v
```

## 📥 Installation

Clone the repository:

```bash
git clone https://github.com/prinkaldoshi27/blogs.git
```

Navigate to the project directory:

```bash
cd blogs
```

Install dependencies:

```bash
npm install
```

Install JSON Server:

```bash
npm install --save-dev json-server
```

## 🔧 API Configuration

The application communicates with the backend through Axios.

```javascript
export default axios.create({
  baseURL: "http://localhost:3500"
});
```

Ensure the JSON Server runs on port **3500**.

## ▶️ Running the Backend

Open a terminal and start the JSON Server:

```bash
npx json-server --watch data/db.json --port 3500
```

You should see:

```text
JSON Server started on PORT : 3500
```

The API will be available at:

```text
http://localhost:3500
```

Depending on your database structure, blog posts may be accessible at:

```text
http://localhost:3500/posts
```

## ▶️ Running the Frontend

Open a second terminal and run:

```bash
npm start
```

The React application will start on:

```text
http://localhost:3000
```

## 🏃 Running the Complete Application

### Terminal 1

Start the backend:

```bash
npx json-server --watch data/db.json --port 3500
```

### Terminal 2

Start the frontend:

```bash
npm start
```

### Application URLs

Frontend:

```text
http://localhost:3000
```

Backend API:

```text
http://localhost:3500
```

## 📦 Build for Production

Create a production build:

```bash
npm run build
```

The optimized build files will be generated in the `build` folder.

## 🎯 Available Scripts

### Start React App

```bash
npm start
```

### Run Tests

```bash
npm test
```

### Build Application

```bash
npm run build
```

### Eject Configuration

```bash
npm run eject
```

<img width="1918" height="935" alt="image" src="https://github.com/user-attachments/assets/9e410b0f-7088-478f-8cb5-44617d85dfcb" />
<img width="1918" height="936" alt="image" src="https://github.com/user-attachments/assets/8141f528-0613-493f-8ea4-d65641c0f72a" />
