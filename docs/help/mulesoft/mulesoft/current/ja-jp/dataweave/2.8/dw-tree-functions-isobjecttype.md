---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e0c4dc768a6f8eb3de1b40dfc82426b4076059fda9e3e9e16736c31e83b8f98d
title: isObjectType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-tree-functions-isobjecttype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-tree-functions-isobjecttype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ea866e3bf54ba6bf3f351a25a7c47c4aad951414f88df5019cbe43de6c39e335
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# isObjectType

## [](#isobjecttype1)isObjectType(path: Path): Boolean

指定された ​`Path`​ 値が ​`OBJECT_TYPE`​ 式の場合、​`true`​ を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>path</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検証する ​<code>Path</code>​ 値。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`isObjectType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Tree
output application/json
---
{
  a: isObjectType([{kind: OBJECT_TYPE, selector: "user", namespace: null},
                   {kind: ATTRIBUTE_TYPE, selector: "name", namespace: null}]),
  b: isObjectType([{kind: OBJECT_TYPE, selector: "user", namespace: null},
                   {kind: OBJECT_TYPE, selector: "name", namespace: null}]),
  c: isObjectType([{kind: OBJECT_TYPE, selector: "user", namespace: null}])
}
```

#### [](#出力)出力

```Json
{
  "a": false,
  "b": true,
  "c": true
}
```