---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 423198106de9bb9a6ff06a57eb088c3eab73a4460150f2ae00d005266234de2b
title: 統合スキーマおよび診断データの取得
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/retrieve-unified-schema.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/retrieve-unified-schema
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9974e1335cb074135a0dd43e534b5bc85ac26db96f505adcb04596959c7d45d4
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# 統合スキーマおよび診断データの取得

統合スキーマのコピーを取得する場合は、クエリエディターからダウンロードするか、サードパーティの API クライアントを使用します。診断データは、DataGraph の ​**\[List of API added (追加された API のリスト)\]**​ ページからダウンロードできます。

このスキーマは ​`.graphql`​ ファイルとしてダウンロードされます。診断データは JSON ファイルとしてダウンロードされます。

## [](#クエリエディターから統合スキーマをダウンロードする)クエリエディターから統合スキーマをダウンロードする

クエリエディターからスキーマをダウンロードするには、​[「コンシューマー」、「コントリビューター」、「管理者」のいずれかの権限](https://docs.mulesoft.com/jp/datagraph/permissions)​が必要です。

1. クエリエディターに移動します。
2. アクションメニュー (​**…​**​) から、​**\[Download Schema (スキーマをダウンロード)\]**​ を選択します。

## [](#api-クライアントを使用した統合スキーマの取得)API クライアントを使用した統合スキーマの取得

統合スキーマのコピーを取得するには、次のものが必要です。

- 統合スキーマのグラフエンドポイント。Anypoint DataGraph のホームページで取得できます。
- 統合スキーマの照会に使用する ​`client_id`​ と ​`client_secret`​ の値。API Manager の ​[\[Client Applications (クライアントアプリケーション)](https://docs.mulesoft.com/jp/api-manager/latest/datagraph-viewing-application-contracts)\]​ ページで取得できます。

任意の API クライアントで、次の情報を指定した GET 要求を実行します。

- `/schema`​ が付加されている統合スキーマのグラフエンドポイント
- 各自の ​`client_id`​ ヘッダーと ​`client_secret`​ ヘッダー

完全なコマンドは次のようになります。

```copy
curl https://<GRAPH_ENDPOINT>/schema \
-H 'client_id: <YOUR_CLIENT_ID>' \
-H 'client_secret: <YOUR_CLIENT_SECRET>'
```

## [](#診断データをダウンロードする)診断データをダウンロードする

診断データをダウンロードするときに、DataGraph ではその環境に追加した API ソースの診断データがダウンロードされます。

ソース API をダウンロードするには、​[コントリビューターまたは管理者権限](https://docs.mulesoft.com/jp/datagraph/permissions)​が必要です。

1. **\[List of APIs added (追加された API のリスト)\]**​ ページに移動します。
2. API リストの右隅で、​**\[…​\]**​ > ​**\[Download Diagnostic Data (診断データをダウンロード)\]**​ をクリックします。