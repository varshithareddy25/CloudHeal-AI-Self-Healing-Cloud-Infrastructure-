# Self-Healing Cloud

Self-Healing Cloud is a local full-stack monitoring dashboard for cloud-style infrastructure health. The backend collects real system metrics from the host machine, and the frontend displays live CPU, memory, disk, network, process, alert, and AI insight views under the CloudHeal AI interface.

## Features

- Live CPU, memory, disk, network, uptime, OS, and process metrics
- Service/process health classification based on CPU usage
- AI-style anomaly analysis for infrastructure health
- Dashboard, services, monitoring, alerts, insights, and analytics views
- Searchable services list
- Browser notifications and toast alerts
- Basic signup/login API using JSON file storage, bcrypt, and JWT

## Tech Stack

### Backend

- Node.js
- Express
- systeminformation
- bcryptjs
- jsonwebtoken
- cors

### Frontend

- React
- Vite
- Tailwind CSS
- Axios
- Recharts
- Framer Motion
- Lucide React
- React Hot Toast

## Project Structure

```text
self-healing-cloud/
├── backend/
│   ├── routes/
│   │   └── auth.js
│   ├── utils/
│   │   └── anomalyDetector.js
│   ├── package.json
│   ├── server.js
│   └── users.json
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── index.css
    │   ├── main.jsx
    │   └── pages/
    │       └── Login.jsx
    ├── package.json
    └── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Install Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Run Locally

Start the backend API:

```bash
cd backend
npm start
```

The backend runs at:

```text
http://localhost:5000
```

Start the frontend in a second terminal:

```bash
cd frontend
npm run dev
```

Vite will print the local frontend URL, usually:

```text
http://localhost:5173
```

## Available Scripts

### Backend

```bash
npm start
```

Starts the Express server.

### Frontend

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Builds the frontend for production.

```bash
npm run lint
```

Runs ESLint on the frontend code.

```bash
npm run preview
```

Previews the production build locally.

## API Endpoints

### Status

```http
GET /api/status
```

Returns backend connectivity status.

### Metrics

```http
GET /api/metrics
```

Returns live host metrics, including CPU usage, RAM usage, disk usage, network traffic, OS information, uptime, process counts, and AI analysis.

### Services

```http
GET /api/services
```

Returns running processes sorted by CPU usage with health status labels.

### Signup

```http
POST /api/auth/signup
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Login

```http
POST /api/auth/login
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Returns a JWT token when authentication succeeds.

## Notes

- The backend reads metrics from the machine where it is running.
- The frontend currently calls the backend at `http://localhost:5000`.
- User data is stored in `backend/users.json`, which is suitable for local development only.
- The JWT secret is hardcoded for development and should be moved to an environment variable before production use.

## License

This project uses the ISC license as configured in the backend package metadata.
