---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: f34d3ecd6ce2bf2f5857aa081603f7c19fba7d531bcc19c2bc56324478303cd8
title: インタラクションプロセスフロー
collection: architect
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/current/ja-jp/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-interaction-process-flow.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: 8c357af0cc62e9aa97c0dfc7ca116c4ef73e7c026d6b19fbee53a7f6b1c099bd
products:
  - 参照図
  - Architect Site Content Repo
---
# インタラクションプロセスフロー

インタラクションプロセスフロー図は、システムコンポーネント、サービス、ユーザー間のインタラクション、データフロー、プロセスステップの順序を示しています。これらの図は、アーキテクトと開発者が、システムのさまざまな部分でどのように通信し、イベントがアーキテクチャをどのように伝播し、非同期プロセスと同期プロセスがどのようにオーケストレーションされるかを理解するのに役立ちます。システムの動作の把握、ボトルネックの特定、プロセスフローの最適化に不可欠なドキュメントが提供されます。

このセクションには、インタラクションプロセスフローに関連する 6 つの参照図が含まれています。

| 図の名前                                                                                                                        | 説明                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [プラットフォームイベントを介した非同期処理](https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/asynchronous-processing-via-platform-events) | プラットフォームイベントでの非同期処理のしくみを示します。バスに公開されたイベントは、購読者によって処理のためにコンシュームされます。                              |
| [Claim Check](https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/claim-check)                                                                 | レコードが変更されたときに公開されるイベントを表示します。イベントのメッセージボディはデータベースに保存され、参照のみがメッセージバスを介して渡されます。 |
| [本顧客パーソナライズフロー](https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/customer-personalization-flow)                             | パーソナライズエンジンから配送システムまでのエンドツーエンドの情報フローに関連する時間ベースのやりとりが表示されます。             |
| [Http を介した外部インテグレーション](https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/external-integrations-via-http)                           | HTTP プロトコルを使用した外部インテグレーションを示す『Building Forms Decision Guide (フォーム作成決定ガイド)』のソリューションアーキテクチャ図の例。                                   |
| [ホスピタリティロイヤルティ管理プロセス](https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/hospitality-loyalty-management-process)           | ホスピタリティロイヤルティ管理プロセスにおけるシステムの時間ベースのインタラクションを表示します。                                                                                    |
| [キューイング](https://architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/queuing)                                                                         | キューに公開および書き込まれるイベントと、登録者がイベントを順番に処理する様子を表すキューパターンの例を示しています。                       |
