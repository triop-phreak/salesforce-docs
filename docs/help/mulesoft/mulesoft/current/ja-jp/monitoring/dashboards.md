---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb072ccf6797b7e63ca172ac783a15dd394627947961a1d405a053d9a561cb0f
title: ダッシュボードの監視メトリクス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/dashboards.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/dashboards
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37c0ee143897c475d46a60da36a8a67aa910de6ab92d8e8278b543043138d434
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# ダッシュボードの監視メトリクス

Anypoint Monitoring のダッシュボードは、環境 (本番、Sandbox、Design など) にデプロイされている Mule アプリケーションと API を可視化します。

## [](#builtin_dashboards)組み込みダッシュボード

組み込みダッシュボードには、特定の期間に収集された現在および過去のデータをプロットしたグラフが含まれます。各環境の Mule アプリケーションと API ごとに組み込みダッシュボードがあります。

![組み込みダッシュボードの例](/mulesoft/current/ja-jp/monitoring/_images/intro-dashboard-built-in.png)

Figure 1. 例: Mule アプリケーションの組み込みダッシュボード

## [](#カスタムダッシュボード)カスタムダッシュボード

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

Anypoint Monitoring のカスタムダッシュボードでは、表示する必要がある重要なメトリクスとデータポイントを 1 画面にまとめることができます。監視するリソースとメトリクスを指定して、次のことができます。

- 多様なメトリクスを相関付ける
- 比較分析を実行する
- 通常のトレンドと異常を区別する
- 問題をすばやく切り分ける

たとえば、ライブデータを過去のデータと比較して異常を検出し、トラブルシューティングプロセスを迅速に進めることができます。

## [](#no-data-scenarios)ダッシュボードに「No data points (データポイントがありません)」というメッセージが表示される原因

Anypoint Monitoring のダッシュボードに、メトリクスの代わりに​**「No data points (データポイントがありません)」**​というメッセージが返されることがあります。​**「No data points (データポイントがありません)」**​が返される主な原因は以下のとおりです。

- 正しくない時間範囲を選択した。
    
    たとえば、アプリケーションが昨日起動したのに、先週の時間範囲を選択した場合などです。
- ランタイムから Monitoring のプロパティを削除した。
- メトリクスを表示しようとしているアプリケーションが停止した。
- メトリクスの保持期間外の時間範囲を選択した。
    
    たとえば、API パッチやクライアント IP メトリクスは、過去 1 時間分だけしか表示できませんが、時間範囲として昨日を選択した場合などです。
- 正しくないクエリを使用した。
    
    たとえば、カスタムダッシュボードを使用しているときに、​`WHERE app_id = app_1 AND app_id = app_2`​ というクエリで同時に 2 つのアプリケーション ID を選択した場合などです。

## [](#関連情報)関連情報

- [組み込みアプリケーションダッシュボード](https://docs.mulesoft.com/jp/monitoring/app-dashboards)
- [カスタムダッシュボードの設定](https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config)
- [API Analytics ダッシュボード](https://docs.mulesoft.com/jp/monitoring/api-analytics-dashboard)