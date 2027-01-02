---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 316a4584020e08262848ef1f70fabc21b46fb3d3fe4369034164157114efffb1
title: valuesOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-valuesof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-valuesof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc80bc28e6cb438bb6247fb850f51848035004b168faf4ec38c15be46471dc5e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# valuesOf

## [](#valuesof1)valuesOf(​{ (K)?: V }​): Array<V>

オブジェクト内のキー-値ペアからの値の配列を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>obj</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力オブジェクト内のキー - 値ペアの値を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "valuesOf" : valuesOf({a: true, b: 1}) }
```

#### [](#出力)出力

```JSON
{ "valuesOf" : [true,1] }
```