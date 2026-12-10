const formatDateBrConstants = `
Formata data no padrão brasileiro \`DD/MM/YYYY\` (via Day.js).

**Importação:**
\`\`\`tsx
import { formatDateBr } from "@grazziotin/react-components-next/functions";
\`\`\`

**Uso básico:**
\`\`\`tsx
formatDateBr("2026-09-10T15:30:45");
// → "10/09/2026"

formatDateBr(new Date(2026, 8, 10));
// → "10/09/2026"

formatDateBr("data-invalida");
// → ""
\`\`\`
`;

export default formatDateBrConstants;
