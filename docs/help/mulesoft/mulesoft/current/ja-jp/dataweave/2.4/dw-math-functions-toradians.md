---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d5d3a202cabc4da926caf90ea7d0a46c0f0a137fed2c4728f0fb50e498216c6
title: toRadians
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-math-functions-toradians.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-math-functions-toradians
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 436c8e14f54780ebad1145409bc67e9ff051f0c7a4c009648bd75a734f1af432
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# toRadians

## [](#toradians1)toRadians(angdeg: Number): Number

角度の特定の度数をほぼ同じラジアン数に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>angdeg</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ラジアンに変換する度数。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`toRadians`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
  "toRadians10":  toRadians(10),
  "toRadians013": toRadians(0.13),
  "toRadians-20": toRadians(-20)
}
```

#### [](#出力)出力

```Json
{
   "toRadians10": 0.1745329251994329576922222222222222,
   "toRadians013": 0.002268928027592628449998888888888889,
   "toRadians-20": -0.3490658503988659153844444444444444
 }
```