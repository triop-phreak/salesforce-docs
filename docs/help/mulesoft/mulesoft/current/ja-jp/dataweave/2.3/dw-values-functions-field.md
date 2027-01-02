---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5e096217dc5a2b0d33fa88b2664d4516fe8f4e1011de30aaa3cc6681bbb6d7f4
title: field
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-values-functions-field.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-values-functions-field
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 42a8985d4524fe7d74cb99e4edd1a0bd71214047b6034e3330f4f3585bc851b5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# field

## [](#field1)field(Namespace | Null, String): PathElement

この関数は、​_オブジェクト項目_​を選択するために使用する ​`PathElement`​ データ型を作成し、型の ​`selector`​ 項目に特定の文字列を入力します。

`update`​ および ​`mask`​ 関数の一部のバージョンは、​`PathElement`​ を引数として受け入れます。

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