---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2366d46d079e784655e2ca39f4ae44089305d4ba74b802aa102f796ce861fcc1
title: URL (dw::core::URL)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-url.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-url
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae83b3a7dc28aefa0d3d2fe4b61bcd55baeb01634cc50ce5fba0ef07a2bb3e87
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# URL (dw::core::URL)

このモジュールには、URI を処理するためのヘルパー関数が含まれます。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::core::URL`​ を DataWeave スクリプトの ヘッダーに追加します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-compose" class="xref page">compose</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタム文字列補間値を使用して、URL コンポーネントを ​<code>encodeURIComponent</code>​ 結果に置き換えます。この関数は、標準コールまたは簡易バージョンを使用してコールできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-decodeuri" class="xref page">decodeURI</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI 内のエスケープシーケンス (​<code>%20</code>​ など) をデコードします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-decodeuricomponent" class="xref page">decodeURIComponent</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>encodeURIComponent</code>​ または類似のルーチンによって以前に作成された Uniform Resource Identifier (URI) コンポーネントをデコードします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-encodeuri" class="xref page">encodeURI</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UTF-8 エスケープシーケンスを使用して URI をエンコードします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-encodeuricomponent" class="xref page">encodeURIComponent</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UTF-8 エンコーディングを使用して、URI コンポーネント内の特定の文字をエスケープします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-parseuri" class="xref page">parseURI</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">URL を解析し、​<code>URI</code>​ オブジェクトを返します。</p></td>
</tr>
</tbody>
</table>

## [](#型)型

- [URL の型](https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-types)