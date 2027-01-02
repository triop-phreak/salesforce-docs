---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db6d74e2401c2f8c8c1344bb9ed4adeb94d9ff4ea7321cc26cf06f02471e7dd8
title: DataGraph ロードバランサーの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/datagraph-load-balancer.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-load-balancer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b7760f238a0b7ff38689e6a2423ab1ec470bd3c53c4c22b837cfd5e2d05c310d
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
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
<p>​<a href="#datagraph-load-balancer-config-add">datagraph load-balancer-config add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>専用ロードバランサー設定を Anypoint DataGraph に追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<a href="#datagraph-load-balancer-config-describe">datagraph load-balancer-config describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint DataGraph の専用ロードバランサー設定を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<a href="#datagraph-load-balancer-config-remove">datagraph load-balancer-config remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>専用ロードバランサー設定を Anypoint DataGraph から削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#datagraph-load-balancer-config-add)datagraph load-balancer-config add

```copy
> datagraph load-balancer-config add <dlbUrl>
```

このコマンドでは、​`<dlbUrl>`​ で指定された専用ロードバランサー設定を Anypoint DataGraph に追加します。 `dlbUrl`​ は、DLB ドメインとマッピングルール ​`inputUri`​ を含む有効な URL です。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#datagraph-load-balancer-config-describe)datagraph load-balancer-config describe

```copy
> datagraph load-balancer-config describe [options]
```

このコマンドでは、Anypoint DataGraph の専用ロードバランサーの URL を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#datagraph-load-balancer-config-remove)datagraph load-balancer-config remove

```copy
> datagraph load-balancer-config remove [options]
```

このコマンドでは、専用ロードバランサー設定を Anypoint DataGraph から削除します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。