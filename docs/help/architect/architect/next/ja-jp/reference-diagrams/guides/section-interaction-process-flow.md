---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5abb15f9c7c746006b5b37002e514fa276b30403d1adf522acc9ad5fb31511c1
title: インタラクションプロセスフロー
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 839cc43c2742a44519c60267332123d5fd41313defa0ff10e47bc4b2e9c911b0
products:
  - 参照図
  - Architect Site Content Repo
---
# インタラクションプロセスフロー

インタラクションプロセスフロー図は、システムコンポーネント、サービス、ユーザー間のインタラクション、データフロー、プロセスステップの順序を示しています。これらの図は、アーキテクトと開発者が、システムのさまざまな部分でどのように通信し、イベントがアーキテクチャをどのように伝播し、非同期プロセスと同期プロセスがどのようにオーケストレーションされるかを理解するのに役立ちます。システムの動作の把握、ボトルネックの特定、プロセスフローの最適化に不可欠なドキュメントが提供されます。

このセクションには、インタラクションプロセスフローに関連する 6 つの参照図が含まれています。

| 図の名前                                                                                                                        | 説明                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [プラットフォームイベントを介した非同期処理](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/asynchronous-processing-via-platform-events) | プラットフォームイベントでの非同期処理のしくみを示します。バスに公開されたイベントは、購読者によって処理のためにコンシュームされます。                              |
| [Claim Check](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/claim-check)                                                                 | レコードが変更されたときに公開されるイベントを表示します。イベントのメッセージボディはデータベースに保存され、参照のみがメッセージバスを介して渡されます。 |
| [本顧客パーソナライズフロー](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/customer-personalization-flow)                             | パーソナライズエンジンから配送システムまでのエンドツーエンドの情報フローに関連する時間ベースのやりとりが表示されます。             |
| [Http を介した外部インテグレーション](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/external-integrations-via-http)                           | HTTP プロトコルを使用した外部インテグレーションを示す『Building Forms Decision Guide (フォーム作成決定ガイド)』のソリューションアーキテクチャ図の例。                                   |
| [ホスピタリティロイヤルティ管理プロセス](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/hospitality-loyalty-management-process)           | ホスピタリティロイヤルティ管理プロセスにおけるシステムの時間ベースのインタラクションを表示します。                                                                                    |
| [キューイング](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/queuing)                                                                         | キューに公開および書き込まれるイベントと、登録者がイベントを順番に処理する様子を表すキューパターンの例を示しています。                       |
