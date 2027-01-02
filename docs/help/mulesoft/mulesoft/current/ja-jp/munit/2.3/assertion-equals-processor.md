---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c68b8d6ca07a7a0468fce0139768f64e7d1d50ec121aa03eca0a72d5418b2a94
title: Assert Equals
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/assertion-equals-processor.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/assertion-equals-processor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f808bc2b3730bd5b0bc9c11e7cf1367233a798f665fb50ab5ba0070f09861657
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
# Assert Equals

Assert Equals プロセッサーでは、Mule イベントのコンテンツの状態を検証するためにアサーションを実行できます。このプロセッサーは、本番コードの実行後に Mule イベントを検証するために使用できます。

たとえば、ペイロードが特定の値と等しいことをアサートするため、次の方法で Assert-Equals プロセッサーを設定できます。

```xml
<munit-tools:assert-equals
  actual="#[payload]"
  expected="#[2]"
  message="The payload should be 2"/>
```

`expected`​ 属性が String (文字列) の場合、式を使用せずにリテラル値を指定できます。

```xml
<munit-tools:assert-equals
  actual="#[payload]"
  expected="Example"
  message="The payload should be 'Example'"/>
```

このアサーションが失敗すると、プロセッサーは ​`java.lang.AssertionError`​ をスローします。