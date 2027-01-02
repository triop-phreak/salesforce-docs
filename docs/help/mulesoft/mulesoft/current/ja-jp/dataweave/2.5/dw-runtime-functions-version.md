---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2124359e6b9c86e8a589b27eaf15b7a3bd7a6ca431aea9d965f9cb2e9ee7698e
title: version
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-runtime-functions-version.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-runtime-functions-version
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dcfc67d1420778770809268bd7d088b856584180324156d314ccc30465685758
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# version

## [](#version1)version(): String

現在実行中の DataWeave バージョンを返します。

_DataWeave バージョン 2.5.0 で導入されました。_

### [](#例)例

次の例では、DataWeave バージョンを返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::Runtime
output application/json
---
version()
```

#### [](#出力)出力

```Json
"2.5"
```