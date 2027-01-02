---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef18a02b0f2e995c8dbed53039c3192f752fa77f6fd8127d22f70f263127661d
title: 組み込み Mule アプリケーションダッシュボードの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/app-dashboards.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/app-dashboards
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1570e8227bdf9c73a3ca9089b60173803e0ac20bf7ff8e34c00e1ed8f8adaa37
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# 組み込み Mule アプリケーションダッシュボードの使用

組み込みダッシュボードでは、画面上部にアプリケーションに関するデプロイメント情報が表示され、さまざまなグラフにアクセスできます。

組み込みダッシュボードのグラフとテーブルでは、アプリケーションメトリクスを含む、多くのメトリクスがサポートされます。​**\[Overview (概要)\]**​ タブには、全体的な測定基準が表示されます。​[その他のタブ](#built-in-charts-app)​には、より詳細なアプリケーションメトリクスが表示されます。

メモリの数量を変換するときに、Anypoint Monitoring では 2 の累乗 (​_MiB_​) ではなく 10 の累乗 (​_MB_​) を使用してメトリクス値を反映します。

## [](#anypoint-monitoring-でメトリクスを収集する方法)Anypoint Monitoring でメトリクスを収集する方法

Anypoint Monitoring エージェントは 1 分ごとにメトリクスを収集して集計するため、1 分がデプロイメントのダッシュボードで調査できる可能な最短の増分時間単位です。メトリクスの収集は任意の分のランダムな秒に開始され、以降の分の同じ秒に繰り返されます。たとえば、エージェントがメトリクスを 12:00:15 に収集すると、12:01:15、12:02:15、以降同様の時間にメトリクスを再度収集します。

Mule アプリケーション内では、コネクタへのコールのメトリクスとコネクタからのコールのメトリクスでは、開始秒が異なります。たとえば、ポート 8080 へのインバウンドコールのメトリクスが 12:00:45、12:01:45、12:02:45 に収集され、エンドポイントへのアウトバウンドコールのメトリクスが 12:00:23、12:01:23、12:02:23 に収集される場合があります。 インバウンドコールのメトリクスの収集は、アウトバウンドコールのメトリクスとは、1 分間の異なる秒に実行されるため、任意の 1 分に報告されるインバウンドコールの合計数とアウトバウンドコールの合計数が異なる可能性があります。たとえば、アプリケーション A で 12:05 に 10 個のアウトバウンドコールが報告された場合、アプリケーション B では、対応するインバウンドコールの合計数が 12:04 と 12:05 の時間枠間または 12:05 と 12:06 の時間枠間で分割されて報告される可能性があります (つまり、12:04 に 4 個のコール、12:05 に 6 個のコール (合計で 10 個のコール) が報告される可能性があります)。

## [](#mule-runtime-engine-のサポート対象バージョン)Mule Runtime Engine のサポート対象バージョン

サポート対象の Mule Runtime バージョンで Mule アプリケーションを実行します。サポート対象のバージョンについては、[Mule Runtime Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb)を参照してください。

## [](#anypoint-monitoring-メトリクスおよび-cloudwatch)Anypoint Monitoring メトリクスおよび Cloudwatch

Anypoint Monitoring は、Anypoint Runtime Manager で Cloudwatch を使用しても収集されるいくつかのメトリクスを収集します。Anypoint Monitoring には、1 分間隔で集計されたデータが表示されます。また、データが収集されるタイミングによっては、Cloudwatch に表示されるデータとは一致しない可能性があります。

## [](#view-dashboard)組み込みダッシュボードの表示

組み込みダッシュボードとカスタムダッシュボードを Anypoint Monitoring から使用できます。組み込みダッシュボードとカスタムダッシュボードのどちらでも、CloudHub とハイブリッド対象にデプロイされたアプリケーションのアプリケーションメトリクスを表示できます。

1. [Anypoint Monitoring コンテンツへのアクセス権限](https://docs.mulesoft.com/jp/monitoring/am-permissions)​を持つユーザーアカウントを使用して Anypoint Platform にログインします。
2. **\[Anypoint Monitoring\]**​ に移動します。
3. サイドバーから、​**\[Built-in dashboards (組み込みダッシュボード)\]**​ をクリックします。
4. アプリケーションまたは API の ​**\[Environment (環境)\]**​ と ​**\[Resource name (リソース名)\]**​ を選択して、対応するダッシュボードを表示します。
5. **\[View (表示)\]**​ をクリックします。  
    アプリケーションまたは API の組み込みダッシュボードが表示されます。
6. 別のリソースのダッシュボードに切り替えるには、画面上部にある組み込みダッシュボードセレクターをクリックします。
    
    ![組み込みダッシュボードセレクター](/mulesoft/current/ja-jp/monitoring/_images/builtin-dashboard-selection-interaction.png)

組み込みダッシュボードとログにはデータが事前入力されて表示されるため、設定は不要です。

組み込みダッシュボードでは、さまざまなページにさまざまな種類のチャートが表示されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">組み込みダッシュボード</th>
<th class="tableblock halign-left valign-top">チャート</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#overview-charts">概要</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Mule Messages (Mule メッセージ)</p>
</li>
<li>
<p>Average Response Time (平均応答時間)</p>
</li>
<li>
<p>Errors (エラー)</p>
</li>
<li>
<p>Inbound - Total Requests by Response Type (インバウンド - 応答種別ごとの合計要求数)</p>
</li>
<li>
<p>Inbound - Average Response Time (インバウンド - 平均応答時間)</p>
</li>
<li>
<p>Outbound - Total Requests by Response Type (アウトバウンド - 応答種別ごとの合計要求数)</p>
</li>
<li>
<p>Outbound - Average Response Time (アウトバウンド - 平均応答時間)</p>
</li>
<li>
<p>JVM - CPU % Utilization (JVM - CPU 使用率)</p>
</li>
<li>
<p>JVM - Heap Used (JVM - ヒープ使用済み)</p>
</li>
<li>
<p>JVM - Thread Count (JVM - スレッド数)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#inbound-charts">Inbound (インバウンド)</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Inbound - Total Requests by Response Type (インバウンド - 応答種別ごとの合計要求数)</p>
</li>
<li>
<p>Inbound - Average Response Time (インバウンド - 平均応答時間)</p>
</li>
<li>
<p>Inbound - Response Time by HTTP Endpoint (インバウンド - HTTP エンドポイント別応答時間)</p>
</li>
<li>
<p>Inbound - Total Requests by Endpoint (インバウンド - エンドポイント別合計要求数)</p>
</li>
<li>
<p>Inbound - Response Time (インバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)</p>
</li>
<li>
<p>Inbound - Total Failed Requests (インバウンド - 合計失敗要求数)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>次のチャートは、Unified Agent を使用していて、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Inbound - Protocols (インバウンド - プロトコル)</p>
</li>
<li>
<p>Inbound - HTTP Endpoints (インバウンド - HTTP エンドポイント)</p>
</li>
<li>
<p>Inbound - Maximum Response Time (インバウンド - 最大応答時間)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#outbound-charts">Outbound</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Outbound - Total Requests by Response Type (アウトバウンド - 応答種別ごとの合計要求数)</p>
</li>
<li>
<p>Outbound - Average Response Time (アウトバウンド - 平均応答時間)</p>
</li>
<li>
<p>Outbound - Average Response Time by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別平均応答時間)</p>
</li>
<li>
<p>Outbound - Total Requests by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別合計要求数)</p>
</li>
<li>
<p>Outbound - Response Time (アウトバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)</p>
</li>
<li>
<p>Outbound - Total Failed Requests (アウトバウンド - 合計失敗要求数)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>次のチャートは、Unified Agent を使用していて、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Outbound - HTTP Ports (アウトバウンド - HTTP ポート)</p>
</li>
<li>
<p>Outbound - Operations (アウトバウンド - 操作数)</p>
</li>
<li>
<p>Outbound - HTTP Protocols (アウトバウンド - HTTP プロトコル)</p>
</li>
<li>
<p>Outbound - Endpoints (アウトバウンド - エンドポイント)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#flows-charts">フロー</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のチャートは、Unified Agent を使用していて、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Inbound - Response Time by Flow (インバウンド - フロー別応答時間)</p>
</li>
<li>
<p>Outbound - Response Time by Flow (アウトバウンド - フロー別応答時間)</p>
</li>
<li>
<p>Inbound - Requests by Flow (インバウンド - フロー別要求数)</p>
</li>
<li>
<p>Outbound - Requests by Flow (アウトバウンド - フロー別要求数)</p>
</li>
<li>
<p>Failures by Flow (フロー別失敗数)</p>
</li>
<li>
<p>Inbound - Slow Requests by Flow (インバウンド - フロー別低速要求数)</p>
</li>
<li>
<p>Outbound - Slow Requests by Flow (アウトバウンド - フロー別低速要求数)</p>
</li>
<li>
<p>Inbound - Response Time by Flow (インバウンド - フロー別応答時間)</p>
</li>
<li>
<p>Outbound - Response Time by Flow (アウトバウンド - フロー別応答時間)</p>
</li>
<li>
<p>Inbound - Requests by Flow (インバウンド - フロー別要求数)</p>
</li>
<li>
<p>Outbound - Requests by Flow (アウトバウンド - フロー別要求数)</p>
</li>
<li>
<p>Failures by Flow (フロー別失敗数)</p>
</li>
<li>
<p>Inbound - Slow Requests by Flow (インバウンド - フロー別低速要求数)</p>
</li>
<li>
<p>Outbound - Slow Requests by Flow (アウトバウンド - フロー別低速要求数)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><strong>[Flows (フロー)]</strong>​ タブが表示されない場合、Unified Agent を使用していて、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあることを確認してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#connectors-charts">コネクタ</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Connector Message Volume (コネクタメッセージ量)</p>
</li>
<li>
<p>Response Time by Connector (コネクタ別応答時間)</p>
</li>
<li>
<p>Salesforce Requests (Salesforce 要求数)</p>
</li>
<li>
<p>Salesforce Response Time (Salesforce 応答時間)</p>
</li>
<li>
<p>Salesforce Failures (Salesforce 失敗数)</p>
</li>
<li>
<p>Database Requests (データベース要求数)</p>
</li>
<li>
<p>Database Response Time (データベース応答時間)</p>
</li>
<li>
<p>Database Failures (データベース失敗数)</p>
</li>
<li>
<p>HTTP Requests (HTTP 要求数)</p>
</li>
<li>
<p>HTTP Response Time (HTTP 応答時間)</p>
</li>
<li>
<p>HTTP Failures (HTTP 失敗数)</p>
</li>
<li>
<p>Web Services Requests (Web サービス要求数)</p>
</li>
<li>
<p>Web Services Response Time (Web サービス応答時間)</p>
</li>
<li>
<p>Web Services Failures (Web サービス失敗数)</p>
</li>
<li>
<p>FTP Requests (FTP 要求数)</p>
</li>
<li>
<p>FTP Response Time (FTP 応答時間)</p>
</li>
<li>
<p>FTP Failures (FTP 失敗数)</p>
</li>
<li>
<p>SFTP Requests (SFTP 要求数)</p>
</li>
<li>
<p>SFTP Response Time (SFTP 応答時間)</p>
</li>
<li>
<p>SFTP Failures (SFTP 失敗数)</p>
</li>
<li>
<p>SMTP Requests (SMTP 要求数)</p>
</li>
<li>
<p>SMTP Response Time (SMTP 応答時間)</p>
</li>
<li>
<p>SMTP Failures (SMTP 失敗数)</p>
</li>
<li>
<p>Object Store Requests (Object Store 要求数)</p>
</li>
<li>
<p>Object Store Response Time (Object Store 応答時間)</p>
</li>
<li>
<p>Object Store Failures (Object Store 失敗数)</p>
</li>
<li>
<p>Anypoint MQ Operations - Inbound (Anypoint MQ 操作数 - インバウンド)</p>
</li>
<li>
<p>Anypoint MQ Response Time - Inbound (Anypoint MQ 応答時間 - インバウンド)</p>
</li>
<li>
<p>Anypoint MQ Failures - Inbound (Anypoint MQ 失敗数 - インバウンド)</p>
</li>
<li>
<p>Anypoint MQ Operations - Outbound (Anypoint MQ 操作数 - アウトバウンド)</p>
</li>
<li>
<p>Anypoint MQ Response Time - Outbound (Anypoint MQ 応答時間 - アウトバウンド)</p>
</li>
<li>
<p>Anypoint MQ Failures - Outbound (Anypoint MQ 失敗数 - アウトバウンド)</p>
</li>
<li>
<p>Other Connector Requests (他のコネクタ要求数)</p>
</li>
<li>
<p>Other Connector Response Time (他のコネクタ応答時間)</p>
</li>
<li>
<p>Other Connector Failures (他のコネクタ失敗数)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><strong>[Connectors (コネクタ)]</strong>​ タブが表示されない場合は、次を確認してください。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあること。</p>
</li>
<li>
<p>選択したアプリケーションがサーバー、サーバーグループ、またはクラスターにデプロイされたハイブリッドアプリケーションであること。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>詳細は、​<a href="https://docs.mulesoft.com/jp/monitoring/monitor-connectors" class="xref page">「コネクタの監視」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#performance-charts">パフォーマンス</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Mule Messages (Mule メッセージ)</p>
</li>
<li>
<p>Average Response Time (平均応答時間)</p>
</li>
<li>
<p>Inbound - Average Response Time (インバウンド - 平均応答時間)</p>
</li>
<li>
<p>Inbound - Response Time by HTTP Endpoint (インバウンド - HTTP エンドポイント別応答時間)</p>
</li>
<li>
<p>Inbound - Response Time (インバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)</p>
</li>
<li>
<p>Outbound - Average Response Time (アウトバウンド - 平均応答時間)</p>
</li>
<li>
<p>Outbound - Response Time by Endpoint (アウトバウンド - エンドポイント別応答時間)</p>
</li>
<li>
<p>Outbound - Response Time (アウトバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#failures-charts">Failures (失敗)</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Errors (エラー)</p>
</li>
<li>
<p>Inbound - Total Failed Requests (インバウンド - 合計失敗要求数)</p>
</li>
<li>
<p>Outbound Total Failed Requests (アウトバウンド合計失敗要求数)</p>
</li>
<li>
<p>Inbound - Total Requests by Response Type (インバウンド - 応答種別ごとの合計要求数)</p>
</li>
<li>
<p>Outbound - Total Requests by Response Type (アウトバウンド - 応答種別ごとの合計要求数)</p>
</li>
<li>
<p>Inbound - Failure Response Time by Endpoint (インバウンド - エンドポイント別失敗応答時間)</p>
</li>
<li>
<p>Inbound - Total Failed Requests by Endpoint (インバウンド - エンドポイント別合計失敗要求数)</p>
</li>
<li>
<p>Outbound - Failure Response Time by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別失敗応答時間)</p>
</li>
<li>
<p>Outbound - Total Failed Requests by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別合計失敗要求数)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#jvm-charts">JVM</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Old Gen GC Count (旧世代の GC 数)</p>
</li>
<li>
<p>Old Gen GC Time (旧世代 GC 時間)</p>
</li>
<li>
<p>Young Gen GC Count (新世代 GC 数)</p>
</li>
<li>
<p>Young Gen GC Time (新世代 GC 時間)</p>
</li>
<li>
<p>Classes (クラス) (Loaded (ロード済み)、Loaded Total (ロード済み合計)、Unloaded (アンロード済み))</p>
</li>
<li>
<p>Heap (ヒープ) (Committed (コミット済み)、Used (使用済み))</p>
</li>
<li>
<p>Thread Count (スレッド数)</p>
</li>
<li>
<p>JVM Uptime (JVM アップタイム)</p>
</li>
<li>
<p>Eden Space (Eden 領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))</p>
</li>
<li>
<p>Survivor Space graphs (Survivor 領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))</p>
</li>
<li>
<p>Metaspace (メタ領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))</p>
</li>
<li>
<p>Code Cache (コードキャッシュ) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))</p>
</li>
<li>
<p>Compressed Class Space (圧縮クラス領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))</p>
</li>
<li>
<p>Old Gen Mem (旧世代メモリ) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>次のチャートは、Unified Agent を使用していて、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Committed Virtual Memory (コミット済み仮想メモリ)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#infrastructure-charts">Infrastructure (インフラストラクチャ)</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>JVM - CPU % Utilization (JVM - CPU 使用率)</p>
</li>
<li>
<p>JVM - Heap Used (JVM - ヒープ使用済み)</p>
</li>
<li>
<p>Total System Processors (総システムプロセッサー)</p>
</li>
<li>
<p>System Memory (システムメモリ)</p>
</li>
<li>
<p>JVM Thread Count (JVM スレッド数)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>次のチャートは、Unified Agent を使用していて、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>System CPU % Utilization (システム CPU 使用率)</p>
</li>
<li>
<p>JVM CPU Time (JVM CPU 時間)</p>
</li>
<li>
<p>Operating System Swap Space (オペレーティングシステムスワップ領域)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#custom-metrics-charts">カスタムメトリクス</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Custom metrics (カスタムメトリクス)]</strong>​ タブは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあり、選択したアプリケーションが Mule のサポートされているバージョンで実行されている場合にのみ表示されます。​<a href="https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector" class="xref page">「Anypoint Custom Metrics Connector」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#application-network">アプリケーションネットワーク</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Application Network (アプリケーションネットワーク)]</strong>​ タブのチャートには、選択したアプリケーションの​<a href="https://docs.mulesoft.com/visualizer/troubleshooting-visualization" class="xref page">トラブルシューティング視覚化</a>​が表示されます。
<strong>[Application Network (アプリケーションネットワーク)]</strong>​ タブは、次の場合にのみ表示されます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合。</p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/visualizer/" class="xref page">Anypoint Visualizer</a>​ がセットアップ済みである場合。</p>
</li>
<li>
<p>選択したアプリケーションが Mule のサポートされているバージョンで実行されている場合。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#チャートのリファレンス)チャートのリファレンス

Anypoint Monitoring には、次の組み込みダッシュボードのチャートが用意されています。

- [\[Overview\]](#Overview)
- [Inbound (インバウンド)](#inbound-charts)
- [Outbound](#outbound-charts)
- [フロー](#flows-charts)
- [コネクタ](#connectors-charts)
- [パフォーマンス](#performance-charts)
- [Failures (失敗)](#failures-charts)
- [JVM](#jvm-charts)
- [Infrastructure (インフラストラクチャ)](#infrastructure-charts)
- [カスタムメトリクス](#custom-metrics-charts)

### [](#overview-charts)概要

**\[Overview (概要)\]**​ ダッシュボードには以下のチャートが表示されます。

Mule Messages (Mule メッセージ)

正常に処理された Mule メッセージの総数。

Average Response Time (平均応答時間)

Mule アプリケーションで Mule メッセージを処理する平均時間。

Errors (エラー)

Mule アプリケーションでの Mule メッセージの処理によるエラーの数。

Inbound - Total Requests by Response Type (インバウンド - 応答種別ごとの合計要求数)

応答種別でグループ化されたインバウンド要求数の合計。応答は、​`OK`​ または ​`Failed`​ です。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Inbound - Average Response Time (インバウンド - 平均応答時間)

インバウンド要求に対する平均応答時間。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Outbound - Total Requests by Response Type (アウトバウンド - 応答種別ごとの合計要求数)

応答種別でグループ化されたアウトバウンド要求数の合計。応答は、​`OK`​ または ​`Failed`​ です。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Outbound - Average Response Time (アウトバウンド - 平均応答時間)

アウトバウンド要求に対する平均応答時間。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

JVM - CPU % Utilization (JVM - CPU 使用率)

ワーカー別にグループ化された、JVM による CPU の平均使用率。このチャートで使用される JVM は、Mule JVM プロセスです。CPU 使用率の計算は、Mule がデプロイされている物理サーバーに関連します。たとえば、RTF のリソース使用量は、ポッドの CPU の最大割り当てではなく、サーバー全体に対する JVM の使用量になります。

JVM - Heap Used (JVM - ヒープ使用済み)

ワーカー別にグループ化された、JVM によるヒープメモリの平均使用量。このチャートで使用される JVM は、Mule JVM プロセスです。

JVM - Thread Count (JVM - スレッド数)

ワーカー別にグループ化された、JVM のスレッドの平均数。このチャートで使用される JVM は、Mule JVM プロセスです。

### [](#inbound-charts)Inbound (インバウンド)

インバウンドメトリクスは 24 時間保持されます。 **\[Inbound (インバウンド)\]**​ ダッシュボードには以下のチャートが表示されます。

Inbound - Total Requests by Response Type (インバウンド - 応答種別ごとの合計要求数)

応答種別でグループ化されたインバウンド要求数の合計。応答は、​`OK`​ または ​`Failed`​ です。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Inbound - Average Response Time (インバウンド - 平均応答時間)

インバウンド要求に対する平均応答時間。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Inbound - Response Time by HTTP Endpoint (インバウンド - HTTP エンドポイント別応答時間)

エンドポイント別にグループ化された平均、最大、最小、合計応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Inbound - Total Requests by Endpoint (インバウンド - エンドポイント別合計要求数)

選択された時間範囲における、エンドポイント別にグループ化されたインバウンド要求数の合計。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Inbound - Response Time (インバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)

インバウンド要求に対する平均応答時間 (99、90、75、50 パーセンタイル)。これらのメトリクスの単位はミリ秒 (ms) です。

Inbound - Total Failed Requests (インバウンド - 合計失敗要求数)

応答種別でグループ化された失敗インバウンド要求数の合計。

Inbound - Total Slow Requests by Endpoint (インバウンド - エンドポイント別合計低速要求数)

エンドポイント別にグループ化された、応答時間が 1 秒を超えるインバウンド要求数の合計。応答時間が 1000 ms を超える合計コール数。

Inbound - Maximum Response Time (インバウンド - 最大応答時間)

エンドポイント別にグループ化された最大応答時間。

このメトリクスは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

Inbound - Protocols (インバウンド - プロトコル)

プロトコル別にグループ化されたインバウンド要求数の合計。

このメトリクスは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

Inbound - HTTP Endpoints (インバウンド - HTTP エンドポイント)

リモートホスト (エンドポイント) 別にグループ化されたインバウンド要求数の合計。

このメトリクスは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

### [](#outbound-charts)Outbound

**\[Outbound (アウトバウンド)\]**​ ダッシュボードには以下のチャートが表示されます。

Outbound - Total Requests by Response Type (アウトバウンド - 応答種別ごとの合計要求数)

応答種別でグループ化されたアウトバウンド要求数の合計。応答は、​`OK`​ または ​`Failed`​ です。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Outbound - Average Response Time (アウトバウンド - 平均応答時間)

アプリケーション別にグループ化された、アウトバウンド要求に対する平均応答時間。Mule アプリケーションに複数のコネクタ種別がある場合、すべての種別がこのメトリクスに含まれます。

Outbound - Response Time by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別応答時間)

エンドポイント別にグループ化された平均、最大、最小、合計応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Outbound - Total Requests by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別合計要求数)

選択された時間範囲における、エンドポイント別にグループ化されたアウトバウンド要求数の合計。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Outbound - Response Time (アウトバウンド - 応答時間) (99、90、75、50 パーセンタイル)

アプリケーション別にグループ化された、アウトバウンド要求に対する平均応答時間 (99、90、75、50 パーセンタイル)。これらのメトリクスの単位はミリ秒 (ms) です。

Outbound - Total Failed Requests (アウトバウンド - 合計失敗要求数)

応答種別でグループ化された失敗アウトバウンド要求数の合計。

Outbound - HTTP Ports (アウトバウンド - HTTP ポート)

リモートポート別にグループ化されたアウトバウンド要求数の合計。

Outbound - Operations (アウトバウンド - 操作数)

操作別にグループ化された推定アウトバウンド要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Outbound - HTTP Protocols (アウトバウンド - HTTP プロトコル)

選択された時間範囲における、プロトコル別にグループ化されたアウトバウンド要求数の合計。

Outbound - Endpoints (アウトバウンド - エンドポイント)

選択された時間範囲における、リモートホスト (エンドポイント) 別にグループ化されたアウトバウンド要求数の合計。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

### [](#flows-charts)フロー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能を使用するには、Advanced または Titanium サブスクリプションが必要です。"></span> 使用可能状況: <a href="https://docs.mulesoft.com/jp/monitoring/#billing" class="xref page">Advanced および Titanium 層のみ</a></p></td>
</tr>
</tbody>
</table>

Inbound - Response Time by Flow (インバウンド - フロー別応答時間)

フロー別にグループ化された平均インバウンド応答時間。

Outbound - Response Time by Flow (アウトバウンド - フロー別応答時間)

フロー別にグループ化された平均アウトバウンド応答時間。

Inbound - Requests by Flow (インバウンド - フロー別要求数)

フロー別にグループ化されたインバウンド要求数の合計。

Outbound - Requests by Flow (アウトバウンド - フロー別要求数)

フロー別にグループ化されたアウトバウンド要求数の合計。

Failures by Flow (フロー別失敗数)

フロー別にグループ化された失敗インバウンド要求数の合計。

Inbound - Slow Requests by Flow (インバウンド - フロー別低速要求数)

フロー別にグループ化された、応答時間が 1000 ms を超えるインバウンド要求数の合計。セルの色は、以下のしきい値に応じて変わります。

- 応答時間が 300 ms 未満の場合は緑色
- 応答時間が 300 ms ～ 600 ms の場合は黄色
- 応答時間が 600 ms 以上の場合は赤色

Outbound - Slow Requests by Flow (アウトバウンド - フロー別低速要求数)

フロー別にグループ化された、応答時間が 1000 ms を超えるアウトバウンド要求数の合計。セルの色は、以下のしきい値に応じて変わります。

- 応答時間が 300 ms 未満の場合は緑色
- 応答時間が 300 ms ～ 600 ms の場合は黄色
- 応答時間が 600 ms 以上の場合は赤色

Inbound - Response Time by Flow (インバウンド - フロー別応答時間)

フロー別にグループ化された平均、最小、最大インバウンド応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Outbound - Response Time by Flow (アウトバウンド - フロー別応答時間)

フロー別にグループ化された平均、最小、最大アウトバウンド応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Inbound - Requests by Flow (インバウンド - フロー別要求数)

フロー別にグループ化されたインバウンド要求数の合計。

Outbound - Requests by Flow (アウトバウンド - フロー別要求数)

フロー別にグループ化されたアウトバウンド要求数の合計。

Failures by Flow (フロー別失敗数)

フロー別にグループ化されたインバウンドの失敗要求数の合計。

Inbound - Slow Requests by Flow (インバウンド - フロー別低速要求数)

フロー別にグループ化された、応答時間が 1000 ms を超えるインバウンド要求数の合計。

Outbound - Slow Requests by Flow (アウトバウンド - フロー別低速要求数)

フロー別にグループ化された、応答時間が 1000 ms を超えるアウトバウンド要求数の合計。

### [](#connectors-charts)コネクタ

**\[Connectors (コネクタ)\]**​ タブが表示されない場合は、次を確認してください。

- Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあること。
- 選択したアプリケーションがサーバー、サーバーグループ、またはクラスターにデプロイされたハイブリッドアプリケーションであること。

詳細は、​[「コネクタの監視」](https://docs.mulesoft.com/jp/monitoring/monitor-connectors)​を参照してください。

**\[Connectors (コネクタ)\]**​ ダッシュボードには以下のチャートが表示されます。

Connector Message Volume (コネクタメッセージ量)

コネクタ種別でグループ化されたアウトバウンド要求数。

Response Time by Connector (コネクタ別応答時間)

コネクタ種別でグループ化された平均アウトバウンド応答時間。

Salesforce Requests (Salesforce 要求数)

発生頻度が上位の操作別にグループ化された Salesforce 用 Anypoint Connector (Salesforce Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Salesforce Response Time (Salesforce 応答時間)

Salesforce 用 Anypoint Connector (Salesforce Connector) の要求に対する平均応答時間。

Salesforce Failures (Salesforce 失敗数)

発生頻度が上位の操作別にグループ化された Salesforce 用 Anypoint Connector (Salesforce Connector) の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Database Requests (データベース要求数)

発生頻度が上位の操作別にグループ化されたデータベース用 Anypoint Connector (Database Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Database Response Time (データベース応答時間)

データベース用 Anypoint Connector (Database Connector) の要求に対する平均応答時間。

Database Failures (データベース失敗数)

発生頻度が上位の操作別にグループ化されたデータベース用 Anypoint Connector (Database Connector) の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

HTTP Requests (HTTP 要求数)

発生頻度が上位の操作別にグループ化された HTTP 用 Anypoint Connector (HTTP Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

HTTP Response Time (HTTP 応答時間)

HTTP 用 Anypoint Connector (HTTP Connector) の要求に対する平均応答時間。

HTTP Failures (HTTP 失敗数)

発生頻度が上位の操作別にグループ化された HTTP 用 Anypoint Connector (HTTP Connector) の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Web Services Requests (Web サービス要求数)

発生頻度が上位の操作別にグループ化された Web サービスコンシューマー用 Anypoint Connector (Web Service Consumer Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Web Services Response Time (Web サービス応答時間)

Web サービスコンシューマー用 Anypoint Connector (Web Service Consumer Connector) の平均要求失敗数。

Web Services Failures (Web サービス失敗数)

コネクタ種別でグループ化された、Web サービスコンシューマー用 Anypoint Connector (Web Service Consumer Connector) の要求に対する平均応答時間。

FTP Requests (FTP 要求数)

発生頻度が上位の操作別にグループ化された FTP 用 Anypoint Connector (FTP Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

FTP Response Time (FTP 応答時間)

FTP 用 Anypoint Connector (FTP Connector) の要求に対する平均応答時間。

FTP Failures (FTP 失敗数)

発生頻度が上位の操作別にグループ化された FTP 用 Anypoint Connector (FTP Connector) の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

SFTP Requests (SFTP 要求数)

発生頻度が上位の操作別にグループ化された SFTP 用 Anypoint Connector (SFTP Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

SFTP Response Time (SFTP 応答時間)

SFTP 用 Anypoint Connector (SFTP Connector) の要求に対する平均応答時間。

SFTP Failures (SFTP 失敗数)

発生頻度が上位の操作別にグループ化された SFTP 用 Anypoint Connector (SFTP Connector) の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

SMTP Requests (SMTP 要求数)

発生頻度が上位の操作別にグループ化されたメール用 Anypoint Connector (Email Connector) の平均要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

SMTP Response Time (SMTP 応答時間)

メール用 Anypoint Connector (Email Connector) の要求に対する平均応答時間。

SMTP Failures (SMTP 失敗数)

発生頻度が上位の操作別にグループ化されたメール用 Anypoint Connector (Email Connector) の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Object Store Requests (Object Store 要求数)

操作でグループ化された Object Store Connector の平均要求失敗数。

Object Store Response Time (Object Store 応答時間)

操作でグループ化された Object Store Connector の要求に対する平均応答時間。

Object Store Failures (Object Store 失敗数)

発生頻度が上位の操作別にグループ化された Object Store Connector の平均要求失敗数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Anypoint MQ Operations - Inbound (Anypoint MQ 操作数 - インバウンド)

操作でグループ化された Anypoint MQ Connector の平均インバウンド要求数。

Anypoint MQ Response Time - Inbound (Anypoint MQ 応答時間 - インバウンド)

操作でグループ化された Anypoint MQ Connector のインバウンド要求に対する平均応答時間。

Anypoint MQ Failures - Inbound (Anypoint MQ 失敗数 - インバウンド)

発生頻度が上位の操作別にグループ化された Anypoint MQ Connector 種別のコネクタの平均インバウンド要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Anypoint MQ Operations - Outbound (Anypoint MQ 操作数 - アウトバウンド)

操作でグループ化された Anypoint MQ Connector の平均アウトバウンド要求数。

Anypoint MQ Response Time - Outbound (Anypoint MQ 応答時間 - アウトバウンド)

操作でグループ化された Anypoint MQ Connector のアウトバウンド要求失敗に対する平均応答時間。

Anypoint MQ Failures - Outbound (Anypoint MQ 失敗数 - アウトバウンド)

発生頻度が上位の操作別にグループ化された Anypoint MQ Connector 種別のコネクタの平均アウトバウンド要求数。どの操作が表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。

Other Connector Requests (他のコネクタ要求数)

`[other (その他)]`​ 種別のコネクタの平均要求数。

Other Connector Response Time (他のコネクタ応答時間)

`[other (その他)]`​ 種別のコネクタの要求に対する平均応答時間。

Other Connector Failures (他のコネクタ失敗数)

`[other (その他)]`​ 種別のコネクタの平均要求失敗数。

### [](#performance-charts)パフォーマンス

**\[Performance (パフォーマンス)\]**​ ダッシュボードには以下のチャートが表示されます。

Mule Messages (Mule メッセージ)

自動期間でグループ化された、ランタイムで処理された Mule メッセージの数。

Average Response Time (平均応答時間)

Mule アプリケーションで Mule メッセージを処理する平均時間。

Inbound - Average Response Time (インバウンド - 平均応答時間)

インバウンド要求に対する平均応答時間。

Inbound - Response Time by Endpoint (インバウンド - エンドポイント別応答時間)

発生頻度が上位のエンドポイント別にグループ化された平均、最大、最小応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。セルの色は、以下のしきい値に応じて変わります。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Inbound - Response Time (インバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)

アプリケーション別にグループ化された、インバウンド要求に対する応答時間 (99、90、75、50 パーセンタイル)。

Outbound - Average Response Time (アウトバウンド - 平均応答時間)

アウトバウンド要求に対する平均応答時間。

Outbound - Response Time by Endpoint (アウトバウンド - エンドポイント別応答時間)

エンドポイント別にグループ化された平均、最大、最小応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。セルの色は、以下のしきい値に応じて変わります。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Outbound - Response Time (アウトバウンド - 応答時間) グラフ (99、90、75、50 パーセンタイル)

アウトバウンド要求に対する応答時間 (99、90、75、50 パーセンタイル)。

### [](#failures-charts)Failures (失敗)

_インバウンドの失敗要求_​は、Mule フローに例外がある場合に発生します。Mule 3 バージョンでは、これらの要求で 400 エラーと 500 エラーが発生します。

_アウトバウンドの失敗要求_​は、アウトバウンドコネクタが呼び出されて例外が発生したときに発生します。これらの例外で、400 状況コードと 500 状況コードが発生します。アウトバウンドの失敗要求は、他の種類の例外で表示される場合もあります。

**\[Failures (失敗)\]**​ ダッシュボードには以下のチャートが表示されます。

Errors (エラー)

Mule アプリケーションでの Mule メッセージの処理によるエラーの数。

Inbound - Total Failed Requests (インバウンド - 合計失敗要求数)

指定期間における失敗インバウンド要求数の合計。

Outbound - Total Failed Requests (アウトバウンド - 合計失敗要求数)

指定期間における失敗アウトバウンド要求数の合計。

Inbound - Total Requests by Response Type (インバウンド - 応答種別ごとの合計要求数)

応答種別と自動期間でグループ化されたインバウンド要求数の合計。

Outbound - Total Requests by Response Type (アウトバウンド - 応答種別ごとの合計要求数)

応答種別と自動期間でグループ化されたインバウンド要求数の合計。

Inbound - Failure Response Time by Endpoint (インバウンド - エンドポイント別失敗応答時間)

エンドポイント別にグループ化された、失敗インバウンド要求に対する平均、最大、最小応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。セルの色は、以下のしきい値に応じて変わります。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Inbound - Total Failed Requests by Endpoint (インバウンド - エンドポイント別合計失敗要求数)

エンドポイント別にグループ化された失敗インバウンド要求数の合計。

Outbound - Failure Response Time by HTTP endpoint (アウトバウンド - HTTP エンドポイント別失敗応答時間)

エンドポイント別にグループ化された、失敗アウトバウンド要求に対する平均、最大、最小応答時間。Anypoint Monitoring は、1 分間に収集されたデータの平均を使用して、最小および最大応答時間を計算します。どのエンドポイントが表示されるのかについての詳細は、​[エンドポイントと操作のデータ収集](#endpoint-operation-metrics)​に関するセクションを参照してください。セルの色は、以下のしきい値に応じて変わります。

- Average (平均): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。
- Maximum (最大): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 500 ms の場合は黄色、応答時間が 500 ms 以上の場合は赤色。
- Minimum (最小): 応答時間が 300 ms 未満の場合は緑色、応答時間が 300 ms ～ 600 ms の場合は黄色、応答時間が 600 ms 以上場合は赤色。

Outbound - Total Failed Requests by HTTP Endpoint (アウトバウンド - HTTP エンドポイント別合計失敗要求数)

エンドポイント別にグループ化された失敗アウトバウンド要求数の合計。

### [](#jvm-charts)JVM

Anypoint Monitoring は、システム CPU ではなく JVM CPU に基づいて JVM メトリクスを収集します。そのため、Cloudwatch レポートに表示される CPU メトリクスは、Anypoint Monitoring の JVM メトリクスよりも高くなります。

**\[JVM\]**​ ダッシュボードには以下のチャートが表示されます。

Old Gen GC Count (旧世代の GC 数)

ワーカー別にグループ化された JVM 旧世代ガベージコレクション (GC) 発生総数。

Old Gen GC Time (旧世代 GC 時間)

ワーカー別にグループ化された JVM 旧世代ガベージコレクション (GC) 累積経過時間の概算。

Young Gen GC Count (新世代 GC 数)

ワーカー別にグループ化された JVM 新世代ガベージコレクション (GC) 総数。

Young Gen GC Time (新世代 GC 時間)

ワーカー別にグループ化された JVM 新世代ガベージコレクション (GC) 累積経過時間の概算。

Classes Loaded (クラスロード済み)

ワーカー別にグループ化された総ロード済みクラス数。

Classes Loaded Total (クラスロード済み合計)

ワーカー別にグループ化された、JVM 開始以降にロードされたクラス数。

Classes Unloaded (クラスアンロード済み)

ワーカー別にグループ化された、JVM 開始以降にアンロードされた総クラス数。

Heap Committed (ヒープコミット済み)

ワーカー別にグループ化された、JVM によるヒープメモリのコミット量。

Heap Used (ヒープ使用済み)

ワーカー別にグループ化された、JVM によるヒープメモリの使用量。

Thread Count (スレッド数)

ワーカー別にグループ化された、JVM のスレッドの総数。

JVM Uptime (JVM アップタイム)

ワーカー別にグループ化された、JVM 開始以降の経過時間。

Eden Space (Eden 領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))

ワーカー別にグループ化された、JVM Eden 領域のメモリのメトリクス。

Survivor Space graphs (Survivor 領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))

ワーカー別にグループ化された、JVM Survivor 領域のメモリのメトリクス。

Metaspace (メタ領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))

ワーカー別にグループ化された、JVM メタ領域のメモリのメトリクス。

Code Cache (コードキャッシュ) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))

ワーカー別にグループ化された、JVM コードキャッシュのメモリのメトリクス。

Compressed Class Space (圧縮クラス領域) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))

ワーカー別にグループ化された、JVM 圧縮クラスのメモリのメトリクス。

Old Gen Mem (旧世代メモリ) グラフ (Used (使用済み)、Max (最大)、Init (初期)、Committed (コミット済み))

ワーカー別にグループ化された、JVM 旧世代領域のメモリのメトリクス。

Committed Virtual Memory (コミット済み仮想メモリ)

ワーカー別にグループ化された、実行プロセスで使用できることが保証されている仮想メモリ量。

このメトリクスは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

### [](#infrastructure-charts)Infrastructure (インフラストラクチャ)

**\[Infrastructure (インフラストラクチャ)\]**​ ダッシュボードには以下のチャートが表示されます。

JVM - CPU % Utilization (JVM - CPU 使用率)

ワーカー別にグループ化された、JVM による CPU の平均使用率。このチャートで使用される JVM は、Mule JVM プロセスです。CPU 使用率の計算は、Mule Runtime がデプロイされている物理サーバーに関連します。たとえば、ここでの RTF のリソース使用量は、ポッドの CPU の最大割り当てではなく、サーバー全体に対する JVM の使用量になります。

JVM - Heap Used (JVM - ヒープ使用済み)

ワーカー別にグループ化された、JVM によるヒープメモリの平均使用量。このチャートで使用される JVM は、Mule Runtime JVM プロセスです。

Total System Processors (総システムプロセッサー)

各ワーカーの Java 仮想マシンが使用できる CPU プロセッサー数。

System Memory (システムメモリ)

ワーカーが使用可能な経時的システムメモリ量。

JVM Thread Count (JVM スレッド数)

ワーカー別にグループ化された、JVM のスレッドの平均数。

System CPU % Utilization (システム CPU 使用率)

すべてのプロセスによる CPU 使用率。このメトリクスは、多くの場合 Cloudwatch システム CPU 使用率メトリクスと一致しますが、Anypoint Monitoring メトリクスのデータ集計のタイミングによっては、異なる値になる場合があります。

JVM CPU Time (JVM CPU 時間)

JVM でコンシュームされる CPU 累積時間。

このメトリクスは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

Operating System Swap Space (オペレーティングシステムスワップ領域)

自動期間のワーカー別にグループ化された、システムがスワップしているメモリの量。

このメトリクスは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

### [](#custom-metrics-charts)カスタムメトリクス

**\[Custom metrics (カスタムメトリクス)\]**​ タブは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあり、選択したアプリケーションが Mule のサポートされているバージョンで実行されている場合にのみ表示されます。​[「Anypoint Custom Metrics Connector」](https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector)​を参照してください。

## [](#application-network)アプリケーションネットワーク

**\[Custom metrics (カスタムメトリクス)\]**​ タブは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがあり、選択したアプリケーションが Mule のサポートされているバージョンで実行されている場合にのみ表示されます。​[「Anypoint Custom Metrics Connector」](https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector)​を参照してください。

セットアップ要件は、アプリケーションデプロイメントに基づいて異なります。一部のデプロイメント種別では、ヘッダーの挿入を有効化するか、Anypoint Visualizer でのデータの収集方法を変更する必要があります。詳細は、各デプロイメント種別のドキュメントを参照してください。

- [CloudHub のセットアップ](https://docs.mulesoft.com/visualizer/cloudhub-setup)
- [Runtime Fabric のセットアップ](https://docs.mulesoft.com/visualizer/runtime-fabric-setup)
- [スタンドアロン Mule のセットアップ](https://docs.mulesoft.com/visualizer/standalone-mule-setup)

**\[Application Network (アプリケーションネットワーク)\]**​ タブのチャートには、選択したアプリケーション (起動している必要がある) の​[トラブルシューティング視覚化](https://docs.mulesoft.com/visualizer/troubleshooting-visualization)​が表示されます。チャートには、選択したアプリケーションの直接のコール元とコール先のみが表示されます。接続は、選択した時間範囲 (直近 7 日間まで) に基づいています。

**\[Metrics (メトリクス)\]**​ をクリックすると、選択したアプリケーションに関連する平均応答時間や失敗数などの統計を確認できます。Anypoint Visualizer のメトリクスについての詳細は、​[「メトリクスの選択」](https://docs.mulesoft.com/visualizer/troubleshooting-visualization#choosing-your-metric)​を参照してください。

## [](#endpoint-operation-metrics)エンドポイントおよび操作のメトリクスの収集 (\[その他\] グループ)

Anypoint Monitoring は、各データ収集期間の発生頻度が上位のエンドポイントまたは操作を収集します。発生頻度が上位でないエンドポイントまたは操作は、​**\[Other (その他)\]**​ というグループに振り分けられます。

発生頻度が上位のエンドポイントまたは操作はデータ収集期間ごとに異なります。ある期間では発生頻度が上位であっても、次の期間では上位でない可能性があります。

Anypoint Monitoring のチャートおよびテーブルのデータは、複数のデータ収集期間から取得します。そのため、発生頻度が上位のエンドポイントまたは操作は期間によって異なる可能性があるので、ダッシュボードに表示される集計データは推定になります。​**\[Other (その他)\]**​ グルーピングが表示されている場合、発生頻度が最も高いエンドポイントまたは操作の概数がテーブルに表示されます。

たとえば、ある期間ではあるエンドポイントが他のエンドポイントよりも頻繁に発生するが、別の期間では頻繁に発生しない場合、Anypoint Monitoring は、最初の期間ではエンドポイントを \[Other (その他)\] グループに振り分けます。この場合、表示されないメトリクスは ​**\[Other (その他)\]**​ グループに分類されるため、結果のテーブルには、そのエンドポイントの実際の値よりも低い値が表示されます。

## [](#automatic-interval)期間でのデータの集計方法

Anypoint Monitoring では、選択した時間間隔に基づいてデータをチャートに集計します。チャートに表示されるデータポイントの数は選択した時間間隔に基づいて異なります。

## [](#average-response-times-app)平均応答時間の非アクティブのチャート化

チャートが途切れることなく連続してプロットされるように、すべての平均応答時間チャートでは、アプリケーションまたは API の非アクティブ期間の前にある最後の使用可能値と、次の使用可能値を直線で結びます。平均応答時間チャートのアクティビティを理解するため、要求数などの関連チャートでの動作を考慮して、API やアプリケーションのアクティビティの全体像を描いてください。

## [](#関連情報)関連情報

- [カスタムダッシュボードおよびチャートの設定](https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config)
- [レポート](https://docs.mulesoft.com/jp/monitoring/reports)
- [カスタムダッシュボードとしての組み込みダッシュボードの保存](https://docs.mulesoft.com/jp/monitoring/save-builtin-dashboard-as-custom)
- [Anypoint Custom Metrics Connector](https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector)