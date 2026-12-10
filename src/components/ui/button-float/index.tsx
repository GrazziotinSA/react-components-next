"use client";

import { Button, Tooltip } from "@mantine/core";
import { cn } from "@/functions";
import type { ButtonFloatProps } from "./utils/interface";
import {
  DEFAULT_BUTTON_FLOAT_GRADIENT,
  DEFAULT_BUTTON_FLOAT_SIZE,
} from "./utils/constants";

/**
 * Botão circular com ícone, tooltip e variante gradient.
 *
 * Usado como ação compacta (por exemplo, abrir filtros). O `label` vira
 * tooltip e `aria-label`. Com `floating`, o botão fica fixo no canto
 * inferior direito da viewport.
 *
 * @param props - Propriedades do componente. Detalhes em {@link ButtonFloatProps}.
 *
 * @example
 * ```tsx
 * <ButtonFloat label="Filtros" icon={<LuFilter size={16} />} onClick={abrir} />
 * ```
 *
 * @example
 * ```tsx
 * <ButtonFloat
 *   floating
 *   label="Filtros"
 *   icon={<LuFilter size={16} />}
 *   onClick={abrir}
 * />
 * ```
 */
function ButtonFloat({
  icon,
  label,
  loading = false,
  onClick,
  gradient = DEFAULT_BUTTON_FLOAT_GRADIENT,
  disabled,
  className,
  size = DEFAULT_BUTTON_FLOAT_SIZE,
  tooltipPosition = "left",
  floating = false,
}: Readonly<ButtonFloatProps>) {
  const button = (
    <Tooltip
      fz="xs"
      withArrow
      label={label}
      position={tooltipPosition}
      events={{ hover: true, focus: true, touch: true }}
    >
      <Button
        w={size}
        h={size}
        p={0}
        radius="xl"
        variant="gradient"
        onClick={onClick}
        loading={loading}
        disabled={disabled}
        aria-label={label}
        gradient={gradient}
        className={cn(className)}
        classNames={{ root: "shadow-sm!" }}
      >
        {icon}
      </Button>
    </Tooltip>
  );

  if (!floating) return button;

  return (
    <div className="pointer-events-none fixed right-6 bottom-6 z-50">
      <div className="pointer-events-auto">{button}</div>
    </div>
  );
}

export default ButtonFloat;
