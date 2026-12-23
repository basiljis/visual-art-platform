import { z } from "zod";

export function trackedPath(pathname: string): string | null {
  const path = pathname.replace(/\/$/, "") || "/";
  return path === "/" || path === "/blog" || /^\/blog\/[^/]+$/.test(path) ? path : null;
}

export type VisitStatistics = {
  visitors: number | null;
  visits: number;
  pageViews: number;
  blogViews: number;
  startedAt: string | null;
  daily: { day: string; views: number; visits: number; visitors: number | null }[];
  posts: { slug: string; title: string; views: number }[];
};

const count = z.number().finite().nonnegative();
const statisticsSchema = z.object({
  visitors: count.nullish(),
  visits: count,
  pageViews: count,
  blogViews: count,
  startedAt: z.string().datetime({ offset: true }).nullish(),
  daily: z.array(z.object({
    day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    views: count,
    visits: count,
    visitors: count.nullish(),
  })).nullish(),
  posts: z.array(z.object({ slug: z.string(), title: z.string(), views: count })).nullish(),
});

// SQL aggregates may return null for an empty list, especially on older hosts.
// Validate before rendering instead of casting an unchecked RPC response.
export function parseVisitStatistics(value: unknown): VisitStatistics {
  const result = statisticsSchema.safeParse(value);
  if (!result.success) throw new Error("Формат отчёта не соответствует версии сайта. Необходимо обновить функцию статистики в базе сайта.");
  const data = result.data;
  return {
    ...data,
    visitors: data.visitors ?? null,
    startedAt: data.startedAt ?? null,
    daily: (data.daily ?? []).map(day => ({ ...day, visitors: day.visitors ?? null })),
    posts: data.posts ?? [],
  };
}

export function statisticsLoadError(code: string | undefined): string {
  if (code === "42501") return "Нет доступа к статистике. Войдите заново с учётной записью администратора.";
  if (code === "PGRST202" || code === "42883") return "В базе сайта отсутствует функция статистики. Необходимо обновить её структуру.";
  return "Не удалось загрузить статистику. Попробуйте обновить.";
}