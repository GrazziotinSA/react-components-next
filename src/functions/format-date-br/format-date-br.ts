import dayjs from "dayjs";
import type { FormatDateBrRequest } from "./utils/interface";

/**
 * Converte valor em instância dayjs válida, ou `null` se ausente/inválido.
 */
export function toValidDayjs(value?: FormatDateBrRequest) {
  if (value === undefined || value === null || value === "") return null;
  const parsed = dayjs(value);
  if (!parsed.isValid()) return null;
  return parsed;
}

/**
 * Formata data no padrão brasileiro `DD/MM/YYYY` (via Day.js).
 * @param value - `Date`, ISO string, timestamp ou `null`/`undefined`
 * @returns Data formatada ou string vazia se ausente/inválida
 * @example
 * formatDateBr("2026-09-10T15:30:45") // "10/09/2026"
 * formatDateBr(new Date(2026, 8, 10)) // "10/09/2026"
 */
export function formatDateBr(value?: FormatDateBrRequest): string {
  const date = toValidDayjs(value);
  if (!date) return "";
  return date.format("DD/MM/YYYY");
}
