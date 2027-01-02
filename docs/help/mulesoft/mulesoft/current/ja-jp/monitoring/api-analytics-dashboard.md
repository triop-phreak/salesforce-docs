---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f0407946154e381baf2e52c56dc99521638e7615441792167714c84a6caef41
title: 組み込み API ダッシュボードの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/api-analytics-dashboard.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/api-analytics-dashboard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1379f0d618f1b97ef6dab635ee712efdfc760126d63e7a1793aabfdc693d2eb
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# 組み込み API ダッシュボードの使用

API Analytics ダッシュボードでは、API の使用状況を監視するチャートが提供され、API の使用状況とパフォーマンスに関するインサイトを得ることができます。

[API 自動検出を有効化](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-autodiscovery-overview)​している場合、Anypoint Monitoring の API Analytics ダッシュボードで API メトリクスを使用できます。

拡張メトリクスビューには、API に関する詳細情報が表示され、チャートは表示されるデータの種別に基づいてダッシュボードで並び替えられます。

`Last 1 hour`​ ラベルが表示されているチャートには、現在の時刻から開始して過去 60 分間に収集されたデータが表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><a href="https://docs.mulesoft.com/jp/monitoring/#plans-legacy" class="xref page">Gold および Platinum サブスクリプション</a>​の場合、Anypoint Monitoring は API Analytics メトリクスデータを 30 日間保持します。API Manager は、API Analytics メトリクスデータを 30 日間保持します。</td></tr></tbody></table>

## [](#mule-runtime-engine-のサポート対象バージョン)Mule Runtime Engine のサポート対象バージョン

サポート対象の Mule Runtime バージョンで Mule アプリケーションを実行します。サポート対象のバージョンについては、[Mule Runtime Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb)を参照してください。

## [](#api-analytics-ダッシュボードを表示する)API Analytics ダッシュボードを表示する

1. [Anypoint Monitoring コンテンツへのアクセス権限](https://docs.mulesoft.com/jp/monitoring/am-permissions)​を持つユーザーアカウントを使用して Anypoint Platform にログインします。
2. **\[Anypoint Monitoring\]**​ に移動します。
3. サイドバーから、​**\[Built-in dashboards (組み込みダッシュボード)\]**​ をクリックします。
4. **組み込みダッシュボード**​で、表示する API の ​**\[Environment (環境)\]**​、​**\[Resource name (リソース名)\]**​、​**\[Version/Instance (バージョン/インスタンス)\]**​ を選択します。
5. **\[View (表示)\]**​ をクリックします。
    
    API Analytics ページが表示され、実行中の管理 API に関する情報が表示されます。
6. 統計情報を表示する日時範囲を選択し、​**\[Confirm (確認)\]**​ をクリックします。
7. API Manager で API Analytics メトリクスを表示するには、​**\[View API in API Manager (API Manager で API を表示)\]**​ リンクをクリックします。

## [](#enhanced-api-metrics)API Analytics ダッシュボードの拡張メトリクスビュー

API Analytics ダッシュボードでは、さまざまなページからさまざまな種類のチャートを表示できます。

API Analytics の拡張メトリクスビューには、以下のチャートが表示されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">API Analytics ダッシュボード</th>
<th class="tableblock halign-left valign-top">チャート</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#overview-charts">概要チャート</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Request Volume (要求量)</p>
</li>
<li>
<p>Failed Requests (失敗した要求)</p>
</li>
<li>
<p>Total 4xx Errors (4xx エラー合計)</p>
</li>
<li>
<p>Total 5xx Errors (5xx エラー合計)</p>
</li>
<li>
<p>Policy Violations (ポリシー違反)</p>
</li>
<li>
<p>Average Response Time (平均応答時間)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#requests-charts">要求チャート</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests (要求)</p>
</li>
<li>
<p>Requests by Method (メソッド別要求数)</p>
</li>
<li>
<p>Requests by Response Code (応答コード別要求数)</p>
</li>
<li>
<p>Requests by Request Size (要求サイズ別要求数)</p>
</li>
<li>
<p>Requests by Response Size (応答サイズ別要求数)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#failures-charts">失敗チャート</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Failures (失敗)</p>
</li>
<li>
<p>Failures by Method (メソッド別失敗数)</p>
</li>
<li>
<p>Requests by Response Code (応答コード別要求数)</p>
</li>
<li>
<p>Requests by Request Size (要求サイズ別要求数)</p>
</li>
<li>
<p>Requests by Response Size (応答サイズ別要求数)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#performance-charts">パフォーマンスチャート</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests by Performance (line chart) (パフォーマンス別要求数 (折れ線チャート))</p>
</li>
<li>
<p>Requests by Performance (table) (パフォーマンス別要求数 (テーブル))</p>
</li>
<li>
<p>Slow Requests (低速要求数)<br>
(Anypoint Integration Advanced パッケージまたは Titanium サブスクリプション限定)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#client-applications-charts">クライアントアプリケーションチャート</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Requests by Client ID (クライアント IP 別要求数)</p>
</li>
<li>
<p>Requests by Client IP (クライアント IP 別要求数)</p>
</li>
<li>
<p>Requests by Location (場所別要求数)</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#overview-charts)概要チャート

**\[Overview (概要)\]**​ ダッシュボードには以下のチャートが表示されます。

Request Volume (要求量)

選択された時間範囲における特定の API に対する要求数の合計。データは 1 分ごとの増分量となります。

Failed Requests (失敗した要求数)

選択された時間範囲における特定の API に対する失敗した要求数の合計。データは 1 分ごとの増分量となります。

Total 4xx Errors (4xx エラー合計)

選択された時間範囲における特定の API に対する 400 エラー (404、408 など) の合計。

Total 5xx Errors (5xx エラー合計)

選択された時間範囲における特定の API に対する 500 エラー (500、502 など) の合計。

Policy Violations (ポリシー違反)

選択された時間範囲でポリシー違反となった、ポリシー違反 ID 別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Average Response Time (平均応答時間)

選択された時間範囲における特定の API に対する要求への応答時間の平均。データは 1 分ごとの増分量となります。

### [](#requests-charts)要求チャート

**\[Requests (要求)\]**​ ダッシュボードには以下のチャートが表示されます。

Requests (要求数)

選択された時間範囲における、上位 N 本のパスによってグループ化された要求数の合計。N のデフォルトは 100 です。

- 過去 1 時間以内の時間範囲を選択すると、データは 1 分ごとの増分量となります。
- 昨日の時間範囲を選択すると、データは 10 分ごとの増分量となります。
- 1 日より長い時間範囲を選択すると、データは 1 時間ごとの増分量となります。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

Requests by Method (メソッド別要求数)

選択された時間範囲における、メソッド別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Response Code (応答コード別要求数)

選択された時間範囲における、応答コード別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Request Size (要求サイズ別要求数)

選択された時間範囲における、要求サイズ別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Response Size (応答サイズ別要求数)

選択された時間範囲における、応答サイズ別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

### [](#failures-charts)失敗チャート

**\[Failures (失敗)\]**​ ダッシュボードには以下のチャートが表示されます。

Failures (失敗数)

選択された時間範囲において失敗した、上位 N 本のパスによってグループ化された要求数の合計。N のデフォルトは 100 です。

- 過去 1 時間以内の時間範囲を選択すると、データは 1 分ごとの増分量となります。
- 昨日の時間範囲を選択すると、データは 10 分ごとの増分量となります。
- 1 日より長い時間範囲を選択すると、データは 1 時間ごとの増分量となります。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

Failures (メソッド別失敗数)

選択された時間範囲において失敗した、メソッド別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Response Code (応答コード別要求数)

選択された時間範囲において失敗した、応答コード別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Request Size (要求サイズ別要求数)

選択された時間範囲において失敗した、要求サイズ別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Response Size (応答サイズ別要求数)

選択された時間範囲において失敗した、応答サイズ別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

### [](#performance-charts)パフォーマンスチャート

**\[Performance (パフォーマンス)\]**​ ダッシュボードには以下のチャートが表示されます。

Requests by Performance (line chart) (パフォーマンス別要求数 (折れ線チャート))

パス別にグループ化された、要求への平均応答時間。

- 過去 1 時間以内の時間範囲を選択すると、データは 1 分ごとの増分量となります。
- 昨日の時間範囲を選択すると、データは 10 分ごとの増分量となります。
- 1 日より長い時間範囲を選択すると、データは 1 時間ごとの増分量となります。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

Requests by Performance (Table) (パフォーマンス別要求数 (テーブル))

パス別にグループ化された、要求への平均応答時間。

- 過去 1 時間以内の時間範囲を選択すると、データは 1 分ごとの増分量となります。
- 昨日の時間範囲を選択すると、データは 10 分ごとの増分量となります。
- 1 日より長い時間範囲を選択すると、データは 1 時間ごとの増分量となります。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

Slow Requests (低速要求数)

パス別にグループ化された、1 秒より長い応答時間の平均。  
このチャートは、組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合にのみ利用できます。

- 過去 1 時間以内の時間範囲を選択すると、データは 1 分ごとの増分量となります。
- 昨日の時間範囲を選択すると、データは 10 分ごとの増分量となります。
- 1 日より長い時間範囲を選択すると、データは 1 時間ごとの増分量となります。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

### [](#client-applications-charts)クライアントアプリケーションチャート

**\[Client Applications (クライアントアプリケーション)\]**​ ダッシュボードには以下のチャートが表示されます。

Requests by Client ID (クライアント ID 別要求数)

指定期間における、クライアント ID 別にグループ化された要求数の合計。データは 1 分ごとの増分量となります。

Requests by Client IP (クライアント IP 別要求数)

指定期間における、クライアント IP アドレス別にグループ化された要求数の合計。

- 過去 1 時間以内の時間範囲を選択すると、データは 1 分ごとの増分量となります。
- 昨日の時間範囲を選択すると、データは 10 分ごとの増分量となります。
- 1 日より長い時間範囲を選択すると、データは 1 時間ごとの増分量となります。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

Requests by Location (場所別要求数)

指定した期間における国別の要求の合計数。\[Requests by Location (場所別要求数)\] チャートのデータ保持期間は 1 時間です。

このメトリクスは、Flex Gateway でデプロイされた API では使用できません。

チャートメトリクスの収集 (チャートグループ ​**\[Other (その他)\]**​ を含む) については、​[「エンドポイントおよび操作の使用に関するメトリクスを収集する方法」](https://docs.mulesoft.com/jp/monitoring/app-dashboards#endpoint-operation-metrics)​を参照してください。

## [](#endpoint-operation-metrics)エンドポイントおよび操作のメトリクスの収集 (\[その他\] グループ)

Anypoint Monitoring は、各データ収集期間の発生頻度が上位のエンドポイントまたは操作を収集します。発生頻度が上位でないエンドポイントまたは操作は、​**\[Other (その他)\]**​ というグループに振り分けられます。

発生頻度が上位のエンドポイントまたは操作はデータ収集期間ごとに異なります。ある期間では発生頻度が上位であっても、次の期間では上位でない可能性があります。

Anypoint Monitoring のチャートおよびテーブルのデータは、複数のデータ収集期間から取得します。そのため、発生頻度が上位のエンドポイントまたは操作は期間によって異なる可能性があるので、ダッシュボードに表示される集計データは推定になります。​**\[Other (その他)\]**​ グルーピングが表示されている場合、発生頻度が最も高いエンドポイントまたは操作の概数がテーブルに表示されます。

たとえば、ある期間ではあるエンドポイントが他のエンドポイントよりも頻繁に発生するが、別の期間では頻繁に発生しない場合、Anypoint Monitoring は、最初の期間ではエンドポイントを \[Other (その他)\] グループに振り分けます。この場合、表示されないメトリクスは ​**\[Other (その他)\]**​ グループに分類されるため、結果のテーブルには、そのエンドポイントの実際の値よりも低い値が表示されます。

## [](#anypoint-monitoring-アーカイブ-api)Anypoint Monitoring アーカイブ API

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><a href="https://docs.mulesoft.com/jp/monitoring/#billing" class="xref page">高度な用途および Titanium サブスクリプションランク</a>​で利用できる機能</strong></p></td>
</tr>
</tbody>
</table>

Anypoint Monitoring アーカイブ API を介して API Analytics メトリクスデータに直接アクセスできます。この API を使用して、ディレクトリ階層で API メトリクスデータの操作および検出を行うことができます。

Anypoint Monitoring アーカイブ API では、1 つ以上のメトリクスイベントを表す [JSON オブジェクト](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-monitoring-archive-api/minor/1.0/pages/Metric%20Data/)​が含まれるファイルをダウンロードできます。API によって収集されたデータを操作するアプリケーションを作成し、各自のシステムに統合できます。

プロパティ ​`anypoint.platform.config.analytics.agent.api_raw_metrics.enabled=true`​ を設定することで、非集計 API イベントを有効にすることもできます。 これらのイベントには、各 API 呼び出しに関するより詳しい情報が含まれており、​`raw`​ ファイルの種類で Anypoint Monitoring アーカイブ API を使用してアクセスできます。

この API についての詳細は、Anypoint Exchange の [「Anypoint Monitoring Archive API (Anypoint Monitoring アーカイブ API)」](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-monitoring-archive-api/minor/1.0/pages/home/)​を参照してください。

## [](#average-response-times-api)平均応答時間の非アクティブのチャート化

チャートが途切れることなく連続してプロットされるように、すべての平均応答時間チャートでは、アプリケーションまたは API の非アクティブ期間の前にある最後の使用可能値と、次の使用可能値を直線で結びます。平均応答時間チャートのアクティビティを理解するため、要求数などの関連チャートでの動作を考慮して、API やアプリケーションのアクティビティの全体像を描いてください。

## [](#関連情報)関連情報

[Anypoint Monitoring アーカイブ API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-monitoring-archive-api/minor/1.0/pages/home/)