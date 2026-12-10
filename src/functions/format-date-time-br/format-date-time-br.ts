import { toValidDayjs } from "../format-date-br/format-date-br";
import type { FormatDateTimeBrRequest } from "./utils/interface";

/**
 * Formata data e hora no padrão brasileiro `DD/MM/YYYY HH:MM:SS` (via Day.js).
 * @param value - `Date`, ISO string, timestamp ou `null`/`undefined`
 * @returns Data/hora formatada ou string vazia se ausente/inválida
 * @example
 * formatDateTimeBr("2026-09-10T15:30:45") // "10/09/2026 15:30:45"
 * formatDateTimeBr(new Date(2026, 8, 10, 15, 30, 45)) // "10/09/2026 15:30:45"
 */
export function formatDateTimeBr(value?: FormatDateTimeBrRequest): string {
  const date = toValidDayjs(value);
  if (!date) return "";
  return date.format("DD/MM/YYYY HH:mm:ss");
}
