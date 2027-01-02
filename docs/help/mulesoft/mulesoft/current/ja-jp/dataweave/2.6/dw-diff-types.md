---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fc08d8f7a2e8ad28b37d12d365acf9c828abc54f12590ac7dbdbf570ff21839b
title: Diff 型 (dw::util::Diff)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-diff-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-diff-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 950c4151d52280fd3bbd226dcca1c98592db5177553b56619b2a8e1905a312c7
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# Diff 型 (dw::util::Diff)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Diff (差分)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Diff = { matches: Boolean, diffs: Array&lt;Difference&gt; }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 つの値の間の違い全体を表します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><em>違いがない場合の例</em>​: <code>{ "matches": true, "diffs": [ ] }</code>​</p>
</li>
<li>
<p><em>違いがある場合の例</em>​: <code>{ "matches": true, "diffs": [ "expected": "4", "actual": "2", "path": "(root).a.@.d" ] }</code>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>別の例については、​<code>diff</code>​ 関数を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Difference (差)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Difference = { expected: String, actual: String, path: String }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定された構造の 2 つの値の間の 1 つの違いを表します。</p>
</div></div></td>
</tr>
</tbody>
</table>