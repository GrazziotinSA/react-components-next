const formatDateTimeBrConstants = `
Formata data e hora no padrão brasileiro \`DD/MM/YYYY HH:MM:SS\` (via Day.js).

**Importação:**
\`\`\`tsx
import { formatDateTimeBr } from "@grazziotin/react-components-next/functions";
\`\`\`

**Uso básico:**
\`\`\`tsx
formatDateTimeBr("2026-09-10T15:30:45");
// → "10/09/2026 15:30:45"

formatDateTimeBr(new Date(2026, 8, 10, 15, 30, 45));
// → "10/09/2026 15:30:45"

formatDateTimeBr("data-invalida");
// → ""
\`\`\`
`;

export default formatDateTimeBrConstants;
