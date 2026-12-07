/**
 * サービス終了（2026年12月7日）の設定。
 *
 * 当初は 2026年12月31日終了の予定だったが、12月7日に前倒しして即日閉鎖した。
 *
 * - 終了日までは、画面上部にお知らせを出し、有料プランの新規申し込みを止める
 * - 終了日の翌日 0:00（日本時間）以降は、src/proxy.ts がページを /closed に、
 *   API を 410 に切り替える（その日に手作業は不要）
 *
 * 動作確認用に SERVICE_CLOSED=1 で終了後、SERVICE_CLOSED=0 で終了前の状態を
 * 強制できる（サーバー側のみ。=0 は E2E 専用で、本番には設定しないこと）。
 */

/** 最終提供日（日本時間）。表示用 */
export const SERVICE_LAST_DAY_LABEL = "2026年12月7日";

/** この時刻（日本時間 2026-12-07 00:00）以降は終了扱い */
export const SERVICE_CLOSED_AT = new Date("2026-12-07T00:00:00+09:00");

export const SERVICE_CONTACT_EMAIL = "admin@takaapps.com";

export const SERVICE_CLOSING_NOTICE = `kabuana は ${SERVICE_LAST_DAY_LABEL}をもってサービスを終了します。有料プランの新規お申し込みは受け付けを終了しました。これまでのご利用、ありがとうございました。`;

export function isServiceClosed(
  now: Date = new Date(),
  forceClosed: string | undefined = process.env.SERVICE_CLOSED
): boolean {
  if (forceClosed === "1" || forceClosed === "true") return true;
  if (forceClosed === "0" || forceClosed === "false") return false;
  return now.getTime() >= SERVICE_CLOSED_AT.getTime();
}

/** 終了後も見られるようにしておくページ（法令上の表示・問い合わせ先） */
export const PATHS_KEPT_AFTER_CLOSURE = [
  "/closed",
  "/legal",
  "/terms-of-use",
  "/privacy-policy",
] as const;

export type ClosureDecision =
  | { action: "next" }
  | { action: "rewrite-closed" }
  | { action: "gone" };

/** 終了後のリクエストの扱いを決める（proxy から呼ぶ純粋関数） */
export function decideClosureAction(
  pathname: string,
  closed: boolean
): ClosureDecision {
  if (!closed) return { action: "next" };
  if (pathname.startsWith("/api/")) return { action: "gone" };
  if (
    PATHS_KEPT_AFTER_CLOSURE.some(
      p => pathname === p || pathname.startsWith(`${p}/`)
    )
  ) {
    return { action: "next" };
  }
  return { action: "rewrite-closed" };
}
