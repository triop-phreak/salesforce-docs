---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dc37b61ded06d1dc706278f3bd8983337a8435abad39a22752360eb4b75ec346
title: コネクタからのパフォーマンスメトリクスの取得
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/monitor-connectors.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/monitor-connectors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b8a10caee8297868e56c61672ecc746fd66b061491114ce1abd7419abe5a37ea
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# コネクタからのパフォーマンスメトリクスの取得

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

実行中の操作、操作にかかっている時間、操作の成否など、アプリケーションのサポート対象コネクタに関するパフォーマンスメトリクスを表示できます。

Unified Agent も必要です。

## [](#サポート対象の-mule-バージョン)サポート対象の Mule バージョン

コネクタを監視するには、アプリケーションの​[サポート対象の Mule バージョン](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb)​を使用する必要があります。

- ハイブリッドデプロイメント
- CloudHub および CloudHub 2.0 デプロイメント

アプリケーションで Java 17 を使用している場合、デプロイメント中にバージョンを指定する必要があります。互換性のあるコネクタのリストは、 [「Java 17 と互換性のある Anypoint Connector」](https://help.salesforce.com/s/articleView?language=en_US&id=000782248&type=1)​を参照してください。

## [](#サポート対象コネクタ)サポート対象コネクタ

コネクタの種別によって、表示されるチャートが決まります。特に指定がない限り、次のメトリクスはアウトバウンド要求専用です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Connector (コネクタ)</th>
<th class="tableblock halign-left valign-top">チャート</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Anypoint MQ (インバウンド)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of Anypoint MQ connector inbound requests, grouped by operation and automatic intervals (要求: Anypoint MQ Connector の平均インバウンド要求数、操作と自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of Anypoint MQ connector inbound requests, grouped by operation and automatic intervals (応答時間: Anypoint MQ Connector のインバウンド要求に対する平均応答時間、操作と自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of Anypoint MQ connector inbound request failures, grouped by operation and automatic intervals (失敗: Anypoint MQ Connector の平均インバウンド要求失敗数、操作と自動期間でグループ化)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>このコネクタの Mule 3 バージョンは、Anypoint Monitoring では使用できません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Anypoint MQ (アウトバウンド)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of Anypoint MQ connector outbound requests, grouped by operation and automatic intervals (要求: Anypoint MQ Connector の平均アウトバウンド要求数、操作と自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of Anypoint MQ connector outbound requests, grouped by operation and automatic intervals (応答時間: Anypoint MQ Connector のアウトバウンド要求に対する平均応答時間、操作と自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of Anypoint MQ connector outbound request failures, grouped by operation and automatic intervals (失敗: Anypoint MQ Connector の平均アウトバウンド要求失敗数、操作と自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>データベース</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of Database connector requests, grouped by automatic intervals (要求: Database Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of Database connector requests, grouped by automatic intervals (応答時間: Database Connector の要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of Database connector requests failures, grouped by automatic intervals (失敗: Database Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>FTP</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of FTP connector requests, grouped by automatic intervals (要求: FTP Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of FTP connector requests, grouped by automatic intervals (応答時間: FTP Connector の要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of FTP connector requests failures, grouped by automatic intervals (失敗: FTP Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>HTTP</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of HTTP connector requests, grouped by automatic intervals (要求: HTTP Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of HTTP connector requests, grouped by automatic intervals (応答時間: HTTP Connector の要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of HTTP connector requests failures, grouped by automatic intervals (失敗: HTTP Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Store</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of Object Store connector requests, grouped by operation and automatic intervals (要求: Object Store Connector の平均要求数、操作と自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of Object Store connector outbound requests, grouped by operation and automatic intervals (応答時間: Object Store Connector の要求に対する平均応答時間、操作と自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of Object Store connector request failures, grouped by operation and automatic intervals (失敗: Object Store Connector の平均要求失敗数、操作と自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Salesforce</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of Salesforce connector requests, grouped by automatic intervals (要求: Salesforce Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of Salesforce connector requests, grouped by automatic intervals (応答時間: Salesforce Connector の要求に対する平均応答時間、自動間隔でグループ化)</p>
</li>
<li>
<p>Failures: Average number of Salesforce connector requests failures, grouped by automatic intervals (失敗: Salesforce Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SFTP</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of SFTP connector requests, grouped by automatic intervals (要求: SFTP Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of SFTP connector requests, grouped by automatic intervals (応答時間: SFTP Connector の要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of SFTP connector requests failures, grouped by automatic intervals (失敗: SFTP Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>このコネクタの Mule 3 バージョンは、Anypoint Monitoring では使用できません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SMTP</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of SMTP connector requests, grouped by automatic intervals (要求: SMTP Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of SMTP connector requests, grouped by automatic intervals (応答時間: SMTP Connector の要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of SMTP connector requests failures, grouped by automatic intervals (失敗: SMTP Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web サービス</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests: Average number of Web Services connector requests, grouped by automatic intervals (要求: Web Services Connector の平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of Web Services connector requests, grouped by automatic intervals (応答時間: Web Services Connector の要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of Web Services connector requests failures, grouped by automatic intervals (失敗: Web Services Connector の平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Other (その他)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コネクタ種別「Other」 (その他) は、このテーブルで指定されていないすべてのコネクタです。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Requests: Average number of requests of connectors of type Other, grouped by automatic intervals (要求: その他種別のコネクタの平均要求数、自動期間でグループ化)</p>
</li>
<li>
<p>Response Time: Average response time of requests of connectors of type Other, grouped by automatic intervals (応答時間: その他種別のコネクタの要求に対する平均応答時間、自動期間でグループ化)</p>
</li>
<li>
<p>Failures: Average number of request failures of other types of connectors, grouped by automatic intervals (失敗: その他種別のコネクタの平均要求失敗数、自動期間でグループ化)</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#コネクタ監視へのアクセス)コネクタ監視へのアクセス

1. [Anypoint Monitoring コンテンツへのアクセス権限](https://docs.mulesoft.com/jp/monitoring/am-permissions)​を持つユーザーアカウントを使用して Anypoint Platform にログインします。
2. **\[Anypoint Monitoring\]**​ に移動します。
3. 環境とリソース名を選択し、​**\[View (表示)\]**​ をクリックします。  
    パフォーマンス情報を表示するには、選択したリソースにサポート対象のコネクタがデータと一緒に含まれている必要があります。
4. **\[Built-in dashboards (組み込みダッシュボード)\]**​ ページで、​**\[Connectors (コネクタ)\]**​ をクリックします。  
    **\[Connectors (コネクタ)\]**​ タブが表示されない場合は、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあることと、選択したアプリケーションがサポート対象バージョンの Mule で実行されていることを確認してください。  
    **\[Connectors (コネクタ)\]**​ ページには、コネクタのメトリクスが表示されます。