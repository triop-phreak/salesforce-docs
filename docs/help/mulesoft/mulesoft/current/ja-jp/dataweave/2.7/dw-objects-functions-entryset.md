---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a163ead5b8187559951de4c933fb056ea28db1d7fb43719cbdfca7dfe3c0bb8e
title: entrySet
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-objects-functions-entryset.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-objects-functions-entryset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 92aa20d02e6d85f03c837aac837d4db96a35b624cfb7f73a6188d0ce0cea22dc
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# entrySet

## [](#entryset1)entrySet<T <: Object>(obj: T): Array<{| key: Key, value: Any, attributes: Object |}>

入力オブジェクトのキー、値、任意の属性を表すキー - 値ペアの配列を返します。

_この関数は​**非推奨**​です。代わりに ​[dw::Core::entriesOf](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-entriesof)​ を使用してください。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock">表す対象の ​<code>Object</code>​。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、変数 ​`myVar`​ で指定されたオブジェクトのキー、値、属性を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Objects
var myVar = read('<xml attr="x"><a>true</a><b>1</b></xml>', 'application/xml')
output application/json
---
{ "entrySet" : entrySet(myVar) }
```

#### [](#出力)出力

```JSON
{
  "entrySet": [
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