---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f631e31e07503ac81169770ff2fc20185b442311d17a111f3ba248d1d02c4d0c
title: Object Store Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/object-store-connector/1.1/index.md
canonical_url: https://docs.mulesoft.com/jp/object-store-connector/1.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b2185d18b226616ef6741980633af7a4719cda48a61edd94aee1891a6a29622
description: MuleSoft Documentation Site
products:
  - Object Store Connector
release: "1.1"
latest: false
---
# Object Store Connector

**リファレンス:**​ ​[Object Store Connector リファレンス](https://docs.mulesoft.com/jp/object-store-connector/1.1/object-store-connector-reference)

Object Store Connector は、シンプルなキー-値ストレージを可能にする Mule コンポーネントです。多種多様なユースケースに使用できますが、主に次の場合を対象に設計されています。

- ウォーターマークなど、同期情報を保存する。
- アクセストークンなど、一時的な情報を保存する。
- ユーザー情報を保存する。

さらに、Mule Runtime はオブジェクトストアを使用して独自のコンポーネントの一部をサポートしています。たとえば次のようなものがあります。

- Cache モジュールはオブジェクトストアを使用してすべてのキャッシュデータを管理します。
- OAuth Module (およびすべての OAuth 対応コネクタ) は、オブジェクトストアを使用してアクセストークンと更新トークンを保存します。

## [](#オブジェクトストアの制限事項)オブジェクトストアの制限事項

オブジェクトストアは、万能のデータストレージソリューションではありません。データベースの代わりにはならず、すべてのユースケースに適しているわけではありません。何よりも重要なのは、トランザクション型のアクセスと変更をサポートしていない点です。 [ACID](https://en.wikipedia.org/wiki/ACID)​ セマンティクスが必要なユースケースの場合、または同じキーを並行して更新することが期待される場合は、別のソリューションを検討してください。

## [](#デフォルトオブジェクトストアの使用)デフォルトオブジェクトストアの使用

各 Mule アプリケーションには、デフォルトで、​_設定不要_​で常にアプリケーションが使用できる永続的なオブジェクトストアがあります。フローはこれを使用してデータを保持し、共有できます。

デフォルトオブジェクトストアを使用する場合、オブジェクトストアの ​`key`​ を指定できます。その際、オブジェクトストア操作用のオブジェクトストア参照を選択または作成したり、オブジェクトストアコンポーネントの XML 要素に ​`objectStore`​ 属性を指定したりする必要はありません。

Mule アプリケーションは Anypoint Platform Runtime Manager を使用して CloudHub ワーカーにデプロイされますが、デフォルトオブジェクトストアのコンテンツはアプリケーションの ​**\[Application Data (アプリケーションデータ)\]**​ ページの Runtime Manager に表示されません。

重要なのは、Runtime Manager の \[Application Data (アプリケーションデータ)\] タブに表示されるオブジェクトストアは、デフォルトオブジェクトストアのみであると理解することです。

## [](#カスタムオブジェクトストアの使用)カスタムオブジェクトストアの使用

カスタムオブジェクトストアでは、​`objectStore`​ 属性を指定する必要があります。これらのオブジェクトストアは、デフォルトオブジェクトストアとは異なる動作をするように設定できます。たとえば、オブジェクトストアが永続的か (Mule Runtime がクラッシュしてもオブジェクトストアのデータは存続する)、一時的か (Mule Runtime がクラッシュするとデータは失われる) を指定できます。カスタムオブジェクトストアを定義する一般的な理由として次のようなものがあります。

- 情報を異なるオブジェクトストアに保存することで分割する。
- 次のような高度なオブジェクトストア機能を使用する。
    
    - 一時的/永続的ストレージ。
    - 存続期間 (TTL) の指定。
    - 最大容量の指定。
- 別のコンポーネントに別のオブジェクトストアを使用してデータを入力することで、共有状態を避ける。
- 別のコンポーネントに同じオブジェクトストアを使用してデータを入力することで、情報を共有する。

## [](#関連情報)関連情報

- [オブジェクトストアの定義](https://docs.mulesoft.com/jp/object-store-connector/1.1/object-store-to-define-a-new-os)
- [オブジェクトストアの情報の保存と取得](https://docs.mulesoft.com/jp/object-store-connector/1.1/object-store-to-store-and-retrieve)
- [例: ウォーターマーク](https://docs.mulesoft.com/jp/object-store-connector/1.1/object-store-to-watermark)
- [Object Store Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/object-store-connector-release-notes-mule-4)
- [Anypoint Exchange の Object Store Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-objectstore-connector/)