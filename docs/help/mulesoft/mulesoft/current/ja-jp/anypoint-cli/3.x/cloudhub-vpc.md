---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7d88fa72091aec943d147e99a947dfb54a629752bc79b44bcca42f206c41e6b1
title: Anypoint Virtual Private Cloud の CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/cloudhub-vpc.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fab65250e8cbaf81319b5ebd600bc63e161d348654d6c028a296a4fe5f6df4a6
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# Anypoint Virtual Private Cloud の CLI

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
<p><a href="#cloudhub-vpc-list">cloudhub vpc list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての Anypoint VPC をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-describe">cloudhub vpc describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint VPC の詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-describe-json">cloudhub vpc describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の Anypoint VPC JSON 応答を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-create">cloudhub vpc create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint VPC を作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-delete">cloudhub vpc delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存の Anypoint VPC を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-environments-add">cloudhub vpc environments add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager 環境と Anypoint VPC の関連付けを変更する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-environments-remove">cloudhub vpc environments remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager 環境と Anypoint VPC の関連付けを変更する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-business-groups-add">cloudhub vpc business-groups add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint VPC を一連のビジネスグループと共有する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-business-groups-remove">cloudhub vpc business-groups remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint VPC を一連のビジネスグループと共有する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-dns-servers-set">cloudhub vpc dns-servers set</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部 DNS サーバーを使用して解決されるドメイン名を設定する。オプションを指定せずに使用する場合、内部 DNS が無効になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-dns-servers-unset">cloudhub vpc dns-servers unset</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部 DNS サーバーを使用して解決されるドメイン名のリストをクリアする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-firewall-rules-describe">cloudhub vpc firewall-rules describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この Anypoint VPC の Mule アプリケーションのファイアウォールルールを表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-firewall-rules-add">cloudhub vpc firewall-rules add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この Anypoint VPC の Mule アプリケーションのファイアウォールルールを追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-vpc-firewall-rules-remove">cloudhub vpc firewall-rules remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この Anypoint VPC の Mule アプリケーションのファイアウォールルールを削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-vpc-list)cloudhub vpc list

\> cloudhub VPC list \[options\]

このコマンドは、使用可能なすべての Anypoint VPC をリストします。ID、リージョン、ネットワークの環境、およびデフォルトの Anypoint VPC かどうかを返します。

## [](#cloudhub-vpc-describe)cloudhub vpc describe

\> cloudhub vpc describe \[options\] <name>

このコマンドは、​`<name>`​ で指定される Anypoint VPC に関する情報を表示します。

Anypoint VPC の名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-describe-json)cloudhub vpc describe-json

\> cloudhub vpc describe \[options\] <name>

このコマンドは、​`<name>`​ で指定される Anypoint VPC の未加工の JSON 応答を表示します。

Anypoint VPC の名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-create)cloudhub vpc create

\> cloudhub vpc create \[options\] <name> <region> <cidrBlock> \[environments...\]

このコマンドは、クラスレスインタードメインルーティング (CIDR) ブロック形式 ( [CIDR 表記](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#IPv4_CIDR_blocks)​を使用) の ​`<cidrBlock>`​ で渡される​[サイズ](https://docs.mulesoft.com/cloudhub/vpc-provisioning-concept#faq_how_to_size_vpc)​で ​`<name>`​ の名前を使用して ​`<region>`​ で指定されるリージョンに Anypoint VPC を作成し、後で引数として渡される​[環境](https://docs.mulesoft.com/jp/access-management/environments)​に関連付けます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint VPC は、組織内のビジネスグループにバインドされている必要があります。Anypoint VPC を作成するときに ​<a href="#cloudhub-vpc-business-groups-add">business-groups add</a>​ コマンドを使用して、ビジネスグループに割り当ててください。</td></tr></tbody></table>

このコマンドでは、デフォルトの ​`--help`​ オプション以外に ​`--default`​ オプションも使用できます。渡されると、Anypoint VPC は選択された環境のデフォルトの Anypoint VPC として作成されます。

## [](#cloudhub-vpc-delete)cloudhub vpc delete

\> cloudhub vpc delete <name>

このコマンドは、​`<name>`​ で指定される Anypoint VPC を削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-environments-add)cloudhub vpc environments add

\> cloudhub vpc environments add \[options\] <vpc> \[environments...\]

このコマンドは、​`<vpc>`​ で定義される Anypoint VPC を、後で引数として渡される環境に割り当てます。  
`--default`​ オプションでは、Anypoint VPC を組織のデフォルトとして設定できます。これは、Anypoint VPC が明示的に関連付けられていないすべての環境に適用されます。

このコマンドでは、デフォルトの ​`--help`​ オプションも使用できます。

## [](#cloudhub-vpc-environments-remove)cloudhub vpc environments remove

\> cloudhub vpc environments remove \[options\] <vpc> \[environments...\]

このコマンドは、​`<vpc>`​ で定義される Anypoint VPC を、後で引数として渡される環境から削除します。  
このコマンドでは、デフォルトの ​`--help`​ オプション以外に、この Anypoint VPC を環境のデフォルトの Anypoint VPC として削除する ​`--default`​ オプションも使用できます。

## [](#cloudhub-vpc-business-groups-add)cloudhub vpc business-groups add

\> cloudhub vpc business-groups add \[options\] <vpc> <businessGroups...>

このコマンドは、​`<vpc>`​ で定義される Anypoint VPC を、後で引数として渡されるビジネスグループに割り当てます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-business-groups-remove)cloudhub vpc business-groups remove

\> cloudhub vpc business-groups remove \[options\] <vpc> <businessGroups...>

このコマンドは、​`<vpc>`​ で定義される Anypoint VPC を、後で引数として渡されるビジネスグループから削除します。  

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、指定されたリソースから Anypoint VPC を削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-dns-servers-set)cloudhub vpc dns-servers set

\> cloudhub vpc dns-servers set \[options\] <vpc>

このコマンドは、非公開アドレスでも公開アドレスでも IP アドレスを指定する必要がある DNS サーバーを使用して解決されるローカルホスト名 (内部ドメイン名) のリストを設定します。  
それらの非公開ドメインが指定されている場合、ワーカーは非公開 DNS を使用して解決するため、非公開ネットワークの内部ホスト名を引き続き使用できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">この機能は、Mule バージョン 3.5.x、3.6.x、3.7.4、3.8.0-HF1、3.8.1、3.8.2 を実行しているワーカーでサポートされます。</td></tr></tbody></table>

このコマンドでは、デフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">オプション</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>server</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特殊なドメインを解決する DNS サーバーの IP アドレス。最大 3 回指定できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>domain</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特殊な DNS サーバーリストで解決するドメイン。複数回指定できます。</p>
</div></div></td>
</tr>
</tbody>
</table>

ドメインは任意の数、IP アドレスは最大 3 個渡すことができます。  
例: `$ cloudhub vpc dns-servers set --domain example.com --server 192.168.1.10 <VPC Name>`​。

このコマンドを実行するたびに、以前の DNS セットコマンドは上書きされます。  
DNS セットを削除するには、​[vpc dns-servers unset](#cloudhub-vpc-dns-servers-unset)​ コマンドを使用する必要があります。

## [](#cloudhub-vpc-dns-servers-unset)cloudhub vpc dns-servers unset

\> cloudhub vpc dns-servers unset \[options\] <vpc>

このコマンドは、​`<vpc>`​ で渡される Anypoint VPC の DNS サーバーを使用して解決されるローカルホスト名 (内部ドメイン名) のリストをクリアします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-firewall-rules-describe)cloudhub vpc firewall-rules describe

\> cloudhub vpc firewall-rules describe <vpc>

このコマンドは、​`<vpc>`​ で定義される Anypoint VPC のすべてのファイアウォールルールの情報を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-firewall-rules-add)cloudhub vpc firewall-rules add

\> cloudhub vpc firewall-rules add \[options\] <vpc> <cidrBlock> <protocol> <fromPort> \[toPort\]

このコマンドは、変数で設定される値を使用して、​`<vpc>`​ で定義される Anypoint VPC にファイアウォールルールを追加します。  

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 18%;">
<col style="width: 62%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">オプション</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>vpc</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このロードバランサーがバインドされる Anypoint VPC の名前。<br>
Anypoint VPC 名にスペースが含まれている場合、「"」文字で囲んで渡す必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>vpc-demo</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cidrBlock</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイアウォールで許可する CIDR 表記の IP アドレス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>192.0.1.0/27</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>protocol</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールで使用するプロトコル。​<code>tcp</code>​ または ​<code>udp</code>​ になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>tcp</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fromPort</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイアウォールで要求を許可するポート。(0 ～ 65535)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8888</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>toPort</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>省略可能</strong>​。ポート範囲が必要な場合、​<code>fromPort</code>​ および ​<code>toPort</code>​ 変数でそのような範囲を定義します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8090</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-caution" title="Caution"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Anypoint VPC を作成するときにアウトバウンドアドレスを許可してください。<br>
デフォルトでは、すべての IP アドレスがブロックされるため、Anypoint VPC ファイアウォールルールに対して IP アドレスまたはアドレスの範囲を承認する必要があります。</p>
</div>
</td>
</tr>
</tbody></table>

Anypoint VPC の名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-vpc-firewall-rules-remove)cloudhub vpc firewall-rules remove

\> cloudhub vpc firewall-rules remove <vpc> <index>

このコマンドは、​`<index>`​ で渡されるインデックスで、​`<vpc>`​ で指定される Anypoint VPC 内のワーカーからファイアウォールルールを削除します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。