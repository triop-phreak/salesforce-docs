---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 934c916377f631820132479316b321fb4ce119603e7a10b402e1cc276682286b
title: チャージバック レポート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9707fd0c827b883d2ae169cd39c6da460b46f19ef544ddbdcefd0605a7e4ae1
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# チャージバック レポート

チャージバック レポートは、プロジェクトごとまたはサイトごとの利用状況を示し、_\[管理\]_ メニューから許可されたユーザーが使用できます。このレポートは生成された抽出を使用して Tableau ワークブックとして生成され、ユーザーは必要に応じ、レポートの変更や抽出の再利用を行うことができます。

_\[Chargeback Overview (チャージバックの概要)\]_ ワークシートには、サイトやプロジェクトに基づいてさまざまなメトリクスの内訳が表示されます。

![概要](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-rpts-chgback_overview.png)

概要

ドル建ての金額は、\[合計費用\] フィールドを使用し、各メトリクスのコスト加重を調整してカスタマイズできます。

プロジェクトまたはサイトをクリックすると、そのプロジェクト/サイト用のカスタマイズされた請求書形式の詳細レポートに移動します。

![詳細](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-rpts-chgback_detail.png)

詳細

## セキュリティ

ユーザー アクセスは、_\[Generate Chargeback Reports (チャージバック レポートの作成)\]_ サーバー ロールを使用して制御されます。

## データの生成

チャージバック レポートのデータは、次のデータ セットに含まれるメトリクスを使用して、日次レベルで集計されます。

 
| メトリクス | 説明 |
| --- | --- |
| 抽出ファイルの利用状況 | 抽出ファイルのサイズは、1 日に 1 回だけ収集されます (キロバイト単位)。既定のレポートでは、プロジェクト/サイト間での比率/比較の目的で、単純に指定した期間で合計処理されます。 |
| 抽出のクエリ期間 | 抽出ファイルに対するクエリが実行され、日次で合計処理されるのに要した時間 (ミリ秒単位)。 |
| 抽出更新のタスク期間 | 抽出更新のバックグラウンド タスクが実行され、日次で合計処理されるのに要した時間 (ミリ秒単位)。 |
| クエリ期間 | クエリが実行され、日次で合計処理されるのに要した時間 (ミリ秒単位)。これには、抽出クエリと非抽出クエリの両方が含まれます。 |
| ビューの要求期間 | ビューのレンダリングに対する要求が実行され、日次で合計処理されるのに要した時間 (ミリ秒単位)。これには、ビューのレンダリングをブロックしたデータ クエリの期間が含まれます。 |

### 実行可能なユーザー

**"Server/Environment Management (サーバー/環境管理)"** の役割を持つ Resource Monitoring Tool 管理者や Resource Monitoring Tool ユーザー。