---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 349a56707ba2ade852749f85fb3b3c9415d81a5181d404e75eb2183ceddeb4fa
title: Anypoint Platform PCE での Anypoint Monitoring
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/anypoint-monitoring.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/anypoint-monitoring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8fe2237fe414254208ddab1c0dfbfef0dc93962ddb8cf718519d23e8ad64f56
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE での Anypoint Monitoring

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) には Anypoint Monitoring のサポートが含まれます。Anypoint Monitoring は、アプリケーションネットワークの Mule フローとコンポーネントからのフィードバックを提供するツールセットです。

Anypoint Monitoring は Anypoint Platform PCE へのアドオンです。Anypoint Platform PCE で Anypoint Monitoring を使用するには、MuleSoft プロフェッショナルサービスにお問い合わせください。

Anypoint Platform PCE で Anypoint Monitoring を使用するには、「Monitoring for On-Premises Management (オンプレミス管理の監視)」サブスクリプションが必要です。このサブスクリプションにより、2 つの監視インスタンスを使用する権利が与えられます。監視インスタンスとは、​[「Anypoint Platform PCE がサポートする設定」](https://docs.mulesoft.com/jp/private-cloud/3.2/supported-cluster-config)​で説明されている 3 ノードの Anypoint Monitoring 設定の実装です。各監視インスタンスは 1 つの Anypoint Platform PCE インストール専用です。

複数の Anypoint Platform PCE インストールで Anypoint Monitoring を使用するには、追加の監視サブスクリプションを購入する必要があります。詳細は、MuleSoft プロフェッショナルサービスにお問い合わせください。

## [](#サポートされる-anypoint-monitoring-機能)サポートされる Anypoint Monitoring 機能

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">Gold および Platinum サブスクリプション機能</th>
<th class="tableblock halign-left valign-top">Titanium サブスクリプション機能</th>
<th class="tableblock halign-left valign-top">Anypoint Platform PCE 機能</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ処理およびストレージ専用のインフラストラクチャ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Custom metrics (カスタムメトリクス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>組み込みアプリケーションダッシュボード</strong></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Overview (概要)]、[Inbound (インバウンド)]、[Outbound (アウトバウンド)]、[Performance (パフォーマンス)]、[Failures (失敗)]、[JVM (JVM)]、および [Infrastructure (インフラストラクチャ)] のカテゴリのメトリクスを対象とする 80 個を超える標準チャート。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Inbound (インバウンド)] および [Outbound (アウトバウンド)] チャートの高度なメトリクス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Flows (フロー)] チャート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Connectors (コネクタ)] チャート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Visualizer アプリケーションネットワーク統合</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日を超える​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">データ保持</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>組み込み API ダッシュボード</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Overview (概要)]、[Requests (要求)]、[Failures (失敗)]、[Performance (パフォーマンス)]、および [Client Application (クライアントアプリケーション)] のカテゴリのメトリクスを対象とする 16 個の標準チャート。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日を超える​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">データ保持</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>カスタムダッシュボード</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本モード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">高度なモード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (機能の制限あり)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">追加機能での高度なモード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>アラート</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">より高い制限</a>​)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (アプリケーション)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (アプリケーションおよび API)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>ログ管理</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログ検索</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログポイント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">未加工データ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>追加の Anypoint Monitoring 機能</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring アーカイブ API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#api-functional-monitoring">API 機能監視</a>​<br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レポート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>拡張されたサポート</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">拡張されたサポート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#サポートされない-anypoint-monitoring-機能)サポートされない Anypoint Monitoring 機能

Anypoint Platform PCE では、次の Anypoint Monitoring 機能がサポートされません。

- Mule 3.8.x のサポート
- ログ管理
    
    代わりに、サーバーのログ機能またはサードパーティベンダー (Splunk など) を使用します。
- 増加したストレージ容量
    
    アーカイブ API がサポートされないため、この容量は不要です。
- アーカイブ API
    
    ログ管理がサポートされないため、この API は適用されません。
- API 機能監視
    
    代わりに、サードパーティベンダー (Pingdom など) を使用します。
- 左側のメニューの ​**\[Tools (ツール)\]**​ オプションは使用できません。

## [](#要件)要件

Anypoint Monitoring には Anypoint Platform PCE の要件に加えてディスクとネットワークポートの要件があります。

詳細は、​[「ハードウェア前提条件」](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)​を参照してください。

## [](#バックアップおよび復元)バックアップおよび復元

Anypoint Monitoring のバックアップおよび復元は gravity の通常のバックアップおよび復元メカニズムに含まれないため、追加の手順が必要です。 詳細は、​[「Anypoint Platform PCE でのバックアップおよび復元の設定」](https://docs.mulesoft.com/jp/private-cloud/3.2/backup-and-disaster-recovery)​を参照してください。

## [](#anypoint-monitoring-のアンインストール)Anypoint Monitoring のアンインストール

Anypoint Monitoring アドオンをアンインストールする必要がある場合は、MuleSoft サービスにお問い合わせください。

## [](#関連情報)関連情報

- [ハードウェア前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)
- [Anypoint Platform PCE でのバックアップおよび復元の設定](https://docs.mulesoft.com/jp/private-cloud/3.2/backup-and-disaster-recovery)
- [Anypoint Monitoring の概要](https://docs.mulesoft.com/jp/monitoring/)