# X Clone

最小構成のX風SNS。Next.js (App Router) + Supabase + Tailwind CSS。

## 機能

- メール+パスワードのサインアップ／ログイン（2FAなし）
- 投稿（最大280文字）
- タイムライン（全投稿の新着順）
- いいね
- フォロー／フォロワー
- ユーザープロフィール

## ローカル起動

1. `.env.example` を `.env.local` にコピーし、Supabase の URL と publishable key を入れる。
2. 依存をインストールして起動。

```bash
npm install
npm run dev
```

## デプロイ

Vercel に GitHub リポジトリを連携してデプロイする。環境変数 `NEXT_PUBLIC_SUPABASE_URL` と `NEXT_PUBLIC_SUPABASE_ANON_KEY` を Vercel プロジェクトに設定すること。

## DB スキーマ

`profiles` / `posts` / `likes` / `follows` を Supabase 上に作成し、すべて RLS 有効。新規 `auth.users` 作成時にトリガーで `profiles` を自動生成する。
