---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bd0664adc2a1fbbb6c926bf89d9ffe3a3bd43173b04a522e9eced0ea10fa629
title: Objects (dw::core::Objects)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-objects.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ebc8cfe722fd6e35c7c7b97b7b0af069f98f9fad64b60ba5c97fd6bc9e2abc6b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# Objects (dw::core::Objects)

このモジュールには、オブジェクトを操作するヘルパー関数が含まれます。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::core::Objects`​ を DataWeave スクリプトの ヘッダーに追加します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-divideby" class="xref page">divideBy</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトを、指定された数のキー - 値ペアを含むサブオブジェクトに分割します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-entryset" class="xref page">entrySet</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力オブジェクトのキー、値、任意の属性を表すキー - 値ペアの配列を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-everyentry" class="xref page">everyEntry</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクト内のすべてのエントリが条件に一致すると ​<code>true</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-keyset" class="xref page">keySet</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトからのキー名の配列を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-mergewith" class="xref page">mergeWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">取得元オブジェクトからのすべてのキー - 値ペアを対象オブジェクトに追加します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-nameset" class="xref page">nameSet</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトからのキーの配列を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-someentry" class="xref page">someEntry</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクト内の 1 つ以上のエントリが指定された条件に一致すると ​<code>true</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-takewhile" class="xref page">takeWhile</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件を満たす場合、オブジェクトからキー - 値ペア選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-valueset" class="xref page">valueSet</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクト内のキー-値ペアからの値の配列を返します。</p></td>
</tr>
</tbody>
</table>