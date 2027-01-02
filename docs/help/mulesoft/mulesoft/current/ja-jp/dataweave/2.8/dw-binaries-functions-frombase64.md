---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef9b743d4fcf3d8262006399019fbc23a36017b1cf0c61b9ecc18bbd2d48ad68
title: fromBase64
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-binaries-functions-frombase64.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-binaries-functions-frombase64
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 434ed019144e3886b3b8ade085803d24ccdd061035227b057dfa9425b3667999
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# fromBase64

## [](#frombase641)fromBase64(base64String: String): Binary

Base64 文字列をバイナリ値に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>base64String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換する Base64 文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、Base64 でエンコードされた文字列を入力してバイナリ値に変換します。次の例では、例 ​[toBase64](https://docs.mulesoft.com/jp/dataweave/2.8/dw-binaries-functions-tobase64#toBase64-example)​ で画像から生成された Base64 文字列が ​`payload`​ に含まれていることを前提としています。 この関数の出力は、例 [toBase64](https://docs.mulesoft.com/dataweave/latest/dw-binaries-functions-tobase64)​ で生成された画像を表すバイナリ値です。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Binaries
output application/octet-stream
---
fromBase64(payload)
```