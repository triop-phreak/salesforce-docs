---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2acfac1f0b067e0daaa87d1a8ebc32df7eb7c69c74ea936415656ca47f7a0bc
title: Binaries (dw::core::Binaries)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-binaries.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72e0be01b67537b8b812960869b04150710eb4a2dd11d3fffe867fe1d7b8e8d7
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# Binaries (dw::core::Binaries)

このモジュールには、バイナリを処理するためのヘルパー関数が含まれます。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::core::Binaries`​ を DataWeave スクリプトの ヘッダーに追加します。

## [](#関数)関数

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-concatwith" class="xref page">concatWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 つのバイナリのコンテンツを連結します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-frombase64" class="xref page">fromBase64</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Base64 文字列をバイナリ値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-fromhex" class="xref page">fromHex</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16 進文字列をバイナリに変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-readlineswith" class="xref page">readLinesWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたバイナリコンテンツを複数の行に分割し、結果を配列で返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-tobase64" class="xref page">toBase64</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バイナリ値を Base64 文字列に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-tohex" class="xref page">toHex</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バイナリ値を 16 進文字列に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.5/dw-binaries-functions-writelineswith" class="xref page">writeLinesWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された行を書き込んで、バイナリコンテンツを返します。</p></td>
</tr>
</tbody>
</table>