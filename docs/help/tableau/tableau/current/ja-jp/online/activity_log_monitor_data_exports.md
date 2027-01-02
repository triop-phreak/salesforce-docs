---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 334c5ee3125805dc051038dab141c9a0f039d637dccd1547a32c99b54cd6b1b9
title: アクティビティ ログを使用したデータ エクスポートの監視
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/ja-jp/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6600be36a7afd7c9c12ad230b55edd7a9cb40d29928b7003d984bca1b0732fd
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# アクティビティ ログを使用したデータ エクスポートの監視

会社のデータがどのように使用されているかを監視することは、管理者にとって重要な仕事です。アクティビティ ログを使用すると、データのエクスポートをリアルタイムで確認して、データのセキュリティとコンプライアンスを維持できます。

このトピックでは、管理者がさまざまなイベント タイプを使用して、どのユーザーがデータをエクスポートしたかを確認する方法について説明します。エクスポートには、次のアクティビティが含まれます。

- **パブリッシュされたコンテンツのダウンロード:** これは、Tableau Cloud サイトでパブリッシュされたワークブック、データ ソース、フローのダウンロードを指します。
- **パブリッシュされたコンテンツからのデータへのアクセスまたはエクスポート:** パブリッシュされたビューやダッシュボードからのデータのエクスポートを指します。たとえば、ビューの画像を .png 形式でダウンロードしたり、データをコンマ区切りの値 (.csv) ファイルとしてエクスポートしたりします。

## 前提条件

データのエクスポートを監視するには、アクティビティ ログ データが構造化されていて、クエリ可能な形式である必要があります。続行する前に、次の前提条件が満たされていることを確認してください。

- **アクティビティ ログの構成:** アクティビティ ログを設定して、ログ ファイルを AWS S3 バケットに書き込みます。
- **データのインポート:** アクティビティ ログによって生成されたログ ファイルを Splunk や Amazon EventBridge などの監視ツールにインポートします。または、ログ ファイルを Snowflake や Google BigQuery などのクラウド データ ウェアハウスにインポートすることもできます。目的は、クエリや分析を簡単に行える形式にすることです。

**注:** このトピックでは、アクティビティ ログ データをデータ ストアにインポートするプロセスは扱いません。詳細な手順については、「[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)」と、選択したデータ プラットフォームのドキュメントを参照してください。

## データのエクスポートを監視する理由

アクティビティ ログを使用すると、次のシナリオでデータのエクスポートを監視できます。

- **セキュリティとコンプライアンスの強化:** 機密情報が許可なくエクスポートされたかどうかを特定します。これにより、社内のセキュリティ ポリシーと、GxP、GDPR、HIPAA などの外部規制コンプライアンスの要件を満たせるようになります。
- **データガバナンス:** 誰がどのデータをエクスポートしているかを把握することで、データ アセットを管理できるようになります。可視性が高まると、データの複製、誤用、意図しないデータ スプロールの事例を見つけることができます。これにより、データ ガバナンス ポリシーを遵守できるようになります。
- **ユーザーの行動の理解:** データのエクスポートのパターンを分析すると、ユーザーがデータをどのように操作しているかがわかります。これにより、データ アクセス ポリシーを決定したり、追加トレーニングが必要な領域や、データを見つけやすくする方法を特定したりできるようになります。

## アクティビティ ログのエクスポート イベントを理解する

これまで、データのエクスポートの監視が重要である理由について説明しました。ここでは、ユーザー アクションがアクティビティ ログにどのように表示されるかについて説明します。このセクションを読むと、ユーザーがサイトで実行する特定のアクションと、それに対応するアクティビティ ログ イベントを特定できるようになります。

データのエクスポート方法によっては、イベント タイプのエンドポイント フィルターが必要になる場合があります。

### アクションメ ニューからダウンロードする

次の表は、Tableau Cloud コンテンツ メニューで行われたダウンロード アクションがアクティビティ ログにどのように表示されるかを示しています。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"> <col style="width: 30%;"> <col></colgroup><tbody><tr><th>ユーザーの操作</th><th>アクティビティ ログのイベント名</th><th>エンドポイント名 (endpointName)</th></tr><tr><td>ワークブックのダウンロード</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N/A</td></tr><tr><td>データ ソースのダウンロード</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>N/A</td></tr><tr><td>フローのダウンロード</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>N/A</td></tr></tbody></table>

**例**

ワークブックをエクスポートしたユーザーを確認するには、次の手順に従います。

1. Splunk や Amazon EventBridge など、設定した監視ツールを開きます。
2. `endpointName = hist_download_workbook` でフィルタリングします。

![ドロップダウン メニューには、ワークブックを編集、共有、ダウンロード、移動するためのオプションが表示されます。](/tableau/current/ja-jp/online/ja-jp/Img/export_from_action_menu.png)

### ビューからエクスポートする

次の表は、ビューに対して実行されたエクスポート アクションがアクティビティ ログにどのように表示されるかを示しています。特定のエクスポート形式の詳細については、Tableau Desktop および Web 作成のヘルプの「[ビューとワークブックのダウンロード](https://help.tableau.com/current/pro/desktop/ja-jp/export.htm)」を参照してください。

**注:** アクティビティ ログには、Tableau REST API を使用して開始したエクスポート (PNG、CSV、PDF など) は記録されません。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"> <col style="width: 30%;"> <col></colgroup><tbody><tr><th>ユーザーの操作</th><th>アクティビティ ログのイベント名</th><th>エンドポイント名 (endpointName)</th></tr><tr><td>サマリー データのエクスポート</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>N/A</td></tr><tr><td>参照元データのエクスポート</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>N/A</td></tr><tr><td>ワークブックのエクスポート*</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N/A</td></tr><tr><td>画像へのエクスポート</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>クロス集計へのエクスポート*</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>CSV へのエクスポート*</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>PDF へのエクスポート*</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>PowerPoint へのエクスポート*</td><td><a href="https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*このダウンロード形式では確認ダイアログが表示されます。ユーザーが続行すると、`getSessionTempFile` エンドポイントがログに記録されます。ユーザーが確認することなくダイアログを閉じた場合、値は記録されません。

**例**

CSV にエクスポートしたユーザーを見つけるには、次の手順に従います。

1. Splunk や Amazon EventBridge など、設定した監視ツールを開きます。
2. 次の値でフィルタリングします。
    
    1. `eventType = vizql_http_request`。
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`。
    3. `endpointName = getSessionTempFile`。

![ドロップダウン メニューには、画像、データ、PDF などのファイル形式オプションが含まれています。](/tableau/current/ja-jp/online/ja-jp/Img/export_from_view.png)