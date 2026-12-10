/**
 * Entrada aceita por {@link formatDateBr} e {@link formatDateTimeBr}:
 * ISO string, timestamp, `Date` ou valor vazio.
 */
export type FormatDateBrRequest = string | number | Date | null | undefined;

export interface FormatDateBrExampleProps {
  readonly label: string;
  readonly result: string;
}
