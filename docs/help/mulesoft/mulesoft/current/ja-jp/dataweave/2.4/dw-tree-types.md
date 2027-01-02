---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d6d88fead4bd00efa8330ba8cbfbdae5004c6308cfdde23399037188aa3f8b07
title: Tree 型 (dw::util::Tree)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-tree-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-tree-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4342689246272a4eff80ac31ae87d41ba50aa3c156dcb428ba6defcadf53349c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Path (パス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type Path = Array&lt;PathElement&gt;</code></p>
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
<p>​<code>type PathElement = {| kind: "Object" | "Attribute" | "Array", selector: String | Number, namespace: Namespace | Null |}</code></p>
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