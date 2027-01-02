---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6a4476569e9cc5fe6f0c9096ca28b115fe787c411f9a478d24785f147150afbf
title: isReferenceType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isreferencetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isreferencetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 64acc8e9f511b202ded00abc39c1bc36ffab03930e3f0979049df65ea496c660
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isReferenceType

## [](#isreferencetype1)isReferenceType(Type): Boolean

入力種別が Reference (参照) 型の場合は ​`true`​ を返します。

_DataWeave 2.3.0 で導入されました。Mule 4.3 以降でサポートされます。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">t</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックするデータ型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`isReferenceType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::core::Types
 type AArray = Array<String> {n: 1}
 type AArray2 = Array<AArray>
 ---
 {
     a: isReferenceType( AArray),
     b: isReferenceType(arrayItem(AArray2)),
     c: isReferenceType(String)
 }
```

#### [](#出力)出力

```Json
{
  "a": false,
  "b": true,
  "c": false
}
```