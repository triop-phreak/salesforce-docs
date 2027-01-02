---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbfc1026cde2ac44632954d7675eb518e7adb6249c6af41b11cf7103b445aad2
title: today
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-dates-functions-today.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-dates-functions-today
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2717f992b1c81ce082ae3c53ac2824aa848200aaca0af6059382af731b2c9bf4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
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