---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 61aabc6a844d9ea23b286425f047f0e086a89dd159a97a8ec4905613b757ea72
title: field
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-values-functions-field.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-values-functions-field
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f92bb53398aa710ddf5b97a801aabcff316317aeca8d82de25c992ce47578cc
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# field

## [](#field1)field(namespace: Namespace | Null = null, name: String): PathElement

この関数は、​_オブジェクト項目_​を選択するために使用する ​`PathElement`​ データ型を作成し、型の ​`selector`​ 項目に特定の文字列を入力します。

`update`​ および ​`mask`​ 関数の一部のバージョンは、​`PathElement`​ を引数として受け入れます。

_DataWeave バージョン 2.2.2 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>namespace</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択する項目の名前空間。指定しない場合、null 値が設定されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>name</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択する属性の名前に設定する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、指定された名前空間 (​`ns0`​) のオブジェクト項目セレクターを作成し、セレクターの値を ​`"myFieldName"`​ に設定します。出力で ​`"kind"`​ キーの値が ​`"Object"`​ になっていることにも注意してください。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::util::Values
ns ns0 http://acme.com/foo
---
field(ns0 , "myFieldName")
```

#### [](#出力)出力

```Json
{
   "kind": "Object",
   "namespace": "http://acme.com/foo",
   "selector": "myFieldName"
 }
```