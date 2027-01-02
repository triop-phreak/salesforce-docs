---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c31a01e93d1c9745f76e250a16d627ecb637281bf8461c4fe26423fb207e9ba
title: divideBy
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-arrays-functions-divideby.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-arrays-functions-divideby
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b03b16297eed839ba0e5fa7711c63bc540abb19cfffd0d84908b40b8f1a1eb6e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# divideBy

## [](#divideby1)divideBy(Array<T>, Number): Array<Array<T>>

配列を、指定数の要素が含まれるサブ配列に分割します。

入力配列内の要素数が指定数より少ない場合、 この関数は 1 つのサブ配列にそれらの要素を入力します。指定数より多い場合、 この関数は、必要な数のサブ配列に追加の 要素を入力します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>items</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力配列の項目。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>amount</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サブ配列あたりの許容される要素数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、指定された ​`amount`​ (数量) に基づいて配列をサブ配列に分割します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
---
{
  "divideBy" : [
      { "divideBy2" : [1, 2, 3, 4, 5] divideBy 2 },
      { "divideBy2" : [1, 2, 3, 4, 5, 6] divideBy 2 },
      { "divideBy3" : [1, 2, 3, 4, 5] divideBy 3 }
  ]
}
```

#### [](#出力)出力

```JSON
{
 "divideBy": [
  {
    "divideBy2": [
      [ 1, 2 ],
      [ 3, 4 ],
      [ 5 ]
    ]
  },
  {
    "divideBy2": [
      [ 1, 2 ],
      [ 3, 4 ],
      [ 5, 6 ]
    ]
  },
    {
      "divideBy3": [
        [ 1, 2, 3 ],
        [ 4, 5 ]
      ]
    }
 ]
}
```