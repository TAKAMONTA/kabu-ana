import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  SERVICE_LAST_DAY_LABEL,
  decideClosureAction,
  isServiceClosed,
} from "@/lib/serviceClosure";

/**
 * サービス終了後（2027-01-01 00:00 JST 以降）の振り分け。
 * - API: 410 Gone（固定の日本語文言）。毎朝の cron もここで止まり、AI の費用が発生しない
 * - ページ: /closed の内容を表示（法令表示・規約・プライバシーポリシーはそのまま）
 * 終了前は何もしない。
 *
 * 静的エクスポート（アプリ版）では next.config.js の pageExtensions により .ts の
 * このファイルは対象外になる。アプリは本番 API を呼ぶので、410 で終了を知る。
 */
export function proxy(request: NextRequest) {
  const decision = decideClosureAction(
    request.nextUrl.pathname,
    isServiceClosed()
  );
  if (decision.action === "gone") {
    return NextResponse.json(
      {
        error: `kabuana は ${SERVICE_LAST_DAY_LABEL}をもってサービスを終了しました。`,
      },
      { status: 410 }
    );
  }
  if (decision.action === "rewrite-closed") {
    return NextResponse.rewrite(new URL("/closed", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // 静的ファイル・画像・アイコン類は対象外（終了後もお知らせページの見た目を保つため）
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.svg|icon-.*\\.png|manifest.json|sw.js|.*\\.svg$).*)",
  ],
};
