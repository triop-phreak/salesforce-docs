---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 879a41154f09015609dd14020bf8c10a933d829cb78884f63ae524a169acc0d0
title: tomorrow
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67e5edbae690c4c0aba8a537ec04c4e1125122363df90c321be3540825606bda
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# tomorrow

## [](#tomorrow1)tomorrow(): Date

明日の日付を ​`Date`​ 型として返します。

_DataWeave バージョン 2.4.0 で導入されました。_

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