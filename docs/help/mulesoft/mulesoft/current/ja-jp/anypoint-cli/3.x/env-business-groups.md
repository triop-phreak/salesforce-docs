---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d0ca8aa4580c4766752e2aa17f0ec6522274845ac62d46bacbd33d672268e7b
title: 環境およびビジネスグループの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/env-business-groups.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/env-business-groups
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f15dbc98232d2c42a1af9bde78f80e194b94a0cc56d1c63f24a4d4d5b2146563
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# 環境およびビジネスグループの CLI

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 65%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コマンド</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#use-environment">use environment</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定された環境をアクティブにする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#use-business-group">use business-group</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたビジネスグループをアクティブにする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#use-environment)use environment

このコマンドは、対話型モードでのみ使用できます。

\> use environment \[options\] <name>

このコマンドは、​`<name>`​ で指定される環境をアクティブにします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#use-business-group)use business-group

このコマンドは、対話型モードでのみ使用できます。

\> use business-group  \[options\] <name>

このコマンドは、​`<name>`​ で指定されるビジネスグループをアクティブにします。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ビジネスグループまたは組織名にスペースが含まれている場合、その名前を ​<code>"</code>​ 文字で囲む必要があります。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>&gt; use business-group "QA Organization"</pre>
</div>
</div>
</td>
</tr>
</tbody></table>