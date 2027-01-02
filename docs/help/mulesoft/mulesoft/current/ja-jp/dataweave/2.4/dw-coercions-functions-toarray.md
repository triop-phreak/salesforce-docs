---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d101ab8da89bdad6ce48f6c9fb7a0a3cc6785a453de289e68e65d031c801bc69
title: toArray
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-coercions-functions-toarray.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-toarray
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6c56e23c3639f3c01aaeeb59fe0494c477ac5704a3d28e41772089ee74653b3a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# toArray

## [](#toarray1)toArray(@StreamCapable text: String): Array<String>

`String`​ 値を文字の ​`Array`​ に分割します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字の ​<code>Array</code>​ に変換する ​<code>String</code>​ 値 (​<code>Array&lt;String&gt;</code>​ 型)。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`toArray`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/json indent=false
---
{
  a: toArray(""),
  b: toArray("hola")
}
```

#### [](#出力)出力

```Json
{"a": [],"b": ["h","o","l","a"]}
```