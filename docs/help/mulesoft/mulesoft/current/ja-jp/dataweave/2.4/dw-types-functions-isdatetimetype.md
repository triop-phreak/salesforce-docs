---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fbe779eeab0c28857e868569367cd894ec7dcb5c0880af7c6c7b5def36a99c8
title: isDateTimeType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-isdatetimetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-isdatetimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2ae520ff4d2f3829788d306c5fec5a7f1c05a4ad73af06c1e1a671c1b8cc3f1b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isDateTimeType

## [](#isdatetimetype1)isDateTimeType(t: Type): Boolean

入力が DateTime (日時) 型の場合は ​`true`​ を返します。

_DataWeave バージョン 2.3.0 で導入されました。_​

### [](#パラメーター)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>t</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックするデータ型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`isDateTimeType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ADateTime = DateTime
output application/json
---
{
   a: isDateTimeType(ADateTime),
   b: isDateTimeType(DateTime),
   c: isDateTimeType(String),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": true,
  "c": false
}
```