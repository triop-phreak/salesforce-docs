---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34b9316e3ecf6a064b6d2ad2d5f5c4f5cffb3dd16a512c85394ed3b2aa0bfc1e
title: ハイブリッドアプリケーションアラートの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/latest/standalone-alerts.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/latest/standalone-alerts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8c0b20f91b6043e8e07b4fa6d3c60dc3d2d038dc7ab89a6b36b55b3726e7f870
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
---
# ハイブリッドアプリケーションアラートの CLI

ローカル Mule サーバーにデプロイされていて Runtime Manager で管理されるアプリケーションのアラートを制御するには、次のコマンドを使用します。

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
<p><a href="#runtime-mgr-standalone-alert-describe">runtime-mgr:standalone-alert:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-standalone-alert-create">runtime-mgr:standalone-alert:create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンランタイムの新しいアラートを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-standalone-alert-modify">runtime-mgr:standalone-alert:modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンランタイムのアラートを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-standalone-alert-list">runtime-mgr:standalone-alert:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のスタンドアロンランタイムのすべてのアラートをリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-standalone-alert-describe)runtime-mgr:standalone-alert:describe

\> runtime-mgr:standalone-alert:describe \[flags\] <alertId>

このコマンドは、​`alertId`​ で渡されるアラートの情報を表示します。

このコマンドには ​`--output`​ フラグを使用できます。​`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ も受け入れます。

## [](#runtime-mgr-standalone-alert-create)runtime-mgr:standalone-alert:create

\> runtime-mgr:standalone-alert:create <name> \[flags\]

このコマンドは、​`name`​ で渡される ID を使用して、スタンドアロンランタイムの新しいアラートを作成します。 アラート ​`name`​ は 256 文字に制限されます。

このコマンドでは、デフォルトの ​`--help`​ フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--severity &lt;val&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートの重要度</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--resourceType &lt;type&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのリソース種別</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--resource [id]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのリソース ID。複数回使用できます。指定されていない場合、すべてのリソースでアラートがトリガーされます。​<code>resourceType</code>​ に応じて、リソースはアプリケーション、サーバー、サーバーグループ、クラスターになります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--condition &lt;val&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのトリガー条件</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--period [minutes]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件の期間 (分)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--threshold [num]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件のしきい値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--operator [type]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">しきい値に関する値を記述する条件演算子。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--subject &lt;string&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知メールの件名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--content &lt;string&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知メールの本文</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--recipient [username]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知を送信するユーザー名。複数回使用して、最大 20 件のプラットフォームユーザー ID を指定できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--email [emailAddress]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知を送信するメールアドレス。複数回使用して、最大 20 件のメールアドレスを指定できます。</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドには複数オプションのフラグがあります。コマンドで複数オプションのフラグを使用する場合は、フラグの前にパラメーターを置くか、パラメーターの前に ​`-- `​ (2 つのダッシュの後にスペース) を使用します。</td></tr></tbody></table>

## [](#runtime-mgr-standalone-alert-modify)runtime-mgr:standalone-alert:modify

\> runtime-mgr:standalone-alert:modify <alertId> \[flags\]

このコマンドは、​`alertId`​ で渡されるアラートを変更します。

このコマンドでは、デフォルトの ​`--help`​ フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--name &lt;value&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--severity &lt;value&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートの重要度</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--resourceType &lt;type&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのリソース種別</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--resource [id]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのリソース ID。複数回使用できます。指定されていない場合、すべてのリソースでアラートがトリガーされます。​<code>resourceType</code>​ に応じて、リソースはアプリケーション、サーバー、サーバーグループ、クラスターになります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--condition &lt;value&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのトリガー条件</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--period [minutes]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件の期間 (分)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--threshold [num]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件のしきい値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--operator [type]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">しきい値に関する値を記述する条件演算子。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--subject &lt;string&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知メールの件名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--content &lt;string&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知メールの本文</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--recipient [username]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知を送信するユーザー名。複数回使用して、最大 20 件のプラットフォームユーザー ID を指定できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>--email [emailAddress]</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知を送信するメールアドレス。複数回使用して、最大 20 件のメールアドレスを指定できます。</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドには複数オプションのフラグがあります。コマンドで複数オプションのフラグを使用する場合は、フラグの前にパラメーターを置くか、パラメーターの前に ​`-- `​ (2 つのダッシュの後にスペース) を使用します。</td></tr></tbody></table>

## [](#runtime-mgr-standalone-alert-list)runtime-mgr:standalone-alert:list

\> runtime-mgr:standalone-alert:list \[flags\]

このコマンドは、現在の環境のスタンドアロン Mule のすべてのアラートをリストします。

このコマンドには ​`--output`​ フラグを使用できます。​`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ も受け入れます。