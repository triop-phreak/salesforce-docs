---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f848b695910710a708843ec3c1b12cd6101e5a890d63990ab118ef4d1835e051
title: MongoDB Connector 6.3 のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mongodb-connector/6.3/mongodb-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/mongodb-connector/6.3/mongodb-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d5d3a9bbd8a83bdfd994810c4d61489805096a71cd636afba6f6f87dce0a01b8
description: MuleSoft Documentation Site
products:
  - MongoDB Connector
release: "6.3"
latest: true
---
# MongoDB Connector 6.3 のトラブルシューティング

MongoDB 用 Anypoint Connector (MongoDB Connector) をトラブルシューティングするには、スローされる一般的な例外メッセージの解釈について理解しておく必要があります。

Unresolved include directive in modules/ROOT/pages/mongodb-connector-troubleshooting.adoc - include::connectors::partial$ssl-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/mongodb-connector-troubleshooting.adoc - include::connectors::partial$verbose-exception-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/mongodb-connector-troubleshooting.adoc - include::connectors::partial$verbose-logs-com.adoc\[\]

## [](#スローされる一般的な例外メッセージの理解)スローされる一般的な例外メッセージの理解

スローされる一般的な例外メッセージとその解釈方法のリストを次に示します。

- MONGO:CONNECTIVITY
    
    Either a connection could not be established or there is a connectivity error. (接続を確立できなかったか、接続エラーがあります。)
- MONGO:CONSISTENCY\_ERROR
    
    The data is not consistent because the client cannot find a read after performing a write. (クライアントが書き込みを実行した後に読み取りを見つけることができないため、データに一貫性がありません。)
- MONGO:DUPLICATE\_ERROR
    
    There is a duplicate key. (重複するキーがあります。)
- MONGO:INVALID\_INPUT
    
    The provided input data for an operation is not valid. (操作で指定された入力データが無効です。)
- MONGO:NOT\_FOUND
    
    The server could not find the requested resource. (サーバーは要求されたリソースを見つけることができませんでした。)
- MONGO:PERMISSIONS\_DENIED
    
    A permission error occurred while accessing a collection in a database. (データベースのコレクションへのアクセス中に権限エラーが発生しました。)
- MONGO:RETRY\_EXHAUSTED
    
    The maximum number of retries for the operation is reached. (操作の最大再試行回数に達しました。)
- MONGO:TIMEOUT
    
    A specific request takes longer than the configuration timeout values. (特定の要求に設定タイムアウト値よりも長い時間がかかっています。)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MongoDB Connector リファレンス](https://docs.mulesoft.com/jp/mongodb-connector/6.3/mongodb-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)