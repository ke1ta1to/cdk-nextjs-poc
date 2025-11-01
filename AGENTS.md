# Repository Guidelines

## プロジェクト構成とモジュール整理
- ルートは `pnpm` ワークスペースで、アプリと CDK スタックを `www` と `infra` に分離しています。
- `www/src/app` に Next.js 15 (App Router) の UI コード、`www/public` に静的アセット、共通設定は `www/next.config.ts` と `www/eslint.config.mjs` にあります。
- `infra/lib/infra-stack.ts` に CDK 定義、`infra/test` に Jest テスト、エントリーポイントは `infra/bin/infra.ts` です。出力物の `cdk.out` はコミット対象から外してください。

## ビルド・テスト・開発コマンド
- `pnpm install` : すべてのパッケージを同期します。ルートで 1 度実行してください。
- `pnpm --filter @repo/www dev` : Next.js 開発サーバーを http://localhost:3000 で起動します。
- `pnpm --filter @repo/www build` / `start` : 本番ビルドとローカル検証を行います。
- `pnpm --filter @repo/www lint` : ESLint を実行します。自動修正は `pnpm --filter @repo/www lint -- --fix` を使用してください。
- `pnpm --filter @repo/infra build` : CDK TypeScript をコンパイルします。
- `pnpm --filter @repo/infra test` : Jest を実行し、`infra/test/*.test.ts` を検証します。
- `pnpm --filter @repo/infra cdk -- deploy|diff|synth` : AWS CDK CLI を委譲します。リージョンと資格情報を事前に設定してください。

## コーディングスタイルと命名
- TypeScript/TSX は 2 スペースインデント、セミコロンなし、ダブルクォートを維持してください。
- React コンポーネントはパスカルケース (`HomePage`)、フックはキャメルケース (`useLoginForm`) で命名します。
- CDK スタックやリソースは `PascalCase` + スコープ識別子 (`NextjsDistribution`) を推奨します。
- UI コンポーネントは `www/src/app/(feature)/`、共有ユーティリティは `www/src/lib/` に配置し、相対パスは極力 `@/` エイリアスを活用します。
- Tailwind ユーティリティは既存の並び順を尊重し、意味的にまとまった順序で追加してください。

## テスト指針
- インフラは Jest を用い、`describe('<Stack>')` と `it('provisions ...')` 形式で記述します。
- 新規リソース追加時は CloudFormation 出力やタグを検証し、主要なスタック差分をカバーしてください。
- Next.js 側のテストは `www/src/__tests__` に Testing Library もしくは Playwright ベースで追加し、`<機能>.spec.tsx` 形式に揃えます。
- プルリク前に `pnpm --filter @repo/infra test` と UI テストを通過させ、実効的なカバレッジ 80% 以上を目安にします。

## コミットとプルリクエスト
- 履歴は `feat: ...` に従う Conventional Commits です。`fix:`, `chore:`, `infra:` など範囲が明確なプレフィックスを使ってください。
- コミットは論理単位で分割し、生成物 (`cdk.out` など) は含めないでください。
- PR では背景、変更点、確認したコマンドを箇条書きにし、関連チケットをリンクします。UI 変更はスクリーンショットまたは簡単な録画を添付してください。
- CDK 変更は `cdk diff` の主な差分と必要な AWS 権限を説明し、デプロイ手順を明記してください。

## 環境と設定のヒント
- AWS の認証情報は SSO プロファイルなど安全な手段で管理し、`AWS_PROFILE` を明示して `cdk` コマンドを実行してください。
- Next.js の環境変数は `.env.local` に保存し、CDK から参照する値は `cdk.json` か SSM Parameter Store に配置します。秘密情報はリポジトリに含めないでください。
- 依存追加後は `pnpm install` を再実行し、ロックファイル (`pnpm-lock.yaml`) の更新を忘れずコミットしてください。
