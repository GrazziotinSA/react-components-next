import type { FormatDateBrRequest } from "../../format-date-br/utils/interface";

/**
 * Entrada aceita por {@link formatDateTimeBr}
 * (mesmo contrato de {@link FormatDateBrRequest}).
 */
export type FormatDateTimeBrRequest = FormatDateBrRequest;

export interface FormatDateTimeBrExampleProps {
  readonly label: string;
  readonly result: string;
}
