---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f8bd73244f4f35057c56d152b94ec84b62ce244d9b77d32c7f490fc162437ff
title: ローカルサーバーグループの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/latest/server-groups.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/latest/server-groups
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 273c84f0f93f1b02073e8cff7f02590f516fcfab24656fb9fbe1eae524cb743c
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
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
<p><a href="#runtime-mgr-servergroup-create">runtime-mgr:serverGroup:create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーのサーバーグループを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-describe">runtime-mgr:serverGroup:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-modify">runtime-mgr:serverGroup:modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-add-server">runtime-mgr:serverGroup:add:server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーをサーバーグループに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-delete">runtime-mgr:serverGroup:delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-list">runtime-mgr:serverGroup:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのサーバーグループをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-servergroup-remove-server">runtime-mgr:serverGroup:remove:server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループのサーバーを削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-servergroup-create)runtime-mgr:serverGroup:create

\> runtime-mgr:serverGroup:create \[flags\] <name> \[serverIds...\]

このコマンドは、後で引数として渡されるサーバー ID を使用して、​`name`​ で渡される名前でサーバーグループを作成します。

このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-servergroup-describe)runtime-mgr:serverGroup:describe

\> runtime-mgr:serverGroup:describe \[flags\] <serverGroupId>

このコマンドは、​`serverGroupId`​ で渡されるサーバーグループの情報を表示します。 このコマンドには ​`--output`​ フラグを使用できます。​`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。 このコマンドでは、デフォルトのフラグ ​`--help`​ も受け入れます。

## [](#runtime-mgr-servergroup-modify)runtime-mgr:serverGroup:modify

\> runtime-mgr:serverGroup:modify \[flags\] <serverGroupId>

このコマンドは、​`serverGroupId`​ で渡されるサーバーグループを変更します。 クラスターの ID を更新するには、​`--name`​ フラグを渡す必要があります。 このコマンドでは、​`--name`​ フラグ以外にデフォルトの ​`--help`​ フラグも使用できます。

## [](#runtime-mgr-servergroup-add-server)runtime-mgr:serverGroup:add:server

\> runtime-mgr:serverGroup:add:server \[flags\] <serverGroupId> <serverId>

このコマンドは、​`serverId`​ で渡されるサーバーを ​`serverGroupId`​ で渡されるサーバーグループに追加します。

このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-servergroup-delete)runtime-mgr:serverGroup:delete

\> runtime-mgr:serverGroup:delete \[flags\] <serverGroupId>

このコマンドは、​`serverGroupId`​ で渡されるサーバーグループを削除します。 このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

## [](#runtime-mgr-servergroup-list)runtime-mgr:serverGroup:list

\> runtime-mgr:serverGroup:list \[flags\]

このコマンドは、環境内のすべてのサーバーグループをリストします。 このコマンドには ​`--output`​ フラグを使用できます。​`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。 このコマンドでは、デフォルトのフラグ ​`--help`​ も受け入れます。

## [](#runtime-mgr-servergroup-remove-server)runtime-mgr:serverGroup:remove:server

\> runtime-mgr:serverGroup:remove:server \[flags\] <serverGroupId> <serverId>

このコマンドでは、​`serverGroupId`​ で渡されるサーバーグループから ​`serverId`​ で渡されるサーバーを削除します。 このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。