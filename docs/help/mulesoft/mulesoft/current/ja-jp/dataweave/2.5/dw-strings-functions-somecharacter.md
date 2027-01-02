---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 511b3220af964edf54b8bc398941152eca829252eff3a03eb2491e6ff13a0460
title: someCharacter
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-strings-functions-somecharacter.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-strings-functions-somecharacter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41f5f2bd902910ee6340ef6c526d996e51c0d9a573885dae67529273c5b0c869
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# someCharacter

## [](#somecharacter1)someCharacter(text: String, condition: (character: String) -> Boolean): Boolean

文字列内の 1 つ以上の文字または空白スペースに対して条件が有効かどうかをチェックします。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列内の文字およびスペースを反復処理して Boolean (ブール) 値を返す式。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、文字列に大文字が含まれているかどうかを判断しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
"someCharacter" someCharacter isUpperCase($)
```

#### [](#出力)出力

```Json
true
```

## [](#somecharacter2)someCharacter(text: Null, condition: (character: Nothing) -> Any): false

`someCharacter`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_