---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac3254ff5746d8fdcbc59798cb33c90ac20a09a06dd333adc5aacb391752acdb
title: Fail イベントプロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/fail-event-processor.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/fail-event-processor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5cb34bb75ce7a890c26daaaafd41d709720a19908b51c92d047016bf77cd7bae
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
# Fail イベントプロセッサー

Fail イベントプロセッサーでは、意図的にテストを失敗させることができます。これは、そのポイントに達した場合にテストが 失敗することを検証するのに役立ちます。

```xml
<munit-tools:fail
  message="This should fail"/>
```

message 項目は省略可能で、アサーションが失敗したときに表示するエラーメッセージを定義します。 このプロセッサーは ​`java.lang.AssertionError`​ をスローします。