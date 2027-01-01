---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 7a2c0e1979dd94bdb6d4f10d4e7c8c3af2b8a3ebf4d210b11e96508fcfcbb568
title: パターンとアンチパターン
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 31417e9811d6ffcbb7866f062cd50776e9035fded1b289d08355b63e53ad30f7
products:
  - 適切に設計されたフレームワーク
  - Architect Site Content Repo
---
# パターンおよびアンチパターンエクスプローラー


Well-Architected Framework の 6 つの柱で整理された実証済みのアーキテクチャパターン (✅) と避けるべき一般的な落とし穴 (⚠️)。

---

## 信頼

最新のセキュリティ、最小権限のアクセス、プライバシー制御、明確なガバナンスにより、ソリューション、そのデータ、ユーザーを保護します。

<table>
<tr>
<th colspan="3">Trust - パターンとアンチパターン</th>
</tr>
<tr>
<td><b>ID とアクセス</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust-identity-access-patterns">認証、承認、Critical Impact Accounts、ID ライフサイクル</a></li></ul></td>
<td><b>データ保護とプライバシー</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust-data-protection-patterns">データ分類、暗号化、マスキング、プライバシー バイ デザイン、データ レジデンシー</a></li></ul></td>
<td><b>コンプライアンスとガバナンス</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust-compliance-patterns">コンプライアンス、監査証跡、セキュリティ体制、リスク管理</a></li></ul></td>
</tr>
<tr>
<td><b>インシデント対応</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust-incident-response-patterns">検出、トリアージ、フォレンジック、リカバリ、インシデント後レビュー</a></li></ul></td>
<td><b>共有責任</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust-shared-responsibility-patterns">プラットフォームと顧客の責務、認定、コンプライアンス境界</a></li></ul></td>
<td></td>
</tr>
</table>

---

## 信頼性

継続的な可用性、中断からの迅速な復旧、予期しない需要に応じて拡張できるように設計されています。

<table>
<tr>
<th colspan="3">信頼性 - パターンとアンチパターン</th>
</tr>
<tr>
<td><b>可用性とパフォーマンス</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/reliability-availability-performance-patterns">リスク管理、障害の軽減、SLO、高可用性、レイテンシ、スループット</a></li></ul></td>
<td><b>拡張性と容量</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/reliability-scalability-patterns">データモデリング、データ量、一括読み込み、ガバナ制限、水平スケーリング</a></li></ul></td>
<td><b>災害復旧</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/reliability-disaster-recovery-patterns">バックアップとリストア、ビジネス継続性、RPO/RTO、冗長性</a></li></ul></td>
</tr>
</table>

---

## Operational Excellence (オペレーショナルエクセレンス)

包括的な観測性をソリューションに組み込み、明確に定義された手順と自動化を使用して管理します。

<table>
<tr>
<th colspan="3">Operational Excellence - パターンとアンチパターン</th>
</tr>
<tr>
<td><b>DevOps &amp; リリース管理</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence-devops-patterns">ソース駆動開発, 環境戦略, リリース管理, CI/CD, テスト, パッケージ化</a></li></ul></td>
<td><b>自動化と効率化</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence-automation-patterns">KPI、運用ロジック、プロセス設計、データ整合性、エラー処理</a></li></ul></td>
<td><b>可観測性</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence-observability-patterns">監視、ロギング、アラート、SLI/SLO、プラットフォームの健全性</a></li></ul></td>
</tr>
<tr>
<td><b>インシデント管理</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence-incident-patterns">検出、対応中、エスカレーション、インシデント後レビュー、Runbooks</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## リソースとコストの最適化

リソースを効率的に使用し、遅延を最小限に抑え、システムを構成可能に保ち、経時的なパフォーマンスを維持し、支出した金額と提供するビジネス価値を一致させます。

<table>
<tr>
<th colspan="3">Resource and Cost Optimization - Patterns and Anti-Patterns (リソースとコストの最適化 - パターンとアンチパターン)</th>
</tr>
<tr>
<td><b>コード品質と保守性</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">標準対カスタム、技術的負債、設計基準、ドキュメント、ガバナンス</a></li></ul></td>
<td><b>アーキテクチャとコンポーザビリティ</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-architecture-patterns">機能単位、懸念事項の分離、状態管理、API 管理、メッセージング</a></li></ul></td>
<td><b>ライセンスの最適化</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-license-patterns">ライト サイジング, アドオン, ガバナンス, 契約, 複数組織への影響</a></li></ul></td>
</tr>
<tr>
<td><b>ストレージ &amp; API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">データライフサイクル、ファイルストレージ、Sandbox 戦略、API の効率性</a></li></ul></td>
<td><b>コスト ガバナンス</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-governance-patterns">モニタリング、予算、FinOps、構築と購入</a></li></ul></td>
<td><b>エージェントパターン</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization-agentic-patterns">リソースとコスト効率に優れたエージェントの設計</a></li></ul></td>
</tr>
</table>

---

## 公平性

AI 主導の意思決定を人間が適切に監視することで、ソリューションへのアクセス性、差別性、透明性を確保します。

<table>
<tr>
<th colspan="2">Fairness - パターンとアンチパターン</th>
</tr>
<tr>
<td><b>アクセシビリティとユーザーエクスペリエンス</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/fairness-accessibility-patterns">WCAG コンプライアンス、スクリーンリーダーのサポート、キーボードナビゲーション、ビジュアルデザイン、アクセシビリティテスト</a></li></ul></td>
<td><b>AIの倫理とガバナンス</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/fairness-ai-ethics-patterns">バイアスの検出、緩和、説明可能性、人間の監視、差別なし、同意、規制コンプライアンス、監査履歴</a></li></ul></td>
</tr>
</table>

---

