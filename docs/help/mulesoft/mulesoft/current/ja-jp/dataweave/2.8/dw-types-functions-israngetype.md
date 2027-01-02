---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42c75bc1ea9e5622954bd247ebe99630eaac75fc7e150727a6f5d102b80a6192
title: isRangeType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-types-functions-israngetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-types-functions-israngetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e24ad775b5b7a869faf7bb24a8ed03bd03e00cd4e69864c20251534ca1b4c0df
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# isRangeType

## [](#israngetype1)isRangeType(t: Type): Boolean

入力が Range (範囲) 型の場合は ​`true`​ を返します。

_DataWeave バージョン 2.3.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>t</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックするデータ型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`isRangeType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ARange = Range
output application/json
---
{
   a: isRangeType(ARange),
   b: isRangeType(Range),
   c: isRangeType(String),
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