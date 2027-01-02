---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27ccc7e6fcb3294c0028682e0ee27a162623c72a0547d7b257ddc2b0b5b06d29
title: Binaries (dw::core::Binaries)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-binaries.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4fbf29fd8c35ed282c1d224405cd717151be7ac7b956913a979018d1a3e32b61
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries-functions-frombase64" class="xref page">fromBase64</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Base64 文字列をバイナリ値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries-functions-fromhex" class="xref page">fromHex</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16 進文字列をバイナリに変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries-functions-readlineswith" class="xref page">readLinesWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたバイナリコンテンツを複数の行に分割し、結果を配列で返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries-functions-tobase64" class="xref page">toBase64</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バイナリ値を Base64 文字列に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries-functions-tohex" class="xref page">toHex</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バイナリ値を 16 進文字列に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-binaries-functions-writelineswith" class="xref page">writeLinesWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された行を書き込んで、バイナリコンテンツを返します。</p></td>
</tr>
</tbody>
</table>