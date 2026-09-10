import type { Meta, StoryObj } from "@storybook/react-vite";
import { formatDateTimeBr } from "../format-date-time-br";
import type { FormatDateTimeBrExampleProps } from "./interface";
import formatDateTimeBrConstants from "./constants";

const meta: Meta = {
  title: "Functions/format-date-time-br",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: formatDateTimeBrConstants } },
  },
};

export default meta;
type Story = StoryObj;

function Example({ label, result }: FormatDateTimeBrExampleProps) {
  return (
    <div className="flex flex-col gap-2">
      <code className="rounded bg-gray-100 px-2 py-1 text-sm">{label}</code>
      <p className="text-sm text-gray-700">
        Resultado:{" "}
        <strong className="font-mono text-gray-900">
          {JSON.stringify(result)}
        </strong>
      </p>
    </div>
  );
}

const iso = "2026-09-10T15:30:45.000";

export const IsoString: Story = {
  render: () => (
    <Example
      label={`formatDateTimeBr("${iso}")`}
      result={formatDateTimeBr(iso)}
    />
  ),
};

export const DateObject: Story = {
  render: () => (
    <Example
      label={"formatDateTimeBr(new Date(2026, 8, 10, 15, 30, 45))"}
      result={formatDateTimeBr(new Date(2026, 8, 10, 15, 30, 45))}
    />
  ),
};

export const Timestamp: Story = {
  render: () => (
    <Example
      label={"formatDateTimeBr(Date.parse(...))"}
      result={formatDateTimeBr(Date.parse(iso))}
    />
  ),
};

export const Invalido: Story = {
  render: () => (
    <Example
      label={'formatDateTimeBr("data-invalida")'}
      result={formatDateTimeBr("data-invalida")}
    />
  ),
};
