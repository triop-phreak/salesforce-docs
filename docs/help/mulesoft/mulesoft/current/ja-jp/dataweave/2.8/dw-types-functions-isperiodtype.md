---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 549f793452aec6434fbff42c9d9ef0e29ed76a889a62d1a1c27c3c8cc83cdb69
title: isPeriodType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-types-functions-isperiodtype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-types-functions-isperiodtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da17aaa5396d90d9d4d524a6aeca357a569fe6e8db01bbff4c5cec96d4e4d0a4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# isPeriodType

## [](#isperiodtype1)isPeriodType(t: Type): Boolean

入力が Period (期間) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isPeriodType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type APeriod = Period
output application/json
---
{
   a: isPeriodType(APeriod),
   b: isPeriodType(Period),
   c: isPeriodType(String),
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