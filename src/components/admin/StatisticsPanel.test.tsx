import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { StatisticsPanel } from "./StatisticsPanel";

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

function openPanel() {
  const client = new QueryClient({ defaultOptions: { queries: { retryDelay: 0, gcTime: 0 } } });
  return render(<QueryClientProvider client={client}><StatisticsPanel /></QueryClientProvider>);
}

it("opens an empty report and requests the selected period", async () => {
  rpc.mockResolvedValue({ data: { visitors: 0, visits: 0, pageViews: 0, blogViews: 0, startedAt: null, daily: null, posts: null }, error: null });
  const panel = openPanel();
  await waitFor(() => expect(panel.queryByText("Загрузка…")).not.toBeInTheDocument());
  expect(panel.queryByRole("alert")).not.toBeInTheDocument();
  fireEvent.click(panel.getByRole("button", { name: "7 дней" }));
  await waitFor(() => expect(rpc).toHaveBeenLastCalledWith("admin_visit_statistics", { _days: 7 }));
});

it("keeps the panel and retry control accessible for incompatible responses", async () => {
  rpc.mockResolvedValue({ data: { unexpected: true }, error: null });
  const panel = openPanel();
  await waitFor(() => expect(panel.getByRole("alert")).toBeInTheDocument());
  expect(panel.getByRole("heading", { name: "Статистика посещений" })).toBeInTheDocument();
  await waitFor(() => expect(panel.getByRole("button", { name: "Обновить статистику" })).toBeEnabled());
});