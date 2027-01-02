---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9a43b8e9ddb052cce52440e0af4a1c4a17135598871fc66a27122034ec750dab
title: collapse
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-strings-functions-collapse.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-strings-functions-collapse
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 44badd6b44425250cb475e7a1f01b407a5c34433c7db2dcc7a20c6732bf47af4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# collapse

## [](#collapse1)collapse(text: String): Array<String>

文字列を同じ文字ごとのサブ文字列に分けます。

各サブ文字列には、1 文字、または入力文字列中で隣接している同じ文字が含まれます。空白スペースは文字として扱われます。

_DataWeave バージョン 2.4.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">分ける文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、この関数で文字列を分ける方法を示しています。 空白スペース (" ") は文字として扱われています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import collapse from dw::core::Strings
output application/json
---
collapse("a  b babb a")
```

#### [](#出力)出力

```Json
["a", "  ", "b", " ", "b", "a", "bb", " ", "a"]
```

## [](#collapse2)collapse(text: Null): Null

`collapse`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_​