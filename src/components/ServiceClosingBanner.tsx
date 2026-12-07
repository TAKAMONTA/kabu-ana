import { Info } from "lucide-react";
import { SERVICE_CLOSING_NOTICE } from "@/lib/serviceClosure";

/** サービス終了までの間、画面上部に出すお知らせ */
export function ServiceClosingBanner() {
  return (
    <div
      role="status"
      className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100"
    >
      <p className="container mx-auto flex items-start gap-2 text-xs leading-relaxed sm:text-sm">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{SERVICE_CLOSING_NOTICE}</span>
      </p>
    </div>
  );
}
