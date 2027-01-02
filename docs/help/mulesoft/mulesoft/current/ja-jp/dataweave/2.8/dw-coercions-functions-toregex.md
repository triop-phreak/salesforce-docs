---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6d63aa5fe396275ece5a3e1472972cb537f73951fce11865f742bbc529dbd89d
title: toRegex
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-coercions-functions-toregex.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-coercions-functions-toregex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34b47358eb78911229f1cbd5b74181e122459d7df98b51fec39d234e67304e0b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# toRegex

## [](#toregex1)toRegex(str: String): Regex

`String`​ 値を ​`Regex`​ 値に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>str</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Regex</code>​ 値に変換する ​<code>String</code>​ 値。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`toRegex`​ の動作を示します。 `application/dw`​ 形式の出力が生成されます。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/dw
---
{
  toRegexEx1: toRegex("a-Z"),
  toRegexEx2: toRegex("0-9+")
}
```

#### [](#出力)出力

```DataWeave
{
  toRegexEx1: /a-Z/,
  toRegexEx2: /0-9+/
}
```