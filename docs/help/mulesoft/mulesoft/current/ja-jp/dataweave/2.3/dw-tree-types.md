---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dfc8acb760d257b252fbf54790f483fddbc12b957ebaa8058f71cc16f05b2c44
title: Tree 型 (dw::util::Tree)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-tree-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-tree-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5dea175631501561b0295f114d5711d089bd8c4263e704d99263c13ddb8742c6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# Tree 型 (dw::util::Tree)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">定義</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Path = Array&lt;PathElement&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ツリー内のノードの場所を識別する ​<code>PathElement</code>​ 型の配列を表します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PathElement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>type PathElement = ​{| // {options: ["Object","Attribute","Array"]}
kind: String, selector: String | Number, namespace: Namespace | Null |}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パス内のノードの特定の選択を表します。</p></td>
</tr>
</tbody>
</table>