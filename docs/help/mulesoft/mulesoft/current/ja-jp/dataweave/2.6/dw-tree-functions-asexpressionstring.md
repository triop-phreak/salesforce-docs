---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92ea71c42b7eac88344d89935666b49a5561aaa11711e7e9f100793a2620b3ce
title: asExpressionString
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-tree-functions-asexpressionstring.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-tree-functions-asexpressionstring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d82b765a31f7109f8ad9c0170eebc9846c0ff4cd0ca7bcd643b2e2991e8fee1a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# asExpressionString

## [](#asexpressionstring1)asExpressionString(path: Path): String

`Path`​ 値をパスの文字列表現に変換します。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>path</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code>​ 値に変換する ​<code>Path</code>​ 値。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`Path`​ 値をオブジェクトの属性のセレクターの ​`String`​ 表現に変換します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Tree
output application/json
---
asExpressionString([
        {kind: OBJECT_TYPE, selector: "user", namespace: null},
        {kind: ATTRIBUTE_TYPE, selector: "name", namespace: null}
    ])
```

#### [](#出力)出力

```Json
".user.@name"
```