import { describe, expect, it } from "vitest";
import { parseVisitStatistics, statisticsLoadError, trackedPath } from "./visit-statistics";

describe("visitor statistics scope", () => {
  it("counts site and blog pages", () => {
    expect(trackedPath("/")).toBe("/");
    expect(trackedPath("/blog/")).toBe("/blog");
    expect(trackedPath("/blog/blog-005")).toBe("/blog/blog-005");
  });
  it("excludes administrative and non-content pages", () => {
    expect(trackedPath("/admin")).toBeNull();
    expect(trackedPath("/reset-password")).toBeNull();
    expect(trackedPath("/api/public/media/image.jpg")).toBeNull();
  });
});

describe("statistics response validation", () => {
  const totals = { visits: 2, pageViews: 4, blogViews: 1, startedAt: null };
  it("opens an empty report when SQL aggregates return null lists", () => {
    const report = parseVisitStatistics({ ...totals, daily: null, posts: null });
    expect(report.daily).toEqual([]);
    expect(report.posts).toEqual([]);
    expect(report.pageViews).toBe(4);
    expect(report.visitors).toBeNull();
  });
  it("preserves current report values", () => {
    const report = { ...totals, visitors: 1, daily: [{ day: "2026-12-23", views: 4, visits: 2, visitors: 1 }], posts: [{ slug: "post", title: "Статья", views: 1 }] };
    expect(parseVisitStatistics(report)).toEqual(report);
  });
  it("rejects invalid totals instead of crashing or inventing zeros", () => {
    expect(() => parseVisitStatistics({ daily: [], posts: [] })).toThrow("Формат отчёта");
    expect(() => parseVisitStatistics(null)).toThrow("Формат отчёта");
  });
  it("explains missing functions and denied access separately", () => {
    expect(statisticsLoadError("PGRST202")).toContain("отсутствует функция");
    expect(statisticsLoadError("42501")).toContain("Нет доступа");
  });
});