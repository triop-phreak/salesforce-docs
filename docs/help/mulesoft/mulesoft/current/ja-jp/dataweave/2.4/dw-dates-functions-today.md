---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59042ab6f4ec99f92db40b9c3907ff634cdb7c6238d7368d01ae28e87ec6c4b5
title: today
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-today.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-today
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb9a4eda3a45286ffedec05ac57c714ec9f0436257923f280df584c2b36a131a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# today

## [](#today1)today(): Date

今日の日付を ​`Date`​ 型として返します。

_DataWeave バージョン 2.4.0 で導入されました。_​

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