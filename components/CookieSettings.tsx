"use client";

import { OPEN_EVENT } from "./Consent";

/**
 * «Cambiar cookies»: vuelve a abrir la banda de consentimiento.
 *
 * Retirar el permiso tiene que ser tan fácil como darlo. Va en el pie de
 * toda página que monta <Consent>, junto a los enlaces legales.
 */
export default function CookieSettings({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="inline-block cursor-pointer py-2 text-left text-[13.5px] text-muted transition hover:text-bone"
    >
      {label}
    </button>
  );
}
