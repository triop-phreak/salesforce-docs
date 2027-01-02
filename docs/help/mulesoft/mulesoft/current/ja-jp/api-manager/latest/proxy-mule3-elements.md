---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e895dfee804a24aad0c19a938d98be1f7a176238f61d215a6ef8d9492d2c134c
title: Mule 3.x API プロキシでの内部 Mule HTTP ヘッダーの絞り込み
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/proxy-mule3-elements.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/proxy-mule3-elements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 99fa4f12b2b9f791149635c5f9f3fcb54367352606edc7369359924f15de00d2
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# Mule 3.x API プロキシでの内部 Mule HTTP ヘッダーの絞り込み

内部 Mule HTTP ヘッダーがバックエンド実装に漏洩したり、応答に含まれたりしないように、API プロキシはデフォルトで次の検索条件を使用します。

- 内部 Mule HTTP ヘッダーがバックエンド実装に漏洩しないようにする場合、次のようになります。
    
    `<custom-processor class="com.mulesoft.gateway.extension.ProxyRequestHeadersProcessor" />`​
- 内部 Mule HTTP ヘッダーが応答に含まれないようにする場合、次のようになります。
    
    `<custom-processor class="com.mulesoft.gateway.extension.ProxyResponseHeadersProcessor" />`​

現在、これらの検索条件ではカスタマイズを使用できません。

## [](#関連情報)関連情報

- [API プロキシ](https://docs.mulesoft.com/jp/api-manager/latest/api-proxy-landing-page)