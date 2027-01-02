---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc5ee869663fa93059cad37e93f0839628ac8e92acba09d2f1dfe8fc375c6d4c
title: Values 型 (dw::util::Values)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-values-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ce24ea58afb808b812cb0bb5385571c1f04f89807ef492241810e0d3a7c5769
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# Values 型 (dw::util::Values)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">UpdaterValueProvider</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type UpdaterValueProvider = (newValueProvider: (oldValue: Any, index: Number) -&gt; Any) -&gt; ReturnType</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新関数の出力型を表す型。</p>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.4.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
</tbody>
</table>