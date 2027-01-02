---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4eb38147e46f0e3d79a22401a9d1f1c1bf68a26a2fdf112fa4631a99a38bc0db
title: Combine Strings
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-variable-handling-combine-strings.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-variable-handling-combine-strings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1e7e9e62246098fdfd5fdf841b8ad3ba1255ccde7092dffb3a3f1ffc495431c7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# Combine Strings

_Combine Strings アクションステップ_​を使用すると、複数の変数を 1 つの新しい変数に結合できます。スクリプト変数、環境変数、および​_ピン_​変数を使用できます。テキストを変数の前、後、および変数間に挿入できます。

## [](#プロパティ)プロパティ

**Pattern Text (パターンテキスト)**​ このテキストでは、変数とテキストを連結する順序を定義します。

## [](#インバウンド変数)インバウンド変数

**Pattern (パターン)**​ このテキストでは、変数とテキストを連結する順序を定義します。

## [](#アウトバウンド変数)アウトバウンド変数

**Combined String (結合文字列)**​ パターンテキストで定義されたとおりに 1 つの文字列として記述された結合文字列。

## [](#ウィザード)ウィザード

ウィザードには、編集可能なパターンテキスト項目、スクリプト変数と環境変数の 2 つのドロップダウンリスト、​_ピン_​変数へのリンクが含まれます。

リストで変数の名前をクリックすると、その変数への参照がテキスト項目に追加されます。独自のテキストをこのテキスト項目に入力することもできます。

図のパターンは、まず​_ピン_​ ActivityParameters.ap\_alpha1 と ActivityParameters.ap\_alpha2 を ​_\[Edit Variable Mappings (変数マッピングを編集)\]_​ ウィンドウを介して​_アクションステップ_​にリンクすることにより生成されました。テキスト「Variable 1:」が挿入され、次にリンク ​_{1}:_​ ActivityParameters.ap\_alpha が続きます。テキスト「– Variable 2:」が追加された後、2 番目のリンクがクリックされました。

_ピン_​変数はパターンに構文 \\{\[すべての​_ピン_​変数内の番号\]} として挿入され、環境変数は %\[変数の名前\]% として挿入され、スクリプト変数は ($\[変数の名前\]) 形式で挿入されます。

すべての変数が含まれると、​_ピン_​変数 ​_\[Combined String (結合文字列)\]_​ には、結果が 1 つの文字列の形式で含まれます。

使用する​_ピン_​変数は、ウィザードを開く前にピン記号を使用して​_アクションステップ_​にリンクする必要があります。​_Combine Strings アクションステップ_​内の​_ピン_​変数の最大数は 5 です。 _\[Combine Strings (結合文字列)\]_​ 変数は、​_Combine Strings_​ アクションステップを使用して結合できます。

**例:**

マクロ {1} は変数 ​**ActivityParameters.ap\_alpha1**​ にバインドされ、マクロ {2} は変数 ​**ActivityParameters.ap\_alpha2**​ にバインドされています。次の表は、両方の変数の値と、さまざまな​_パターンテキスト_​を使用してそれらが新しい変数にどのように変換されるかを表しています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>ActivityParameters.ap_alpha1</strong></th>
<th class="tableblock halign-left valign-top"><strong>ActivityParameters.ap_alpha2</strong></th>
<th class="tableblock halign-left valign-top"><strong>パターンテキスト</strong></th>
<th class="tableblock halign-left valign-top"><strong>出力変数 ​<em>([Combined String (結合文字列)])</em></strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mulesoft</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">www.{1}.{2}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">www.mulesoft.com</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mulesoft</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">www.{1}.{2}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">www.mulesoft.info</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ms</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Miller</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{1} 様。{2}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dear Ms. Miller,</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Johnson</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{1} 様。{2}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dear Mr. Johnson,</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Lorem</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ipsum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{1}{2}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">LoremIpsum</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Lorem</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ipsum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{2}{1} - {1}[2}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IpsumLorem - LoremIpsum</p></td>
</tr>
</tbody>
</table>