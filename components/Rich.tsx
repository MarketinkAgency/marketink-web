/**
 * Texto con enlaces: `[etiqueta](https://…)` se convierte en <a>.
 * El resto, tal cual. Sirve para los textos de lib/ (legales, FAQ), que
 * son strings y no JSX: así el contenido sigue viviendo en un solo sitio.
 * Los enlaces internos (`/es/legal/...`) se abren en la misma pestaña.
 * `link` cambia el estilo del enlace sobre fondos claros o rojos.
 */
export default function Rich({
  text,
  link = "text-bone decoration-blood/60 hover:decoration-blood",
}: {
  text: string;
  link?: string;
}) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(((?:https:\/\/|mailto:|\/)[^)\s]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    const external = m[2].startsWith("https://");
    parts.push(
      <a
        key={i}
        href={m[2]}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`break-words underline underline-offset-4 transition ${link}`}
      >
        {m[1]}
      </a>
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
