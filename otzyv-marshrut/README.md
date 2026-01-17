# Next.js + Prisma + Supabase (PostgreSQL)

Минимальный проект с App Router, Prisma и PostgreSQL (Supabase/Neon). Главная страница читает данные из БД и отображает список заметок.

## Команды (PowerShell)

### Создание проекта

```powershell
npx create-next-app@latest otzyv-marshrut --ts --app --eslint --src-dir --use-npm --no-tailwind --no-react-compiler --import-alias "@/*"
```

### Установка зависимостей

```powershell
cd otzyv-marshrut
npm install @prisma/client
npm install -D prisma tsx
```

### Настройка `.env`

Скопируйте `env.example` в `.env` и подставьте данные от Supabase или Neon:

```powershell
Copy-Item env.example .env
```

Пример содержимого `env.example`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:5432/DB?sslmode=require"
```

## Prisma

### Схема `prisma/schema.prisma`

Сущность `Note`:

```
model Note {
  id        String   @id @default(uuid()) @db.Uuid
  title     String
  createdAt DateTime @default(now())
}
```

### Миграция

```powershell
npm run db:migrate -- --name init
```

### Seed

```powershell
npm run db:seed
```

Файл seed: `prisma/seed.ts`.

## Пример запроса к БД на странице

Главная страница (`src/app/page.tsx`) делает запрос через Prisma:

```
const notes = await prisma.note.findMany({
  orderBy: { createdAt: "desc" },
});
```

## Запуск локально

```powershell
npm run dev
```

Откройте `http://localhost:3000`.

## Деплой на Vercel

1. Создайте проект на Vercel и подключите репозиторий.
2. В разделе Environment Variables добавьте:
   - `DATABASE_URL`
   - `DIRECT_URL`
3. Выполните деплой. Главная страница отобразит заметки из PostgreSQL.
