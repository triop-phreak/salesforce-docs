---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b25b8457e2e7686b0e94f5211e0e2c1d8f6f231ffe635b85b7520cc2582e953
title: yesterday
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-yesterday.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-yesterday
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0cdcc112968ef71602616894b9650d394f300a1eaf8c913b9eaa5f1c098cfe3e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# yesterday

## [](#yesterday1)yesterday(): Date

昨日の日付を ​`Date`​ 型として返します。

_DataWeave バージョン 2.4.0 で導入されました。_​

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