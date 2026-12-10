import type { Meta, StoryObj } from "@storybook/react-vite";
import { action } from "storybook/actions";
import { LuFilter, LuPlus, LuSearch } from "react-icons/lu";
import ButtonFloat from "./index";
import buttonFloatConstants from "./utils/constants";

const meta = {
  title: "UI/ButtonFloat",
  component: ButtonFloat,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: buttonFloatConstants } },
  },
  argTypes: {
    label: { control: "text" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    size: { control: "number" },
    floating: { control: "boolean" },
    tooltipPosition: {
      control: "select",
      options: ["left", "right", "top", "bottom"],
    },
    onClick: { action: "clicked" },
    icon: { control: false },
    gradient: { control: "object" },
    className: { control: "text" },
  },
  args: {
    label: "Filtros",
    icon: <LuFilter size={16} />,
    onClick: action("clicked"),
  },
} satisfies Meta<typeof ButtonFloat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const Carregando: Story = {
  args: { loading: true },
};

export const Desabilitado: Story = {
  args: { disabled: true },
};

export const GradienteAzul: Story = {
  args: {
    label: "Pesquisar",
    icon: <LuSearch size={16} />,
    gradient: { from: "#15AABF", to: "#3288BD", deg: 50 },
  },
};

export const FixoNaTela: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    floating: true,
    label: "Adicionar",
    icon: <LuPlus size={16} />,
  },
  render: (args) => (
    <div className="relative min-h-80 bg-gray-50 p-6 text-sm text-gray-600">
      Passe o mouse no botão no canto inferior direito.
      <ButtonFloat {...args} />
    </div>
  ),
};
