---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d503764827547c9b0468af424985140f7e369d3fec7e2e838b916a20eb11d0c
title: ローカルサーバーグループの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/server-groups.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ca200e60d6cdc88fc7add19bc12cceda3989301d932ea8ec49136c044d1a63e
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# ローカルサーバーグループの CLI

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
<p><a href="#runtime-mgr-servergroup-create">runtime-mgr serverGroup create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーのサーバーグループを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-describe">runtime-mgr serverGroup describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-modify">runtime-mgr serverGroup modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-add-server">runtime-mgr serverGroup add server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーをサーバーグループに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-delete">runtime-mgr serverGroup delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-list">runtime-mgr serverGroup list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのサーバーグループをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-remove-server">runtime-mgr serverGroup remove server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループのサーバーを削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-servergroup-create)runtime-mgr serverGroup create

\> runtime-mgr serverGroup create \[options\] <name> \[serverIds...\]

このコマンドは、後で引数として渡されるサーバー ID を使用して、​`name`​ で渡される名前でサーバーグループを作成します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-servergroup-describe)runtime-mgr serverGroup describe

\> runtime-mgr serverGroup describe \[options\] <serverGroupId>

このコマンドは、​`serverGroupId`​ で渡されるサーバーグループの情報を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-servergroup-modify)runtime-mgr serverGroup modify

\> runtime-mgr serverGroup modify \[options\] <serverGroupId>

このコマンドは、​`serverGroupId`​ で渡されるサーバーグループを変更します。

クラスターの ID を更新するには、​`--name`​ オプションを渡す必要があります。

このコマンドでは、​`--name`​ オプション以外にデフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプションも使用できます。

## [](#runtime-mgr-servergroup-add-server)runtime-mgr serverGroup add server

\> runtime-mgr serverGroup add server \[options\] <serverGroupId> <serverId>

このコマンドは、​`serverId`​ で渡されるサーバーを ​`serverGroupId`​ で渡されるサーバーグループに追加します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-servergroup-delete)runtime-mgr serverGroup delete

\> runtime-mgr serverGroup delete \[options\] <serverGroupId>

このコマンドは、​`serverGroupId`​ で渡されるサーバーグループを削除します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

## [](#runtime-mgr-servergroup-list)runtime-mgr serverGroup list

\> runtime-mgr serverGroup list \[options\]

このコマンドは、環境内のすべてのサーバーグループをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-servergroup-remove-server)runtime-mgr serverGroup remove server

\> runtime-mgr serverGroup remove server \[options\] <serverGroupId> <serverId>

このコマンドでは、​`serverGroupId`​ で渡されるサーバーグループから ​`serverId`​ で渡されるサーバーを削除します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。