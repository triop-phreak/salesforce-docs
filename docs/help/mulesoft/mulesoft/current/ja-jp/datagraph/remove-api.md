---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42c41d4b66360a8c44b1c4f95a8afa1a0dfcbb75e431317cead498f6f4f2fa27
title: 統合スキーマからの API の削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/remove-api.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/remove-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cafbdf123f492a1b5ca4eacd46a96bef523a9451a5a9dee853e58388c547a4d3
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# 統合スキーマからの API の削除

必要に応じて、統合スキーマから API を削除できます。たとえば、API を削除して新しいバージョンを追加したり、基盤となる REST API が存在しなくなった場合に API を削除したりします。

ただし、統合スキーマから API を削除する場合、次の機能が停止する点に注意してください。

- 削除した API スキーマの種別とのマージおよびリンク
- 削除した API スキーマの種別と項目を照会する既存のクエリ

API を削除する手順は、次のとおりです。

1. **\[List of API added (追加された API のリスト)\]**​ をクリックし、削除する API を選択します。
2. **\[Remove API (API を削除)\]**​ をクリックして、​**\[Apply Changes (変更を適用)\]**​ をクリックします。

## [](#関連リソース)関連リソース

- [DataGraph 状況の概要](https://docs.mulesoft.com/jp/datagraph/status-updates)
- [統合スキーマに追加するために API スキーマを編集](https://docs.mulesoft.com/jp/datagraph/edit-schema)