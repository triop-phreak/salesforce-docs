---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c0f526f4a9a72d51ef65b4ba1f7f7f1c349a5be917ccd1cfb239f1d102ae29b
title: Tree 型 (dw::util::Tree)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-tree-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-tree-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 33571b4374fd0cfbbc54ef4ad3d90049c2623d182d77c3eb51c90e5eeb01a124
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# Tree 型 (dw::util::Tree)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Path</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Path = Array&lt;PathElement&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ツリー内のノードの場所を識別する ​<code>PathElement</code>​ 値の配列で構成される型。例としては、​<code>[{kind: OBJECT_TYPE, selector: "user", namespace: null}, {kind: ATTRIBUTE_TYPE, selector: "name", namespace: null}] as Path</code>​ があります。</p>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.2.2 で導入されました。</em>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PathElement</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type PathElement = {| kind: "Object" | "Attribute" | "Array", selector: String | Number, namespace: Namespace | Null |}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パス内のノードの選択を表す型。
例としては、​<code>{kind: ARRAY_TYPE, selector: "name", namespace: null} as PathElement</code>​ があります。</p>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.2.2 で導入されました。</em>​</p>
</div></div></td>
</tr>
</tbody>
</table>