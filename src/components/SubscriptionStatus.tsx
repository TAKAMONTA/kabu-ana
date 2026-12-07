"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { useSubscription } from "@/hooks/useSubscription";
import { useAuth } from "@/hooks/useAuth";
import { isAndroidNative, isIOSNative } from "@/lib/utils/platformDetect";
import { SERVICE_CLOSING_NOTICE } from "@/lib/serviceClosure";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toFriendlyErrorMessage } from "@/lib/friendlyError";

// 以下の小さな部品は、描画のたびに作り直されて状態が消えないよう
// （react-hooks/static-components）コンポーネントの外で定義する

/** アカウント削除ボタン（削除に失敗したときの理由もここに出す） */
function DeleteAccountButton({
  isDeleting,
  error,
  onClick,
}: {
  isDeleting: boolean;
  error: string | null;
  onClick: () => void;
}) {
  return (
    <div className="pt-4 border-t border-border mt-4">
      <Button
        variant="ghost"
        size="sm"
        onClick={onClick}
        disabled={isDeleting}
        className="min-h-11 w-full text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        {isDeleting ? "削除中..." : "アカウントを削除する"}
      </Button>
      {error && (
        <p role="alert" className="mt-2 text-center text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** 利用規約・プライバシーポリシーと自動更新の説明 */
function LegalLinks({
  billingAccountLabel,
  billingManagementLabel,
  isiOS,
}: {
  billingAccountLabel: string;
  billingManagementLabel: string;
  isiOS: boolean;
}) {
  return (
    <div className="space-y-3 mt-4 border-t border-border pt-4">
      <div className="flex flex-col items-center gap-2">
        <p className="text-[10px] text-muted-foreground text-center leading-relaxed max-w-[300px]">
          プレミアム月額プラン: ¥700/月（1ヶ月ごとに自動更新）
          プレミアム年額プラン: ¥7,000/年（1年ごとに自動更新）
          サブスクリプションは期間終了の少なくとも24時間前に自動更新をオフにしない限り自動的に更新されます。
          お支払いは{billingAccountLabel}に請求されます。
          購入後の管理・キャンセルは{billingManagementLabel}から行えます。
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 text-xs">
          <Link
            href="/terms-of-use"
            className="inline-flex min-h-11 items-center text-primary hover:underline font-medium"
          >
            利用規約
          </Link>
          <span className="text-muted-foreground">|</span>
          <Link
            href="/privacy-policy"
            className="inline-flex min-h-11 items-center text-primary hover:underline font-medium"
          >
            プライバシーポリシー
          </Link>
          <span className="text-muted-foreground">|</span>
          <Link
            href="/legal"
            className="inline-flex min-h-11 items-center text-primary hover:underline font-medium"
          >
            特定商取引法に基づく表記
          </Link>
          {isiOS && (
            <>
              <span className="text-muted-foreground">|</span>
              <a
                href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-primary hover:underline font-medium"
              >
                EULA
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * 削除確認ダイアログ。Radix Dialog を使い、見出し・説明の読み上げ、
 * フォーカスの閉じ込め、Esc・背景タップでのキャンセルに対応する
 */
function DeleteConfirmDialog({
  open,
  isDeleting,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  isDeleting: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border bg-card p-6 shadow-lg focus:outline-none">
          <Dialog.Title className="text-lg font-semibold text-destructive">
            アカウント削除の確認
          </Dialog.Title>
          <Dialog.Description className="mt-3 text-sm text-muted-foreground">
            本当にアカウントを削除しますか？この操作は取り消せません。
          </Dialog.Description>
          <ul className="mt-3 text-xs text-muted-foreground space-y-1">
            <li>• すべてのアカウント情報が削除されます</li>
            <li>• サブスクリプション情報が削除されます</li>
            <li>• この操作は元に戻すことができません</li>
          </ul>
          <div className="mt-4 flex gap-2">
            <Dialog.Close asChild>
              <Button variant="outline" className="min-h-11 flex-1">
                キャンセル
              </Button>
            </Dialog.Close>
            <Button
              variant="destructive"
              onClick={onConfirm}
              disabled={isDeleting}
              className="min-h-11 flex-1"
            >
              {isDeleting ? "削除中..." : "削除する"}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SubscriptionStatus() {
  const { user } = useAuth();
  const { subscription, loading, isPremium, hasExpired } = useSubscription();
  const { deleteAccount } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isiOS = isIOSNative();
  const isAndroid = isAndroidNative();
  const billingAccountLabel = isAndroid
    ? "Google Playアカウント"
    : isiOS
      ? "Apple IDアカウント"
      : "決済サービス";
  const billingManagementLabel = isAndroid
    ? "Google Playの定期購入管理"
    : isiOS
      ? "設定アプリのApple IDサブスクリプション管理"
      : "決済サービスの管理画面";

  const handleDeleteAccount = () => {
    setDeleteError(null);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = async () => {
    setIsDeleting(true);
    setShowDeleteConfirm(false);
    const result = await deleteAccount();
    if (!result.success) {
      // alert() は読みにくく、アプリでは英語のタイトルが付くため画面内に出す
      setDeleteError(
        toFriendlyErrorMessage(
          result.error,
          "アカウントを削除できませんでした。時間をおいてもう一度お試しください。"
        )
      );
      setIsDeleting(false);
    }
  };

  const legalLinks = (
    <LegalLinks
      billingAccountLabel={billingAccountLabel}
      billingManagementLabel={billingManagementLabel}
      isiOS={isiOS}
    />
  );
  const deleteAccountButton = (
    <DeleteAccountButton
      isDeleting={isDeleting}
      error={deleteError}
      onClick={handleDeleteAccount}
    />
  );
  const deleteConfirmDialog = (
    <DeleteConfirmDialog
      open={showDeleteConfirm}
      isDeleting={isDeleting}
      onOpenChange={setShowDeleteConfirm}
      onConfirm={() => void confirmDeleteAccount()}
    />
  );

  if (!user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>プレミアム機能</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            ログインしてプレミアム機能をご利用ください
          </p>
          <div className="mt-4 flex justify-center items-center gap-4 text-xs">
            <Link
              href="/terms-of-use"
              className="text-muted-foreground hover:text-primary underline"
            >
              利用規約
            </Link>
            <Link
              href="/privacy-policy"
              className="text-muted-foreground hover:text-primary underline"
            >
              プライバシーポリシー
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>購入状態を確認中...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-4 w-32 animate-pulse rounded bg-muted" />
        </CardContent>
      </Card>
    );
  }

  if (isPremium) {
    return (
      <>
        {deleteConfirmDialog}
        <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
          <CardHeader>
            <CardTitle className="text-green-800 dark:text-green-200">
              プレミアム会員
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-green-700 dark:text-green-300">
                ✅ プレミアム機能をご利用いただけます
              </p>
              {subscription?.platform && (
                <p className="text-xs text-muted-foreground">
                  購入プラットフォーム:{" "}
                  {subscription.platform === "android"
                    ? "Android"
                    : subscription.platform === "web"
                      ? "Web"
                      : "iOS"}
                </p>
              )}
              {subscription?.expiryDate && (
                <p className="text-xs text-muted-foreground">
                  有効期限:{" "}
                  {new Date(subscription.expiryDate).toLocaleDateString(
                    "ja-JP"
                  )}
                </p>
              )}
              {subscription?.isTrial && (
                <p className="text-xs text-orange-600 dark:text-orange-300">
                  ⚠️ トライアル期間中です
                </p>
              )}
              {legalLinks}
              {deleteAccountButton}
            </div>
          </CardContent>
        </Card>
      </>
    );
  }

  // サービス終了（2026年12月31日）に伴い、有料プランの新規申し込みは受け付けない
  return (
    <>
      {deleteConfirmDialog}
      <Card>
        <CardHeader>
          <CardTitle>{hasExpired ? "有効期限切れ" : "プレミアム機能"}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {SERVICE_CLOSING_NOTICE}
            </p>
            {legalLinks}
            {deleteAccountButton}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
