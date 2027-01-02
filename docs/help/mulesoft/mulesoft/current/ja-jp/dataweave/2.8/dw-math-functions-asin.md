---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41c2eb2f37487b2b72cd07783eade6b444469604634f086cf7f4245a9c71be78
title: asin
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-math-functions-asin.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-math-functions-asin
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2425d0758c098b36a355a62a49ef797a279f2a6549e01ee9360b38b73c494fd7
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# asin

## [](#asin1)asin(angle: Number): Number | NaN

`-pi/2`​ から ​`pi/2`​ までの逆正弦値を返します。

入力の絶対値が 1 より大きい場合、結果は ​`null`​ になります。

_DataWeave バージョン 2.4.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>angle</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>逆正弦値に変換する数値。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`asin`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
  "asin0": asin(0),
  "asin13": asin(0.13),
  "asin-1": asin(-1),
  "asin1.1": asin(1.1)
}
```

#### [](#出力)出力

```Json
{
   "asin0": 0.0,
   "asin13": 0.1303689797031455,
   "asin-1": -1.5707963267948966,
   "asin1.1": null
 }
```