---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd9e1fe08faf83ce1bd0683d5d432e2c92c85973f587baa62c9c7b2c872efa2f
title: Storage イベントプロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/storage-event-processors.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/storage-event-processors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e26d44a4c1240f98cac207379516bf3dc85aa64332c414826a4d6730a9c1282e
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
latest: false
---
# Storage イベントプロセッサー

Storage プロセッサーでは、テストの実行中に一時ストレージを管理できます。

すべてのストレージは、テストの終了直後にクリアされます。

## [](#store-operation)Store 操作

特定のキーに関連付けられている特定のデータを保存します。​`value`​ が設定されていない場合、デフォルトの ​`payload`​ になります。

```xml
<munit-tools:store key="myKey">
    <munit-tools:value>#[person : { name: 'John', lastName: 'Smith' }]</munit-tools:value>
</munit-tools:store>
```

## [](#retrieve-operation)Retrieve 操作

特定のキーに関連付けられているデータを取得します。

```xml
<munit-tools:retrieve key="myKey"/>
```

## [](#remove-operation)Remove 操作

特定のキーに関連付けられているデータを削除して返します。

```xml
<munit-tools:remove key="myKey"/>
```

## [](#clear-stored-data-operation)Clear stored data 操作

保存されているすべてのデータをクリアします。

```xml
<munit-tools:clear-stored-data/>
```