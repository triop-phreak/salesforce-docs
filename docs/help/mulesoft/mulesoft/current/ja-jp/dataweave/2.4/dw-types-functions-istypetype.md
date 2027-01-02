---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eca4bd1dbc1ad34a4688198fecc6af6a181f8d7844d9ea7ae74c7cc4a2382727
title: isTypeType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-istypetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-istypetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f95a911a7ccb3d097f8664fb3cf963ea48b6a0b0f8facefb593f87a1264e8293
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isTypeType

## [](#istypetype1)isTypeType(t: Type): Boolean

入力が Type (データ型) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isTypeType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = Type
output application/json
---
{
   a: isTypeType(AType),
   b: isTypeType(Type),
   c: isTypeType(String),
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