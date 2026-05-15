# Mini Service Request Board

A modern, responsive full-stack application for managing service requests (plumbing, electrical, painting, joinery).

## 🚀 Live Links

- **Frontend (Vercel)**: [https://your-vercel-app-url.vercel.app](https://your-vercel-app-url.vercel.app) *(Replace with actual link)*
- **Backend (Render)**: [https://your-render-app-url.onrender.com](https://your-render-app-url.onrender.com) *(Replace with actual link)*

## 🔑 Test Credentials (Admin Login)
- **Email**: `admin@example.com`
- **Password**: `password123`

## 🏗️ Architecture & Design Choices

- **Frontend (Next.js App Router & Tailwind CSS)**: Built for maximum performance and SEO. Tailwind CSS was utilized to quickly build a scalable, rich aesthetic featuring subtle glassmorphism (`backdrop-blur-lg`), custom micro-animations (`hover:-translate-y-1`), and an organized component architecture. It strictly talks to the backend via a pre-configured Axios instance. Loading skeletons and toast notifications (`react-hot-toast`) ensure an optimal UX, especially dealing with cold-starts on the free tier of Render.
- **Backend (Node.js & Express)**: Lightweight RESTful API.
- **Database (MongoDB & Mongoose)**: NoSQL flexibility. We implemented a MongoDB text index for robust `search` querying across job titles and descriptions.
- **Validation (Zod)**: Zod is used for bullet-proof schema validation, catching bad requests (like invalid emails) immediately and responding with clean JSON error messages (`{ "error": "Invalid email format" }`).
- **Auth (Stateless JWT)**: Following the principle of "do not over-engineer", we skipped complex registration flows in favor of a single pre-seeded Admin account. Authentication relies on simple, stateless JSON Web Tokens protected by Express middleware.

## 💻 Local Setup Instructions

### 1. Backend Setup

Open a terminal in the `/backend` directory:
```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example` and add your MongoDB URI:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/miniboard
JWT_SECRET=supersecretjwtkey
FRONTEND_URL=http://localhost:3000
```

Seed the database with the Admin user and sample jobs:
```bash
npm run seed
```

Start the backend development server:
```bash
npm run dev
```

### 2. Frontend Setup

Open a new terminal in the `/frontend` directory:
```bash
cd frontend
npm install
```

Create a `.env.local` file (or use the provided `.env.example`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🛠️ Deployment Notes

### Deploying the Backend (Render/Railway)
1. Push your code to GitHub.
2. Connect your repo to Render as a "Web Service".
3. **CRITICAL**: Add the `MONGO_URI` and `JWT_SECRET` variables in the Render dashboard's Environment Variables section before deployment.
4. Set the Build Command to `npm install` and the Start Command to `npm start`.

### Deploying the Frontend (Vercel)
1. Connect your repo to Vercel.
2. Ensure the Framework Preset is Next.js.
3. Set the Root Directory to `frontend`.
4. Add the `NEXT_PUBLIC_API_URL` environment variable pointing to your deployed backend URL.

### CORS Configuration
The backend is already configured to accept requests from `http://localhost:3000` and the Vercel URL you specify in the backend's `FRONTEND_URL` environment variable. Ensure this matches exactly.
