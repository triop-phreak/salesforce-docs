---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf564cfd4c43a7dd711e26457a66bdd5de7bf7cfa8a9df4dcc4329b6140d3c45
title: イベント ステータスの取得
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/dm_tools_eventing.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c04e200f377bbd4d57467c96a61409e2f0f90917dd4c3a6f222fa654bfea968f
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[メイン コンテンツに進む](#main-content)

# イベント ステータスの取得

Tableau Server 環境で Tableau Catalog (または Tableau メタデータ API) を有効にした後、イベント API を使用してインデックス作成のパフォーマンスを測定できます。

以下に説明するステップは、サーバー管理者が実行する必要があります。

## ステップ 1: REST API を使用して認証する

イベント API にアクセスするには、まず Tableau Server に対して認証を行い、トークンを取得する必要があります。この操作は、Tableau REST API を使用してで実行できます。詳細については、REST API ヘルプの[「サインインとサインアウト (認証)」](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm)(英語) を参照してください。

または、管理者の認証資格情報を使用して Tableau Server にサインインできます。

## ステップ 2: GET 要求を実行する

次の GET 要求を行うか、URL をブラウザーに貼り付けます。

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### 応答のステータス値

次の値は、イベント API によって返されます。

- `contentType`は、最後にインデックスが作成されたコンテンツ タイプです。
- `queueSize`は、インデックス作成キュー内のアイテムの数です。キューのサイズが大きいほど、カタログまたはメタデータ API にアイテムが表示されるまでの時間が長くなります。時間の経過とともにキューのサイズが増加する場合は、インタラクティブなコンテナーとインデックス作成プロセスをサポートできるよう、バックグラウンダーの容量を調整する必要があります。詳細については、[非インタラクティブなマイクロサービス コンテナーのメモリ](https://help.tableau.com/current/server-linux/ja-jp/dm_catalog_enable.htm#Memory)を参照してください。
- `checkpointCreatedTime`は、最後にアイテムのインデックス作成が記録された時刻 (UTC) です。イベント API では、5 分ごとに最後にインデックスが作成されたアイテムがチェックされます。

### 応答例:

要求を実行すると JSON テキストが返されます。JSON を読みやすい形式で表示するには、JSON ビューアーまたはブラウザー アドオンを使用します。

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}