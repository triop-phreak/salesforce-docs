---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06829b609488dd6b58c0b3fdbb09307623d21c413a964741332e79a4f997384d
title: 削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-strings-functions-remove.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-strings-functions-remove
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0d444ff87f1bd6d246a5337ab7aa930e9a56b4353b9807bf97cc9c9989c3709
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# 削除

## [](#remove1)remove(text: String, toRemove: String): String

文字列から指定されたパターンのすべての出現を削除します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">削除元となるテキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>toRemove</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">削除するパターン。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`remove`​ を使用して不要なプロパティを削除する方法を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import remove from dw::core::Strings
output application/json
---
"lazyness purity state higher-order stateful" remove "state"
```

#### [](#出力)出力

```Json
"lazyness purity  higher-order ful"
```

## [](#remove2)remove(text: Null, toRemove: Any): Null

`remove`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_