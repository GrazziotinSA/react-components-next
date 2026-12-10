import type { ReactNode } from "react";
import type { FloatingPosition } from "@mantine/core";

/** Gradiente do botão no formato aceito pelo Mantine `Button`. */
export interface ButtonFloatGradient {
  from: string;
  to: string;
  deg?: number;
}

/**
 * Propriedades do componente {@link ButtonFloat}.
 * Botão circular com ícone, tooltip e variante gradient.
 */
export interface ButtonFloatProps {
  /** Texto do tooltip e `aria-label` do botão. */
  readonly label: string;

  /** Ícone exibido no centro do botão. */
  readonly icon: ReactNode;

  /**
   * Exibe o indicador de carregamento do Mantine.
   * @default false
   */
  readonly loading?: boolean;

  /** Callback de clique. */
  readonly onClick?: () => void;

  /**
   * Gradiente do botão.
   * @default { from: "cyan", to: "#00B2A6", deg: 90 }
   */
  readonly gradient?: ButtonFloatGradient;

  /** Desabilita o botão. */
  readonly disabled?: boolean;

  /** Classes CSS extras no botão. */
  readonly className?: string;

  /**
   * Largura e altura do botão (px).
   * @default 40
   */
  readonly size?: number;

  /**
   * Posição do tooltip.
   * @default "left"
   */
  readonly tooltipPosition?: FloatingPosition;

  /**
   * Fixa o botão no canto inferior direito da viewport
   * (`right-6`, `bottom-6`, `z-50`).
   * @default false
   */
  readonly floating?: boolean;
}
