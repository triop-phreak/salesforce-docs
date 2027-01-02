---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa47128b09ada3ec08f7bc6a2e05e00c7ba14463013d4eb1c63f070eae8b284c
title: Sleep プロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/sleep-processor.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/sleep-processor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 251185fdbe3242e2b2f81695cb8a768cbb4e09fd7cc927d9304b6c4b8820bf5b
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
# Sleep プロセッサー

Sleep プロセッサーでは、テストを一定期間一時停止できます。このプロセッサーを使用して、フローの処理の遅延をシミュレーションできます。

```xml
<munit-tools:sleep time="100" timeUnit="MILLISECONDS"/>
```

`time`​

スリープするまでにテストで待機する時間単位の数値。

`timeUnit`​

`time`​ 値の測定単位。

可能な値:

- `MILLISECONDS`​ (デフォルト)
- `MICROSECONDS`​
- `MINUTES`​
- `NANOSECONDS`​
- `SECONDS`​
- `HOURS`