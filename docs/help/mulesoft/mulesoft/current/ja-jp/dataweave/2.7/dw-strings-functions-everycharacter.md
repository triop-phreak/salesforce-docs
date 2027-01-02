---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 09cfa5efb306c51b86896d1260db1d3d232871486cbf0ea453e4198720397319
title: everyCharacter
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-strings-functions-everycharacter.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-strings-functions-everycharacter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 35b0d35e2f34a06a24d87390009039fcfd658c150ee20cf6add0d7c293726a04
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# everyCharacter

## [](#everycharacter1)everyCharacter(text: String, condition: (character: String) -> Boolean): Boolean

文字列内の​_すべて_​の文字に対して条件が有効かどうかをチェックします。

_DataWeave バージョン 2.4.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックする文字列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>condition</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックする文字列内の文字を反復処理して Boolean (ブール) 値を返す式。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、文字列が数字とスペースのみで構成されているかどうかを判断しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
"12 34  56" everyCharacter $ == " " or isNumeric($)
```

#### [](#出力)出力

```Json
true
```

## [](#everycharacter2)everyCharacter(text: Null, condition: (character: Nothing) -> Any): true

`everyCharacter`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_