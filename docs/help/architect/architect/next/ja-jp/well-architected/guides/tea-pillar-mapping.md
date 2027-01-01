---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 3b857d45baa5537d1864a2f56e7dba2a40432bb7706ec2ea5179d86ea8576a84
title: 従来のフレームワークの対応付け
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f95bfec7bf6e68a31a334a985e47d8e400d89fc9bc6726952e0983ffb18f4800
products:
  - 適切に設計されたフレームワーク
  - Architect Site Content Repo
---
# 従来のフレームワークの対応付け

<br/>

従来の適切に構築されたフレームワークは、**信頼**性、**容易性**、**適応性**の3つの機能を中心に整理され、それぞれに独自のサブ柱があります。現在のフレームワークでは、その指針が 5 つの柱に再編成されています。このページでは、既存の概念から現在のホームに直接移動できるように、各従来のサブ柱を、そのガイダンスが**最も直接的**に記述されている 1 つのファイルに対応付けます。

各リンク先はライブページにリンクされます。新しいフレームワークでは、複数のサブ柱が複数の柱に分割されているため、プライマリ (住所が最も多い) ホームがリンクされ、セカンダリホームがメモにコールアウトされます。

<div style="width: 95%; margin: 0 auto;">

## 信頼済み

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">サブピラー</th><th style="width: 33%;">最多住所</th><th style="width: 45%;">備考</th></tr>
</thead>
<tbody>
<tr><td><strong>安全</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust">信頼</a></td><td>組織、セッション、およびデータのセキュリティ。Agentforce エージェントユーザー認証とデータ公開で拡張されます。</td></tr>
<tr><td><strong>信頼性</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/reliability">信頼性</a></td><td>可用性、パフォーマンス、拡張性。Scale Center と ApexGuru を追加。データライフサイクルの側面は、[<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization">リソースとコスト</a>の最適化] にも表示されます。</td></tr>
<tr><td><strong>適合</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/fairness">公平性</a></td><td>倫理基準、AI の公平性、アクセシビリティ、プライバシーの権利。法的遵守とデータ レジデンシーは<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust">Trust</a>内で維持されます。</td></tr>
</tbody>
</table>

## 簡単

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">サブピラー</th><th style="width: 33%;">最多住所</th><th style="width: 45%;">備考</th></tr>
</thead>
<tbody>
<tr><td><strong>意図的</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence">優れた運用性</a></td><td>戦略、優先順位付け、ガバナンス。メンテナンス性と読みやすさは、<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization">リソースとコスト</a>の最適化に宿ります。</td></tr>
<tr><td><strong>自動</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence">優れた運用性</a></td><td>プロセス設計とデータの整合性。一括処理/クエリの仕組みとビジネス バリュー/ROIは、<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization">リソースとコスト</a>の最適化に移行します。</td></tr>
<tr><td><strong>エンゲージメント</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/fairness">公平性</a></td><td>エクイティ関連の UX (フォーム要素/デバイスの同等性、認知負荷の形成、アプリケーション内ガイダンスの慎重化) は [公平性] にあります。</td></tr>
</tbody>
</table>

## 適応可能

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">サブピラー</th><th style="width: 33%;">最多住所</th><th style="width: 45%;">備考</th></tr>
</thead>
<tbody>
<tr><td><strong>耐障害性</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence">優れた運用性</a></td><td>アプリケーションライフサイクル管理、運用インシデント対応。ディザスター リカバリー/継続性は<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/reliability">信頼性</a>、<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/trust">Trust</a>へのセキュリティ インシデント対応に移行します。</td></tr>
<tr><td><strong>コンポーザブル</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/resource-and-cost-optimization">リソースとコストの最適化</a></td><td>懸念事項とアーキテクチャの効率性の分離。メッセージング/イベントと API 管理は<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/integration-patterns">インテグレーションパターン</a>で実行され、パッケージ化は <a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/well-architected/guide/operational-excellence">Operational Excellence</a> で実行されます。</td></tr>
</tbody>
</table>

</div>

---

## この地図の見方

- **「Now Most Addressed In」**は、その下位柱のガイダンスの大部分が含まれる1つのファイルであり、最初のクリックに最適です。トピックが表示される場所はそれだけではありません。
- サブ柱が意図的に複数の柱に分割されている場合(\[Legal Adherence: infrastructure/security in Trust, personal rights in Fairness]など)、メモで**分割が**コールされます。
- **エンゲージメント(合理化**と役立ち)は、公平性(応答性/フォーム ファクタの同等性、認知負荷の形成、アプリケーション内ガイダンスの慎重化)に対する持分関連のガイダンスに寄与します。
