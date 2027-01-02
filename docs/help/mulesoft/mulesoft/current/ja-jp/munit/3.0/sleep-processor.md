---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d3933d8c9681b1fa8770cfa21a1da211a63d55b583425b03c1df41e0973feffa
title: Sleep プロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/sleep-processor.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/sleep-processor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4a4cd4d7e8b113172c2c03f1f291dafee5b3cb2b9caab5f5e29ab8cf9386aedd
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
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
- `MICROSECONDS`
- `MINUTES`
- `NANOSECONDS`
- `SECONDS`
- `HOURS`