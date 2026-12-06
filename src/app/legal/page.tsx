import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BackToHomeLink } from "@/components/BackToHomeLink";
import { APP_NAME, APP_URL } from "@/lib/constants";
import { FREE_WATCHLIST_LIMIT } from "@/lib/watchlist/limits";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
  description:
    "kabuana の特定商取引法に基づく表記です。販売事業者、所在地、連絡先、販売価格、支払方法、提供時期、解約・返金について記載しています。",
  alternates: { canonical: "/legal" },
};

/** 無料プランの AI 分析の上限（src/lib/utils/dailyUsageLimiter.ts の FREE_DAILY_LIMIT と同じ値） */
const FREE_DAILY_AI_LIMIT = 5;

/** 表の1行（項目名と内容） */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-border py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
      <dt className="text-sm font-semibold">{label}</dt>
      <dd className="space-y-1 text-sm leading-relaxed text-muted-foreground">
        {children}
      </dd>
    </div>
  );
}

export default function LegalNoticePage() {
  return (
    // iOS アプリ（viewportFit: cover）でノッチ・ステータスバーに隠れないよう上端を空ける
    <div className="container mx-auto max-w-4xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+1rem)]">
      {/* このページへはアプリ内のリンクから来るため、戻る手段を置く */}
      <BackToHomeLink className="mb-3 -ml-2" />
      <Card>
        <CardHeader>
          {/* CardTitle は div なので、ページの見出しとして h1 を置く */}
          <CardTitle className="text-center text-2xl font-bold">
            <h1>特定商取引法に基づく表記</h1>
          </CardTitle>
          <p className="text-center text-muted-foreground">
            最終更新日: 2026年12月6日
          </p>
        </CardHeader>
        <CardContent>
          <dl>
            <Row label="販売事業者名">
              <p>個人事業主 仲井間隆行</p>
            </Row>
            <Row label="運営責任者">
              <p>仲井間隆行</p>
            </Row>
            <Row label="所在地">
              <p>
                〒900-0015
                <br />
                沖縄県那覇市久茂地3丁目26-32 YSCビル 202
              </p>
              <p className="text-xs">※バーチャルオフィス契約による住所です。</p>
              <p className="text-xs">
                ※郵送物は、宛名に「DMM.com内」とご記載ください（住所欄に記載された場合はお受け取りできません）。着払いはお受けできません。
              </p>
            </Row>
            <Row label="電話番号">
              <p>050-1726-1564</p>
              <p className="text-xs">
                ※お問い合わせは、記録が残るメールでお願いしております。
              </p>
            </Row>
            <Row label="メールアドレス">
              <p>
                <a
                  href="mailto:admin@takaapps.com"
                  className="text-primary hover:underline"
                >
                  admin@takaapps.com
                </a>
              </p>
              <p className="text-xs">
                ※受付時間: 平日 9:00〜18:00（日本時間）。通常2営業日以内にご返信します。
              </p>
            </Row>
            <Row label="ホームページ">
              <p>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {APP_URL}
                </a>
              </p>
            </Row>
            <Row label="サービス名・内容">
              <p>
                {APP_NAME}
                （AIで株式の情報を整理し、投資判断の参考情報を提供するサービス。投資助言・売買の推奨ではありません）
              </p>
              <p className="pt-1 font-medium text-foreground">■ 無料プラン</p>
              <ul className="list-inside list-disc">
                <li>銘柄検索・株価チャート</li>
                <li>AI分析（1日{FREE_DAILY_AI_LIMIT}回まで）</li>
                <li>ウォッチリスト（{FREE_WATCHLIST_LIMIT}銘柄まで）</li>
              </ul>
              <p className="pt-1 font-medium text-foreground">
                ■ プレミアムプラン（有料・自動更新）
              </p>
              <ul className="list-inside list-disc">
                <li>AI分析の回数制限なし</li>
                <li>ウォッチリストの銘柄数の上限なし</li>
                <li>マーケット・シグナルのAI深掘り分析（1日10回まで）</li>
                <li>Web版での広告の非表示</li>
              </ul>
            </Row>
            <Row label="販売価格">
              <p>■ 無料プラン: 無料</p>
              <p>■ プレミアム月額プラン: 月額 700円（税込）</p>
              <p>■ プレミアム年額プラン: 年額 7,000円（税込）</p>
              <p className="text-xs">
                ※Web版・iOSアプリ版・Androidアプリ版で共通の価格です。価格を変更する場合は、事前に本ページでお知らせします。
              </p>
            </Row>
            <Row label="商品代金以外の必要料金">
              <p>
                インターネット接続料金・通信料金は、お客様のご負担となります。
              </p>
            </Row>
            <Row label="支払方法">
              <ul className="list-inside list-disc">
                <li>
                  Web版: クレジットカード等（決済代行サービス Lemon Squeezy
                  を通じたお支払い）
                </li>
                <li>iOSアプリ版: App Store（Apple）の決済</li>
                <li>Androidアプリ版: Google Play の決済</li>
              </ul>
              <p className="text-xs">
                ※各決済サービスで利用できるお支払い方法をご利用いただけます。
              </p>
            </Row>
            <Row label="支払時期">
              <p>
                お申し込み時に初回の料金をお支払いいただきます。以降は、契約期間（1か月または1年）ごとに自動で更新され、その都度お支払いいただきます。
              </p>
              <p>
                更新の料金は、現在の契約期間が終わる前の24時間以内に請求されます。
              </p>
            </Row>
            <Row label="契約期間・自動更新">
              <p>
                月額プランは1か月、年額プランは1年ごとに自動で更新されます。
                現在の契約期間が終わる少なくとも24時間前までに自動更新を停止しない限り、同じ条件で更新されます。
              </p>
            </Row>
            <Row label="サービスの提供時期">
              <p>
                お支払いの完了後、すぐにプレミアムプランの機能をご利用いただけます。
              </p>
            </Row>
            <Row label="解約方法">
              <p>いつでも解約（自動更新の停止）ができます。</p>
              <ul className="list-inside list-disc">
                <li>
                  Web版: 決済サービス（Lemon Squeezy）の管理画面から停止。方法が分からない場合は、上記メールアドレスにご連絡いただければ当方で停止の手続きを行います
                </li>
                <li>iOSアプリ版: 「設定」アプリ → 自分の名前 → サブスクリプション</li>
                <li>Androidアプリ版: Google Play ストア → お支払いと定期購入 → 定期購入</li>
              </ul>
              <p>
                解約後も、お支払い済みの契約期間の終了まではプレミアムプランの機能をご利用いただけます。
              </p>
              <p className="text-xs">
                ※アプリを削除しただけでは解約されません。また、アカウントを削除する前に、各ストアで解約の手続きを行ってください。
              </p>
            </Row>
            <Row label="返品・返金について">
              <p>
                デジタルサービスの性質上、お支払い後の返金、および契約期間の途中で解約した場合の日割り返金は行っておりません。
              </p>
              <p>
                ただし、法令により返金が必要な場合、または当方の責めによりサービスを提供できなかった場合はこの限りではありません。
              </p>
              <p className="text-xs">
                ※iOSアプリ版・Androidアプリ版でのお支払いの返金は、Apple または Google
                の規定に従い、各社の窓口で受け付けています（当方では返金の手続きができません）。
              </p>
            </Row>
            <Row label="動作環境">
              <ul className="list-inside list-disc">
                <li>Web版: Chrome・Safari・Firefox・Edge の最新版</li>
                <li>iOSアプリ版: iOS 15.0 以降</li>
                <li>Androidアプリ版: Android 7.0 以降</li>
              </ul>
            </Row>
            <Row label="サービスの提供地域">
              <p>日本国内</p>
            </Row>
          </dl>

          <div className="mt-6 space-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
            <p>
              有料プランの詳しい条件は
              <Link href="/terms-of-use" className="text-primary hover:underline">
                利用規約
              </Link>
              を、個人情報の取り扱いは
              <Link
                href="/privacy-policy"
                className="text-primary hover:underline"
              >
                プライバシーポリシー
              </Link>
              をご確認ください。
            </p>
          </div>
        </CardContent>
      </Card>
      <BackToHomeLink className="mt-4 -ml-2" />
    </div>
  );
}
