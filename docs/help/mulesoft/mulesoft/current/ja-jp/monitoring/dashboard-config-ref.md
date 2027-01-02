---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 22c396de7a60e5c8883a2bf435e8b49a1ed1517b90754dc91ca7e4e12ca745b5
title: ダッシュボード設定リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/dashboard-config-ref.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f272cebcf9aeddf47806b893c1c2eb26c12d6cb3073342a6e9bf986711ed9ae9
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# ダッシュボード設定リファレンス

Anypoint Monitoring では、設定で多くの事前定義値および識別子を使用できます。

## [](#date_time_fields)日時項目値

多くの項目が次の形式の時間間隔または日付間隔の値を受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 83.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">日時項目</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>w</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">週、例: <code>1w</code>​ (1 週間)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>d</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日、例: <code>1d</code>​ (1 日)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>h</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">時、例: <code>1h</code>​ (1 時間)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>m</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">分、例: <code>1m</code>​ (1 分)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>s</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">秒、例: <code>1s</code>​ (1 秒)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ミリ秒、例: <code>1ms</code>​ (1 ミリ秒)</p></td>
</tr>
</tbody>
</table>

## [](#metrics)グラフで使用できるメトリクス

カスタムダッシュボードグラフの設定時に、多くの ​[基本](#metrics_basic)​および​[高度な](#metrics_advanced)​メトリクスを使用できます。

## [](#metrics_basic)アプリケーションの基本モードメトリクス

サポート対象の Mule Runtime バージョンで Mule アプリケーションを実行します。サポート対象のバージョンについては、[Mule Runtime Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb)を参照してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 75%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">基本メトリクス</th>
<th class="tableblock halign-left valign-top">Unit (単位)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Average Request Count by Endpoint (インバウンド - エンドポイント別平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Average Request Count by Flow (インバウンド - フロー別平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Average Response Count by Endpoint (インバウンド - エンドポイント別平均応答数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Average Response Count by Flow (インバウンド - フロー別平均応答数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Failure Average Request Count by Endpoint (インバウンド - エンドポイント別失敗平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Failure Average Request Count by Flow (インバウンド - フロー別失敗平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Failure Average Response Time by Endpoint (インバウンド - エンドポイント別失敗平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Failure Average Response Time by Flow (インバウンド - フロー別失敗平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Success Average Request Count by Endpoint (インバウンド - エンドポイント別成功平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Success Average Request Count by Flow (インバウンド - フロー別成功平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Success Average Response Time by Endpoint (インバウンド - エンドポイント別成功平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound - Success Average Response Time by Flow (インバウンド - フロー別成功平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - CPU % Utilization (JVM - CPU 使用率)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>percent</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - CPU Load Average (JVM - CPU 負荷平均)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>percent</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Classes Loaded (JVM - クラスロード済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Classes Loaded Total (JVM - クラスロード済み合計)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Classes Unloaded (JVM - クラスアンロード済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Code Cache Committed (JVM - コードキャッシュコミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Code Cache Init (JVM - コードキャッシュ初期)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Code Cache Max (JVM - コードキャッシュ最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Code Cache Used (JVM - コードキャッシュ使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Compressed Class Space Committed (JVM - 圧縮クラス領域コミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Compressed Class Space Total (JVM - 圧縮クラス領域合計)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Compressed Class Space Used (JVM - 圧縮クラス領域使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Garbage Collection Count (JVM - ガベージコレクション数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Garbage Collection Time (JVM - ガベージコレクション時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Heap Committed (JVM - ヒープコミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Heap Used (JVM - ヒープ使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - JVM Uptime (JVM - JVM アップタイム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Memory Utilization (JVM - メモリ使用量)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Metaspace Committed (JVM - メタ領域コミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Metaspace Init (JVM - メタ領域初期)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Metaspace Max (JVM - メタ領域最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Metaspace Used (JVM - メタ領域使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Eden Committed (JVM - Par Eden コミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Eden Init (JVM - Par Eden 初期)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Eden Max (JVM - Par Eden 最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Eden Used (JVM - Par Eden 使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par New Collection Count (JVM - Par New 回収数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par New Collection Time (JVM - Par New 回収時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Survivor Committed (JVM - Par Survivor コミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Survivor Init (JVM - Par Survivor 初期)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Survivor Max (JVM - Par Survivor 最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Par Survivor Used (JVM - Par Survivor 使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Tenured Gen Committed (JVM - Tenured 世代コミット済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Tenured Gen Init (JVM - Tenured 世代初期)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Tenured Gen Max (JVM - Tenured 世代最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Tenured Gen Used (JVM - Tenured 世代使用済み)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Thread count - Server (JVM - スレッド数 - サーバー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Total System Memory (JVM - 総システムメモリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bytes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM - Total System Processors (JVM - 総システムプロセッサー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Average Request Count by Endpoint (アウトバウンド - エンドポイント別平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Average Request Count by Flow (アウトバウンド - フロー別平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Average Response Time by Endpoint (アウトバウンド - エンドポイント別平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Average Response Time by Flow (アウトバウンド - フロー別平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Failure Average Request Count by Endpoint (アウトバウンド - エンドポイント別失敗平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Failure Average Request Count by Flow (アウトバウンド - フロー別失敗平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Failure Average Response Time by Endpoint (アウトバウンド - エンドポイント別失敗平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Failure Average Response Time by Flow (アウトバウンド - フロー別失敗平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Success Average Request Count by Endpoint (アウトバウンド - エンドポイント別成功平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Success Average Request Count by Flow (アウトバウンド - フロー別成功平均要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Success Average Response Time by Endpoint (アウトバウンド - エンドポイント別成功平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound - Success Average Response Time by Flow (アウトバウンド - フロー別成功平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
</tbody>
</table>

## [](#api-の基本モードメトリクス)API の基本モードメトリクス

次のメトリクスは、​**\[API Panel (API パネル)\]**​ 設定を使用して API で基本モードを使用する場合に使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 75%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">基本メトリクス</th>
<th class="tableblock halign-left valign-top">Unit (単位)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Average Response Time by Instance (インスタンス別平均応答時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Failed Requests by Instance (インスタンス別失敗要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Failures by Method (メソッド別失敗数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Failures by Path (パス別失敗数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Failures by Response Code (応答コード別失敗数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Policy Violations by Instance (インスタンス別ポリシー違反)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Policy Violations by Outcome (結果別ポリシー違反)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Policy Violations by Path (パス別ポリシー違反)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Policy Violations by Violation ID (違反 ID 別ポリシー違反)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests Volume by Instance (インスタンス別要求量)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Client ID (クライアント IP 別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Client IP (クライアント IP 別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Method (メソッド別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Path (パス別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Performance (パフォーマンス別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Response Code (応答コード別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Slow Requests (低速要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ms</code></p></td>
</tr>
</tbody>
</table>

API の基本モードメトリクスの保持期間は 2 時間です。

次のメトリクスは、​**\[API Analytics Panel (API Analytics パネル)\]**​ 設定 (非推奨) を使用して API で基本モードを使用する場合に使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 75%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">基本メトリクス</th>
<th class="tableblock halign-left valign-top">Unit (単位)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by HTTP Policy Violation (HTTP ポリシー違反別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by HTTP Response Code (HTTP 応答コード別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Method (メソッド別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests by Instance (インスタンス別要求数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>short</code></p></td>
</tr>
</tbody>
</table>

## [](#metrics_advanced)アプリケーションの高度なモードのメトリクス

次のメトリクスは、アプリケーションを​**高度な**​モードにしたときに使用できます。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. アプリケーションの高度なメトリクス</caption>
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Metric (メトリクス)</th>
<th class="tableblock halign-left valign-top">キー (From 句)</th>
<th class="tableblock halign-left valign-top">使用可能な項目値 (Select 句)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application Inbound Metrics (アプリケーションインバウンドメトリクス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>app_inbound_metric</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>avg_request_count</code>​</p>
</li>
<li>
<p><code>avg_response_count</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application Outbound Metrics (アプリケーションアウトバウンドメトリクス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>app_outbound_metric</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>avg_request_count</code>​</p>
</li>
<li>
<p><code>avg_response_count</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Disk Statistics (ディスク統計)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>disk_stats</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>disk_used</code>​</p>
</li>
<li>
<p><code>disk_free</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM ClassLoader (JVM クラスローダー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.classloading</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>classes_loaded</code>​</p>
</li>
<li>
<p><code>classes_loaded_total</code>​</p>
</li>
<li>
<p><code>classes_unloaded</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM CPU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.cpu.operatingsystem</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>available_processors</code>​</p>
</li>
<li>
<p><code>cpu</code>​</p>
</li>
<li>
<p><code>load_average</code>​</p>
</li>
<li>
<p><code>total_physical_memory_size</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Garbage Collection (JVM ガベージコレクション)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.garbagecollector.marksweepcompact</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>gc_marksweep_collection_count</code>​</p>
</li>
<li>
<p><code>gc_marksweep_collection_time</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Garbage Collection (JVM ガベージコレクション)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.garbagecollector.parnew</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>gc_par_new_collection_count</code>​</p>
</li>
<li>
<p><code>gc_par_new_collection_time</code>​</p>
</li>
<li>
<p><code>gc_parnew_collection_count</code>​</p>
</li>
<li>
<p><code>gc_parnew_collection_time</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Heap Total Memory (JVM ヒープ合計メモリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>heap_committed</code>​</p>
</li>
<li>
<p><code>heap_total</code>​</p>
</li>
<li>
<p><code>heap_used</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Memory "Code Cache" (JVM メモリ "コードキャッシュ")</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory.code_cache</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>committed_memory</code>​</p>
</li>
<li>
<p><code>init_memory</code>​</p>
</li>
<li>
<p><code>max_memory</code>​</p>
</li>
<li>
<p><code>used_memory</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Memory Compressed (JVM メモリ圧縮)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory.compressed_class_space</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>committed_memory</code>​</p>
</li>
<li>
<p><code>init_memory</code>​</p>
</li>
<li>
<p><code>max_memory</code>​</p>
</li>
<li>
<p><code>used_memory</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Memory Pool "Tenured Generation" (JVM メモリプール "Tenured 世代")</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory.metaspace</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>committed_memory</code>​</p>
</li>
<li>
<p><code>init_memory</code>​</p>
</li>
<li>
<p><code>max_memory</code>​</p>
</li>
<li>
<p><code>used_memory</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Memory "Eden Space" (JVM メモリ "Eden 領域")</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory.par_eden_space</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>par_eden_committed</code>​</p>
</li>
<li>
<p><code>par_eden_total</code>​</p>
</li>
<li>
<p><code>par_eden_used</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Memory "Survivor Space" (JVM メモリ "Survivor 領域")</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory.par_survivor_space</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>par_survivor_committed</code>​</p>
</li>
<li>
<p><code>par_survivor_total</code>​</p>
</li>
<li>
<p><code>par_survivor_used</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Memory "Tenured Generation" (JVM メモリ "Tenured 世代")</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.memory.tenured_gen</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>committed_memory</code>​</p>
</li>
<li>
<p><code>init_memory</code>​</p>
</li>
<li>
<p><code>max_memory</code>​</p>
</li>
<li>
<p><code>used_memory</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Runtime (JVM ランタイム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.runtime</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>jvm_uptime</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JVM Thread Count (JVM スレッド数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jvm.threading</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>thread_count</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">オペレーティングシステム</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>operatingsystem</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>cpu_steal_time</code>​</p>
</li>
<li>
<p><code>cpu_io_wait</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Summary (HTTP の概要)<br>
<strong>NOTE:</strong>​
このメトリクスは API でのみ使用できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>http_summary_metric</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>request_count</code>​</p>
</li>
<li>
<p><code>request_size_average</code>​</p>
</li>
<li>
<p><code>request_size_max</code>​</p>
</li>
<li>
<p><code>request_size_min</code>​</p>
</li>
<li>
<p><code>request_size_sum</code>​</p>
</li>
<li>
<p><code>response_size_average</code>​</p>
</li>
<li>
<p><code>response_size_max</code>​</p>
</li>
<li>
<p><code>response_size_min</code>​</p>
</li>
<li>
<p><code>response_size_sum</code>​</p>
</li>
<li>
<p><code>response_time_average</code>​</p>
</li>
<li>
<p><code>response_time_max</code>​</p>
</li>
<li>
<p><code>response_time_min</code>​</p>
</li>
<li>
<p><code>response_time_sum</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Message Count (Mule メッセージ数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>app_stats</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>messageCount</code></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-の高度なモードのメトリクス)API の高度なモードのメトリクス

次のメトリクスは、​**\[API Panel (API パネル)\]**​ 設定を使用して API を高度なモードにしたときに使用できます。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2. API の高度なメトリクス</caption>
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Metric (メトリクス)</th>
<th class="tableblock halign-left valign-top">キー (From 句)</th>
<th class="tableblock halign-left valign-top">使用可能な項目値 (Select 句)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Client IP (API クライアント IP)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api_client_ip_metric</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>request_size.count</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Paths (WSDL パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api_path_metric</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>request_size.count</code>​</p>
</li>
<li>
<p><code>response_time.sum</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Summary (API の概要)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api_summary_metric</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>request_size.count</code>​</p>
</li>
<li>
<p><code>response_time.sum</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#samples_markdown)マークダウン構文のサポート

カスタムダッシュボードのテキストグラフ項目など、一部の Anypoint Monitoring 項目ではマークダウンを受け入れます。マークダウンは、あらゆる形式の記述にスタイルを設定するための軽量の構文です。マークダウン構文についての詳細は、 [「Markdown (マークダウン)」](https://en.wikipedia.org/wiki/Markdown)​を参照してください。

## [](#samples_html)HTML サポート

カスタムダッシュボードのテキストグラフ項目など、一部の Anypoint Monitoring 項目では HTML 要素 (タグ) を受け入れます。

### [](#html_titles)HTML のタイトル

タイトル

```html
<h1>Title 1</h1>
<h2>Title 2</h2>
<h3>Title 3</h3>
```

### [](#html_emphasis)HTML の強調

HTML の強調の例

```html
<i>This text will be italic</i><br>
<em>This will also be italic</em><br>

<b>This text will be bold</b><br>
<strong>This will also be bold</strong><br>
<br>
<em>You <b>can</b> combine them</em><br>
```

### [](#html_lists)HTML のリスト

順序なしリストの例

```html
<ul>
<li>Item 1</li>
<li>Item 2 is <b>bold</b></li>
  <ul>
      <li>Item 2a</li>
      <li>Item 2b</li>
  </ul>
</ul>
```

順序付きリストの例

```html
<ol type="1">
<li>Item 1</li>
<li>Item 2</li>
<li>Item 3</li>
  <ol>
    <li>Item 3a</li>
    <li>Item 3b</li>
   </ol>
</ol>
```

### [](#html_images)画像

画像の例

```html
<img src="https://www.mycompany.com/content/dam/usa/logo/m_logo.png" alt="MyCompany's Logo" height="50" width="50">
```

### [](#html_links)リンク

リンクの例

```html
<a href="https://www.mycompany.com/us/en-us.html">Visit mycompany.com!</a>
```

### [](#html_blockquotes)ブロック引用

ブロック引用の例

```html
As John F. Kennedy said:

<blockquote>
  And so, my fellow Americans, ask not what your
  country can do for you -- ask what you can do
  for your country.
</blockquote>
```

### [](#html_code)コードと事前書式設定テキスト

- コード: `<code>A piece of computer code</code>`
- 事前書式設定テキスト:
    
    pre タグの例
    
    ```html
    <pre>
    Text in a pre element
    is displayed in a fixed-width
    font, and it preserves
    both      spaces and
    line breaks
    </pre>
    ```

### [](#html_tables)テーブル

テーブルの例

```html
<table style="width:100%">
  <tr>
    <th>Firstname</th>
    <th>Lastname</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Smith</td>
    <td>50</td>
  </tr>
  <tr>
    <td>Eve</td>
    <td>Jackson</td>
    <td>94</td>
  </tr>
</table>
```

### [](#html_strikethough)取り消し線

取り消し線の例

```html
<p> You can use the <strike>strike tag</strike>.</p>

<p>You can also use <del> (<del>del</del>) and <s> (<s>s</s>).</p>
```

### [](#html_style_attribute)HTML スタイル属性

スタイル属性の例

```html
<h1 style="color:blue; text-align:center;">A heading</h1>

<h2 style="font-family:verdana; color:red">A heading</h2>

<p style="font-family:courier; color:green; font-size:300%;">A paragraph.</p>
```

### [](#html_style_tag)埋め込みスタイル

HTML ページ全体を埋め込みスタイルで表示することができます。

スタイルタグの例

```html
<!DOCTYPE html>
<html>
<head>
<style>
ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
    background-color: #333333;
}

li {
    float: left;
}

li a {
    display: block;
    color: white;
    text-align: center;
    padding: 16px;
    text-decoration: none;
}

li a:hover {
    background-color: #111111;
}
</style>
</head>
<body>

<ul>
  <li><a href="#home">Home</a></li>
  <li><a href="#news">News</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><a href="#about">About</a></li>
</ul>

</body>
</html>
<hr/>
<p>&copy; 2004 Foo Corporation</p>
```

著作権の ​`&copy;`​ のような HTML エンティティを使用できます。