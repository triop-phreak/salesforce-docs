---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 3338da3fbfb229f62d4408ead9accafd96cdd3181b5ab200c66718a309179259
title: リソースとコストの最適化 — パターン
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: ac985b0cad1fe5eaa6f37aa7c7c195f7a980a998c5dc94d73c1f95f9132de7bc
products:
  - 適切に設計されたフレームワーク
  - Architect Site Content Repo
---
# リソースとコストの最適化 — パターン

Resource and Cost Optimization (リソースとコストの最適化) の柱は、プラットフォーム機能を最大化するための効率的なアーキテクチャ、コード品質、最適なリソース使用率、および提供されるビジネス価値に合わせて支出を調整するためのガバナンスとコスト認識に重点を置いています。これらのパターンによって、柱の設計原則が具体的でレビュー可能なプラクティスに変換されます。ソリューションで何を探すか、外観は良いか、およびそれを台無しにするアンチパターンです。

## 設計原則

これらのパターンにより、リソースとコストの最適化の柱の設計原則が実行されます。それぞれの背後にある完全なガイダンスについては、\[[Resource and Cost Optimization](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization.md) (リソースとコストの最適化)] の柱と共にお読みください。

- **総所有コストを最適化** — 短期的なコスト最小化ではなく、ライフサイクルコスト全体にわたって意思決定を評価します。
- **支出をビジネス バリュー**に合わせる — すべての投資を測定可能なビジネス成果に関連付けて、収益を得られなくなった支出を特定できるようにします。
- **プラットフォーム制限内**の設計 — ガバナ制限は、初期設計から受け入れられるアーキテクチャ上の制約として処理され、成長の余地があります。
- **すでに支払っ**ているリソースを最適化 — 容量を追加する前に、プロビジョニングされた資産のスループットと効率を最大化します。
- **適切なサイズ**のライセンスと使用量を実際に使用 — 各ユーザーを作業に必要なライセンスと照合し、測定されたサービスを効率的に呼び出すための自動化を設計します。
- **財務ガバナンスと**コスト認識の文化の確立 — コストメリット分析を、導入後の発見ではなく、共有責任として設計上の意思決定に取り込みます。
- **継続的な最適化** — 無駄が徐々に蓄積され、優先度が進化するため、支出と消費を継続的に監視します。

## これらのパターンの使用方法

各カテゴリは、**パターン** (外観) と**アンチパターン** (回避すべきパターン) のペアになっており、ソリューション領域を領域別に確認できます。必要な最適化の結果から開始します。

- **効率的なソリューションの形状を設計する****Architecture** を使用して、拡張性の高いアーキテクチャ、データモデル設計、統合効率を実現します。
- **コード自体を締め付けていますか?**一括処理、ガバナ制限の最適化、パフォーマンスのベストプラクティスには**コード品質**を使用します。
- **ライセンスコストを制御していますか?****ライセンス管理**を使用して、ライセンスの最適化、ユーザーの割り当て、エンタイトルメント管理を行います。
- **ストレージと API の消費量を削減****ストレージとAPI**の最適化を使用して、データのアーカイブ、ストレージの効率性、APIコールの削減を実現します。
- **コスト監視を確立していますか?****ガバナンス**を使用して、コストの追跡、予算の管理、使用量の監視、構築と購入の意思決定を行います。
- **本番環境でのエージェントの操作**トークンの効率性、モデルの選択、クレジット消費、エージェント・コストの監視には**エージェント・パターン**を使用します。

## パターンカテゴリ

### [エージェントパターン](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
トークンの効率性、モデルの選択、エージェントリソース管理、クレジット消費、TCO モデリング、エージェントコストの監視など、エージェントシステムのリソースとコストの最適化パターン。

### [アーキテクチャ](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
拡張性の高いアーキテクチャ、データモデル設計、インテグレーション効率、システム最適化のパターン。

### [コード品質](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
効率的なコード、一括処理、ガバナ制限の最適化、パフォーマンスのベストプラクティスのパターン。

### [ライセンス管理](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
ライセンスの最適化、ユーザーの割り当て、機能ライセンス、エンタイトルメント管理のパターン。

### [ストレージと API の最適化](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
データアーカイブ、ストレージ効率、API コール削減、インテグレーション最適化のパターン。

### [ガバナンス](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
コスト追跡、予算管理、使用量監視、コスト割り当て、構築と購入の意思決定のパターン。

## 関連リソース

- [リソースとコスト](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization.md)の最適化の柱 — これらのパターンで実装する設計原則とアーキテクチャガイダンス
- [Resource and Cost Optimization](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md) for the Agentic Enterprise (エージェントエンタープライズのリソースおよびコストの最適化) — エージェントベースのソリューションの最適化ガイダンス
- [適切に構築](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/framework.md)されたフレームワーク — リソースとコストの最適化が他の柱とどのように一致するか
- [パターンとアンチパターン](https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/patterns-and-anti-patterns.md) — すべての柱の完全なパターンライブラリ
