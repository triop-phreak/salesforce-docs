---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b761fd657c6d07b69b16a627c8addc02bee5123233c8c780909bbb056c032184
title: API Manager の Mule API Analytics チャートの使用方法の確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/analytics-chart.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/analytics-chart
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f2a179085b8a432a372573739988af4fb72479f591012e0a5d018130119702e1
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API Manager の Mule API Analytics チャートの使用方法の確認

Mule API Analytics では、要求、上位のアプリケーション、およびレイテンシー (1 時間、3 時間、1 日、7 日、1 か月) の概要がチャート形式で提供されます。このデータは 30 日間使用できます。Mule API Analytics チャートを表示するには、API Manager で、デプロイされた API のインスタンス名をクリックします。

**注意:**​ Mule API Analytics チャートを表示するには、ユーザーに​`「API 設定の表示」`​権限が必要です。​[権限の設定方法](https://docs.mulesoft.com/jp/api-manager/latest/environment-permission-task)​を参照してください。

## [](#要求の概要チャートの確認)要求の概要チャートの確認

要求の概要チャートには、選択した期間における API インスタンスへの要求数の合計が表示されます。このチャートには、W3C で規定された HTTP 状況コードが表示されます。次に例を示します。

![2017 年 6 月 1 日の合計要求数を 1 時間ごとに表示した概要チャート。](/mulesoft/current/ja-jp/api-manager/latest/_images/request-analytics.png)

次のグラフ線が提供されています。

- 緑 - 1xx ～ 3xx の状況コードを返した成功要求。
- 濃い灰色 - 4xx の状況コードを返した、クライアントの失敗要求。
- 青 - 5xx の状況コードを返した、サーバーの失敗要求。

## [](#上位のアプリケーションの概要チャートの確認)上位のアプリケーションの概要チャートの確認

上位のアプリケーションの概要チャートには、API インスタンスへの要求数が、その API インスタンスをコールした上位 5 個のアプリケーション別に表示されます。各色は、API にアクセスした上位 5 個の各アプリケーションを表します。Y 軸は API インスタンスのコール数です。

このグラフには、選択した期間における要求数が表示されます。次に例を示します。

![2017 年 6 月 1 日の上位 5 件のアプリケーションの要求数を 1 時間ごとに表示した概要チャート。](/mulesoft/current/ja-jp/api-manager/latest/_images/top-apps-analytics.png)

## [](#レイテンシーの概要チャートの確認)レイテンシーの概要チャートの確認

レイテンシーの概要チャートには、選択した期間における API レイテンシーの平均が表示されます。このレイテンシーが長いほど、パフォーマンスが低下します。チャートの Y 軸には、平均レイテンシーがミリ秒 (ms) 単位で示されます。

次の例は、1 時間の最低の平均パフォーマンスが午前 8 時 30 分に発生したことを示しています。

![チャートでもっとも高いポイントの平均レイテンシー (午前 8 時 30 分) を示すレイテンシー概要チャート。](/mulesoft/current/ja-jp/api-manager/latest/_images/performance-analytics.png)

## [](#チャートにポリシー違反を含める)チャートにポリシー違反を含める

**注意:**​ ポリシーを参照したり、ポリシー違反アラートを編集したりするには、ユーザーに​`「ポリシーの参照」`​権限セットが必要です。

ポリシー違反の追跡を有効または無効にするには、Mule API Analytics チャート画面で \[Include Policy Violations (ポリシー違反を含む)\] チェックボックスを選択します。このチャートには、ポリシーにより拒否されたまたは拒否されなかったトラフィックが表示されます。

![「Include Policy Violations (ポリシー違反を含む)」チェックボックスがコールアウトで示された分析チャート画面。](/mulesoft/current/ja-jp/api-manager/latest/_images/policy-violations-dashboard.png)

## [](#関連情報)関連情報

- [権限の設定](https://docs.mulesoft.com/jp/api-manager/latest/environment-permission-task)