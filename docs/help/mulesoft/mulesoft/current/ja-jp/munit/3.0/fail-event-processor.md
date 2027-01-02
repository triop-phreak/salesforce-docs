---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 24710514ef67a23a68db03e5a94d616c0d77b1ac870c2c2bad97e8d1f6f96d1a
title: Fail イベントプロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/fail-event-processor.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/fail-event-processor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5cb34bb75ce7a890c26daaaafd41d709720a19908b51c92d047016bf77cd7bae
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
latest: false
---
# Fail イベントプロセッサー

Fail イベントプロセッサーでは、意図的にテストを失敗させることができます。これは、そのポイントに達した場合にテストが 失敗することを検証するのに役立ちます。

```xml
<munit-tools:fail
  message="This should fail"/>
```

message 項目は省略可能で、アサーションが失敗したときに表示するエラーメッセージを定義します。 このプロセッサーは ​`java.lang.AssertionError`​ をスローします。