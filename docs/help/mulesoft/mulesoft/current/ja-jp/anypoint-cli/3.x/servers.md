---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4489355fc6c8b5c13650972d84211e35c1ffa9a3d879e4ae26adf72ac4cab479
title: ローカルサーバーの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/servers.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/servers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e88adfd86050238858e7d985221fbb3b3479ac593c5c89da4ff2224c22e16176
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# ローカルサーバーの CLI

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
<p><a href="#runtime-mgr-server-describe">runtime-mgr server describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-server-modify">runtime-mgr server modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-server-token">runtime-mgr server token</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバー登録トークンを取得する。新しいサーバーを登録するには、このトークンを使用する必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-server-delete">runtime-mgr server delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-server-list">runtime-mgr server list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションアーティファクトを変更する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-server-describe)runtime-mgr server describe

\> runtime-mgr server describe \[options\] <serverId>

このコマンドは、​`serverId`​ で渡されるサーバーの情報を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-server-modify)runtime-mgr server modify

\> runtime-mgr server modify \[options\] <serverId>

このコマンドは、​`serverId`​ で渡されるサーバーを変更します。

クラスターの ID を更新するには、​`--name`​ オプションを渡す必要があります。

このコマンドでは、​`--name`​ オプション以外にデフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプションも使用できます。

## [](#runtime-mgr-server-token)runtime-mgr server token

\> runtime-mgr server token \[options\]

このコマンドは、サーバー登録トークンを取得します。新しいサーバーを登録するには、このトークンを使用する必要があります。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-server-delete)runtime-mgr server delete

\> runtime-mgr server delete \[options\] <serverId>

このコマンドは、​`serverId`​ で渡されるサーバーを削除します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

## [](#runtime-mgr-server-list)runtime-mgr server list

\> runtime-mgr server list \[options\]

このサーバーは、環境内のすべてのサーバーをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。