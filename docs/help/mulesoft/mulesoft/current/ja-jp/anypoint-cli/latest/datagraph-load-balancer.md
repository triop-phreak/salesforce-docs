---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 70cba41939183b0c605e7c0bd4e6e33f9085044165e861b33827dabbe1b6c8e5
title: DataGraph ロードバランサーの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/latest/datagraph-load-balancer.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/latest/datagraph-load-balancer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 723794ad442d9f41a6c2b492a4dc3c4eda49bed3df5c3d73ea156c9f3960023f
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
---
# DataGraph ロードバランサーの CLI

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
<p><a href="#datagraph-load-balancer-config-add">datagraph:load-balancer-config:add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>専用ロードバランサー設定を Anypoint DataGraph に追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#datagraph-load-balancer-config-describe">datagraph:load-balancer-config:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint DataGraph の専用ロードバランサー設定を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#datagraph-load-balancer-config-remove">datagraph:load-balancer-config:remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>専用ロードバランサー設定を Anypoint DataGraph から削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#datagraph-load-balancer-config-add)datagraph:load-balancer-config:add

```copy
> datagraph:load-balancer-config:add <dlbUrl>
```

このコマンドでは、​`<dlbUrl>`​ で指定された専用ロードバランサー設定を Anypoint DataGraph に追加します。 `dlbUrl`​ は、DLB ドメインとマッピングルール ​`inputUri`​ を含む有効な URL です。

このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。

## [](#datagraph-load-balancer-config-describe)datagraph:load-balancer-config:describe

```copy
> datagraph:load-balancer-config:describe [flags]
```

このコマンドでは、Anypoint DataGraph の専用ロードバランサーの URL を表示します。

このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。

## [](#datagraph-load-balancer-config-remove)datagraph:load-balancer-config:remove

```copy
> datagraph:load-balancer-config:remove [flags]
```

このコマンドでは、専用ロードバランサー設定を Anypoint DataGraph から削除します。

このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。