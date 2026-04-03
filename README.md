# FullStack Test App (NestJS + Nuxt + PostgreSQL)

**Нужно:** Node.js 18+, Docker (или свой PostgreSQL).

1. Поднять базу из корня проекта: `docker compose up -d`
2. В `backend/.env` указать:
   `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fullstack_test?schema=public"` (порт как в `docker-compose.yml`)
3. В папке `backend`: `npx prisma migrate dev`
4. В папке `backend`: `npx ts-node prisma/seed.ts`
5. В папке `backend`: `npm run start:dev` (API: http://localhost:3001)
6. В папке `frontend`: `npm run dev` (сайт: http://localhost:3000)

Вход: **user** / `user123` или **admin** / `admin123`.


Остановить контейнер с БД: `docker compose down` (из корня проекта).
