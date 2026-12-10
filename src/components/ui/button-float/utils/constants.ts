import type { ButtonFloatGradient } from "./interface";

/**
 * Gradiente padrão do ButtonFloat.
 * Equivale ao gradient usado nas telas da Grazziotin.
 */
export const DEFAULT_BUTTON_FLOAT_GRADIENT: ButtonFloatGradient = {
  from: "cyan",
  to: "#00B2A6",
  deg: 90,
};

/** Tamanho padrão (largura e altura) em pixels. */
export const DEFAULT_BUTTON_FLOAT_SIZE = 40;

const buttonFloatConstants = `
Botão circular com ícone, tooltip e variante gradient do Mantine.

**Importação:**
\`\`\`tsx
import { ButtonFloat } from "@grazziotin/react-components-next/ui";
\`\`\`

**Uso básico:**
\`\`\`tsx
<ButtonFloat label="Filtros" icon={<LuFilter size={16} />} onClick={abrirFiltros} />
\`\`\`

**Fixo no canto da tela:**
\`\`\`tsx
<ButtonFloat
  floating
  label="Filtros"
  icon={<LuFilter size={16} />}
  onClick={abrirFiltros}
/>
\`\`\`
`;

export default buttonFloatConstants;
