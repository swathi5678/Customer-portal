# SAP Customer Portal

Enterprise-ready customer portal scaffold with React frontend and Node.js middleware integrating SAP SOAP RFC services.

## Run backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Run frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend expects backend URL in `VITE_API_BASE_URL` and backend keeps SAP credentials/endpoints in `.env`.
