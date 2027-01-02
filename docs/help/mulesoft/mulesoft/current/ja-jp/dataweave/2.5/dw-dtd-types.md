---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eba407b940bee0a5957316bf3b26a63e20a774fb520b7ae4ecec160fe33e3fcb
title: Dtd 型 (dw::xml::Dtd)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-dtd-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-dtd-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7babf5917eb8df8e7bf5b5319abb1372848c52a6ae8c4026e363753e1a5318bb
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# Dtd 型 (dw::xml::Dtd)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">DocType</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type DocType = { rootName: String, publicId?: String, systemId?: String, internalSubset?: String }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>XML ファイルに含まれる文書型宣言を表す DataWeave 型。
次の項目がサポートされています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>rootName</code>​: 宣言のルート要素。</p>
</li>
<li>
<p><code>publicId</code>​: 一般公開されている標準 (省略可能)。</p>
</li>
<li>
<p><code>systemId</code>​: ローカル URL (省略可能)。</p>
</li>
<li>
<p><code>internalSubset</code>​: 内部 DTD サブセット (省略可能)。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.5.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
</tbody>
</table>