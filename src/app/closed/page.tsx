import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  SERVICE_CONTACT_EMAIL,
  SERVICE_LAST_DAY_LABEL,
} from "@/lib/serviceClosure";

export const metadata: Metadata = {
  title: "サービス終了のお知らせ",
  description: `kabuana は ${SERVICE_LAST_DAY_LABEL}をもってサービスを終了しました。`,
  robots: { index: false },
};

export default function ClosedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 pb-[calc(env(safe-area-inset-bottom)+2rem)] pt-[calc(env(safe-area-inset-top)+2rem)]">
      <Card className="w-full max-w-lg">
        <CardContent className="space-y-4 py-8 text-center">
          <h1 className="text-xl font-bold">サービス終了のお知らせ</h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            kabuana は {SERVICE_LAST_DAY_LABEL}をもってサービスを終了しました。
            <br />
            これまでご利用いただき、誠にありがとうございました。
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            アカウントや登録データは、プライバシーポリシーに沿って削除します。
            お問い合わせは{" "}
            <a
              href={`mailto:${SERVICE_CONTACT_EMAIL}`}
              className="text-primary hover:underline"
            >
              {SERVICE_CONTACT_EMAIL}
            </a>{" "}
            までお送りください。
          </p>
          <nav className="flex flex-wrap justify-center gap-x-4 text-xs">
            <Link href="/legal" className="inline-flex min-h-11 items-center text-primary hover:underline">
              特定商取引法に基づく表記
            </Link>
            <Link href="/terms-of-use" className="inline-flex min-h-11 items-center text-primary hover:underline">
              利用規約
            </Link>
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center text-primary hover:underline">
              プライバシーポリシー
            </Link>
          </nav>
        </CardContent>
      </Card>
    </main>
  );
}
