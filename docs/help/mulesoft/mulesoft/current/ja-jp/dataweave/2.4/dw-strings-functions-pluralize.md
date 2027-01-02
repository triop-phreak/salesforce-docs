---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f5236ea521bcc43217d465f5037747145fcd59864c7816c818d2085e93dac7e6
title: pluralize
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-strings-functions-pluralize.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-strings-functions-pluralize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52239918e11df3a2a6a736ba92d244f6f9541ddc346a2f67c61fdaacbfa5d87c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# pluralize

## [](#pluralize1)pluralize(text: String): String

単数形の文字列を複数形にします。

入力がすでに複数形 (「boxes」など) の場合、出力は入力と一致します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">複数形にする文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力文字列「box」を複数形にして「boxes」を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
 { "pluralize" : pluralize("box") }
```

#### [](#出力)出力

```JSON
{ "pluralize" : "boxes" }
```

## [](#pluralize2)pluralize(text: Null): Null

`pluralize`​ を ​`null`​ 値に使用できるようにするヘルパー関数。