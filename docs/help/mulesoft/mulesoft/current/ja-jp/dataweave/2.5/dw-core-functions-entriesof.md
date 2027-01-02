---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e62332d06ecffeba99545bef37ce04d961ba336b357e7c410a0b7de6d91d6cc9
title: entriesOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-core-functions-entriesof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-core-functions-entriesof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a0692f87c8112cda70f2c3d508faea64e1d7b8b6e16a40f6029dc02a639e8c07
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# entriesOf

## [](#entriesof1)entriesOf<T <: Object>(obj: T): Array<{| key: Key, value: Any, attributes: Object |}>

入力オブジェクトのキー、値、任意の属性を表すキー - 値ペアの配列を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>obj</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明するオブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、変数 ​`myVar`​ で指定されたオブジェクトからキー、値、属性を返します。オブジェクトは ​`read`​ 関数への XML 入力です。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
var myVar = read('<xml attr="x"><a>true</a><b>1</b></xml>', 'application/xml')
output application/json
---
{ "entriesOf" : entriesOf(myVar) }
```

#### [](#出力)出力

```JSON
{
  "entriesOf": [
    {
       "key": "xml",
       "value": {
         "a": "true",
         "b": "1"
       },
       "attributes": {
         "attr": "x"
       }
    }
  ]
}
```

## [](#entriesof2)entriesOf(obj: Null): Null

`entriesOf`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_