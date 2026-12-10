import type { Meta, StoryObj } from "@storybook/react-vite";
import { formatDateBr } from "../format-date-br";
import type { FormatDateBrExampleProps } from "./interface";
import formatDateBrConstants from "./constants";

const meta: Meta = {
  title: "Functions/format-date-br",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: formatDateBrConstants } },
  },
};

export default meta;
type Story = StoryObj;

function Example({ label, result }: FormatDateBrExampleProps) {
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
    <Example label={`formatDateBr("${iso}")`} result={formatDateBr(iso)} />
  ),
};

export const DateObject: Story = {
  render: () => (
    <Example
      label={"formatDateBr(new Date(2026, 8, 10))"}
      result={formatDateBr(new Date(2026, 8, 10))}
    />
  ),
};

export const Timestamp: Story = {
  render: () => (
    <Example
      label={"formatDateBr(Date.parse(...))"}
      result={formatDateBr(Date.parse(iso))}
    />
  ),
};

export const Invalido: Story = {
  render: () => (
    <Example
      label={'formatDateBr("data-invalida")'}
      result={formatDateBr("data-invalida")}
    />
  ),
};
