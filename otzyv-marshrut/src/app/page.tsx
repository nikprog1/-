import styles from "./page.module.css";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Заметки</h1>
        <p className={styles.subtitle}>
          Данные загружаются из PostgreSQL через Prisma.
        </p>
        <ul className={styles.list}>
          {notes.map((note) => (
            <li key={note.id} className={styles.item}>
              <div className={styles.itemTitle}>{note.title}</div>
              <div className={styles.itemMeta}>
                {note.createdAt.toLocaleString("ru-RU")}
              </div>
            </li>
          ))}
        </ul>
        {notes.length === 0 && (
          <div className={styles.empty}>
            Нет данных. Запустите seed и обновите страницу.
          </div>
        )}
      </main>
    </div>
  );
}
