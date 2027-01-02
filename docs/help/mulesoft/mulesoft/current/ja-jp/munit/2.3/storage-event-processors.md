---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 24ce24ee250c6cf882999f7a4a1d13c6d751c19f97ed70fae90ca2e9c43c734f
title: Storage イベントプロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/storage-event-processors.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/storage-event-processors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e26d44a4c1240f98cac207379516bf3dc85aa64332c414826a4d6730a9c1282e
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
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