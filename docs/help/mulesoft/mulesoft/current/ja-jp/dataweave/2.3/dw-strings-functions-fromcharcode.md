---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 075a146b1a78721f6e753171cdd5aa191660d66666c37c430f7ec92a3ad88ea2
title: fromCharCode
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-fromcharcode.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-fromcharcode
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6c02664f8bc03d6532ad086e7e55b6917544e8405a98f318afe7edfd1de09e88
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# fromCharCode

## [](#fromcharcode1)fromCharCode(Number): String

指定された Unicode に一致する文字を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>charCode</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力 Unicode (​<code>Number</code>​)。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、Unicode 番号 ​`117`​ を入力し、文字「u」を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "fromCharCode" : fromCharCode(117)
}
```

#### [](#出力)出力

```JSON
{ "fromCharCode": "u" }
```