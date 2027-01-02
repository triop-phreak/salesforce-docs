---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 111161c46bd7ab2c71952c10ae2b978e683a9f009c02df68c9e451f68efe17bf
title: 認識されないパートナーからの認識されない標準
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/ts-unrecognized-standard.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/ts-unrecognized-standard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8bd0ef19dfae422f23d9dc3ea98a0489465b78587ab9926b05026aa4a8c02f4
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# `認識されないパートナーからの認識されない標準`

場合によっては、Anypoint Partner Manager の \[Activity (アクティビティ)\] セクションに、このような追跡情報が表示されることがあります。

```xml
Unrecognized standard from unrecognized partner
Received <date>
File <name>
```

## [](#原因)原因

この情報は、次のいずれかの状況が発生した場合に \[Activity (アクティビティ)\] セクションに表示されます。

- Partner Manager でサポートされないデータ形式のトランスミッションが受信された: たとえば、受信エンドポイントでの PDF、画像などの受信時です。
- パートナーから有効な X12 ファイルが送信されたが、受け入れるメッセージフローを設定していなかった。
- パートナーを Anypoint Partner Manager でセットアップしていなかったため、認識しなかった。

## [](#解決策)解決策

このような状況が発生した場合は、そのパートナーに関連付けたメッセージフローに対応した有効な X12 形式のファイルをパートナーが送信していることを確認してください。