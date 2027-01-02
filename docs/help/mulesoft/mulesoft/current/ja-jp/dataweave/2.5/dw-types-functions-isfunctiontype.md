---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2258893893620c12e2c96ce2eea250efcae79c3ff881e8cf499a5e6a2f90ef7
title: isFunctionType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-types-functions-isfunctiontype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-types-functions-isfunctiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f56a4d0726bc67343610fa48a738e94d697b98bb8295b45acb8af5f0a3fb0bc6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# isFunctionType

## [](#isfunctiontype1)isFunctionType(t: Type): Boolean

入力が Function (関数) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isFunctionType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AFunction = (String) -> String
output application/json
---
{
   a: isFunctionType(AFunction),
   b: isFunctionType(Boolean)
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```