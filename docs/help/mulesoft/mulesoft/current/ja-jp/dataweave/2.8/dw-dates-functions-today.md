---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3796cdfee68c2d7e8e357c82e3d39f567c10e77f9ce2fcd334a0b021854d2254
title: today
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-dates-functions-today.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-dates-functions-today
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2717f992b1c81ce082ae3c53ac2824aa848200aaca0af6059382af731b2c9bf4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# today

## [](#today1)today(): Date

今日の日付を ​`Date`​ 型として返します。

_DataWeave バージョン 2.4.0 で導入されました。_

### [](#例)例

次の例では、​`today`​ 関数の出力を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
today()
```

#### [](#出力)出力

```Json
"2021-05-15"
```