---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10bfc7fa542bfceac93b123150db438f435b3823a1ff57fca1f0b41c55ec5479
title: atan
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-math-functions-atan.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-math-functions-atan
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b6a076abdee387975ce1107352e91a262f57c0feec804422d3d5fc4792c1be40
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# atan

## [](#atan1)atan(angle: Number): Number

`-pi/2`​ から ​`pi/2`​ までの逆正接値を返します。

_DataWeave バージョン 2.4.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>angle</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>逆正接値に変換する数値。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`atan`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
  "atan0":  atan(0),
  "atan13": atan(0.13),
  "atan-1": atan(-1)
}
```

#### [](#出力)出力

```Json
{
   "atan0": 0.0,
   "atan13": 0.12927500404814307,
   "atan-1": -0.7853981633974483
}
```