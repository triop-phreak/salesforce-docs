---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c6ad9d568d44a399ed0342a576efc13729cece9fa541a07c78257972530baec7
title: uuid
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-uuid.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-uuid
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9670a13e192dda6e302297cda85189ac2c2066ea51c6e0ef0d7e53a99e5eda07
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# uuid

## [](#uuid1)uuid(): String

取得元として乱数を使用して、v4 UUID を返します。

### [](#例)例

この例では、ランダムな v4 UUID を生成します。

#### [](#ソース)ソース

%dw 2.0
output application/json
---
uuid()

#### [](#出力)出力

```JSON
"7cc64d24-f2ad-4d43-8893-fa24a0789a99"
```