---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8cda94785feea97789515e7a98291b34065f710d6f0f5453c1bd5fa8b509b873
title: form
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-multipart-functions-form.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-multipart-functions-form
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a9d6763f284cb7c3db1e4093e460b74cd3aefd0a26d8aeb3c8716766ab8a4dd2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# form

## [](#form1)form(Array<MultipartPart>): Multipart

指定されたパートの配列を使用して ​`Multipart`​ データ構造を作成します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>parts</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートの配列 (​<code>MultipartPart</code>​ データ構造)。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`field`​ 関数の例で説明されているパートを含む ​`Multipart`​ データ構造を作成します。​`form`​ の他の使用方法については、マルチパートの ​`file`​ および ​`field`​ の [ドキュメント](https://docs.mulesoft.com/mule-runtime/4.3/dw-multipart-functions-form)​で例を参照してください。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var firstPart = "content for my first part"
var secondPart = "content for my second part"
---
{
  parts: {
    part1: Multipart::field({name:"myFirstPart",value: firstPart}),
    part2: Multipart::field("mySecondPart", secondPart)
  }
}
```

#### [](#出力)出力

```txt
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="myFirstPart"

content for my first part
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="mySecondPart"

content for my second part
------=_Part_320_1528378161.1542639222352--
```