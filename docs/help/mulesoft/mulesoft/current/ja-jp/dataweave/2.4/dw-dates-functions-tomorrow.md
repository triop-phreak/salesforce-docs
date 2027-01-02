---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e84492e93fe8bdd7ed3b16f41758bc92b504496530a4c9eb20c8c5410461ffdd
title: tomorrow
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bec9a7ba95516bedded7d5f46ac47cb792e4ae4626b050efb201c41bba096976
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# tomorrow

## [](#tomorrow1)tomorrow(): Date

明日の日付を ​`Date`​ 型として返します。

_DataWeave バージョン 2.4.0 で導入されました。_​

### [](#例)例

次の例では、​`tomorrow`​ 関数の出力を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import tomorrow from dw::core::Dates
output application/json
---
tomorrow()
```

#### [](#出力)出力

```Json
"2021-05-16"
```