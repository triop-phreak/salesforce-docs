---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63c579d88f49b2c67cde825f3d8fb855f257c2d7b3b5781f2157a0ae2db5b451
title: yesterday
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-dates-functions-yesterday.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-dates-functions-yesterday
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dabc8a2ce378383df57dede8d209fa2ef3d2b669fa9eceec77abee812d18024
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# yesterday

## [](#yesterday1)yesterday(): Date

昨日の日付を ​`Date`​ 型として返します。

_DataWeave バージョン 2.4.0 で導入されました。_

### [](#例)例

次の例では、​`yesterday`​ 関数の出力を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
yesterday()
```

#### [](#出力)出力

```Json
"2021-05-14"
```