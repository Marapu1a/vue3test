# Vue 3 + TS + Pinia + Router + NestJS

## Запуск

### Backend

cd backend
npm i
npm run start:dev # http://localhost:4000

### Frontend

cd ../frontend
echo VITE_API_URL=http://localhost:4000 > .env
npm i
npm run dev # http://localhost:5173
