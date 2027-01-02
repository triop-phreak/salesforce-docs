---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dfa86545d7eb7b3d1cc2f68859a893209e879294ec11f7fffd34aba803c1fabf
title: Math (dw::util::Math)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-math.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-math
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 124117091d6abee689b7745e61f51d24232efb05efd1a414e38cb5062aab8668
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# Math (dw::util::Math)

数学関数を提供するユーティリティモジュール。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::util::Math`​ を DataWeave スクリプトの ヘッダーに追加します。

_DataWeave バージョン 2.4.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-acos" class="xref page">acos</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0.0</code>​ からパイまでの逆余弦値を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-asin" class="xref page">asin</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>-pi/2</code>​ から ​<code>pi/2</code>​ までの逆正弦値を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-atan" class="xref page">atan</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>-pi/2</code>​ から ​<code>pi/2</code>​ までの逆正接値を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-cos" class="xref page">cos</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ラジアンの特定の数値から角度の三角法の余弦を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-log10" class="xref page">log10</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値の 10 を底とする対数を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-logn" class="xref page">logn</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値の自然対数 (​<code>e</code>​ を底とする) を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-sin" class="xref page">sin</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ラジアンの特定の数値から角度の三角法の正弦を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-tan" class="xref page">tan</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ラジアンの特定の数値から角度の三角法の正接を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-todegrees" class="xref page">toDegrees</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ラジアンで測定される角度をほぼ同じ度数に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-functions-toradians" class="xref page">toRadians</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">角度の特定の度数をほぼ同じラジアン数に変換します。</p></td>
</tr>
</tbody>
</table>

## [](#変数)変数

- [数学変数](https://docs.mulesoft.com/jp/dataweave/2.7/dw-math-variables)