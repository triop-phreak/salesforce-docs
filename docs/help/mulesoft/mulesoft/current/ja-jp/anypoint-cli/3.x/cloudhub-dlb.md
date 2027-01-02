---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65b095298fe78b40daabb9a2f41abf76ea825b3bf2c2e577df6b6a9f435e1a39
title: CloudHub 専用ロードバランサーの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/cloudhub-dlb.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ee40edc015efa5f611e4be82d18e6b8cdeaba7eb63bfa273030187f033739829
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# CloudHub 専用ロードバランサーの CLI

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>可能な場合は、Equality の会社の値に一致するように、含めない用語を変更しました。顧客の実装に対する影響を回避するために、一部の用語は変更されていません。</p>
</div>
</td>
</tr>
</tbody></table>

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
<p><a href="#cloudhub-load-balancer-list">cloudhub load-balancer list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織内のすべてのロードバランサーをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-describe">cloudhub load-balancer describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-describe-json">cloudhub load-balancer describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の JSON 応答でロードバランサーの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-create">cloudhub load-balancer create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-start">cloudhub load-balancer start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-stop">cloudhub load-balancer stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-delete">cloudhub load-balancer delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-ssl-endpoint-add">cloudhub load-balancer ssl-endpoint add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書を既存のロードバランサーに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-ssl-endpoint-remove">cloudhub load-balancer ssl-endpoint remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーから証明書を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-ssl-endpoint-set-default">cloudhub load-balancer ssl-endpoint set-default</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーが提供するデフォルトの証明書を設定する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-ssl-endpoint-describe">cloudhub load-balancer ssl-endpoint describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の証明書のロードバランサー設定を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-whitelist-add">cloudhub load-balancer whitelist add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP または IP の範囲をロードバランサーの許可リストに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-whitelist-remove">cloudhub load-balancer whitelist remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP または IP の範囲をロードバランサーの許可リストから削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-allowlist-add">cloudhub load-balancer allowlist add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP または IP の範囲をロードバランサーの許可リストに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-allowlist-remove">cloudhub load-balancer allowlist remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP または IP の範囲をロードバランサーの許可リストから削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-mappings-describe">cloudhub load-balancer mappings describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーのプロキシマッピングルールをリストする。​<code>certificateName</code>​ が指定されていない場合、デフォルトの SSL エンドポイントのマッピングが表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-mappings-add">cloudhub load-balancer mappings add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたインデックスでプロキシマッピングルールを追加する。​<code>certificateName</code>​ が指定されていない場合、デフォルトの SSL エンドポイントのマッピングが表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-mappings-remove">cloudhub load-balancer mappings remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシマッピングルールを削除します。​<code>certificateName</code>​ が指定されていない場合、デフォルトの SSL エンドポイントのマッピングが表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-dynamic-ips-enable">cloudhub load-balancer dynamic-ips enable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的 IP を有効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-load-balancer-dynamic-ips-disable">cloudhub load-balancer dynamic-ips disable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的 IP を無効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-region-list">cloudhub region list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポートされているすべてのリージョンをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-runtime-list">cloudhub runtime list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用可能なすべてのランタイムをリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-load-balancer-list)cloudhub load-balancer list

\> cloudhub load-balancer list \[options\]

このコマンドは、Anypoint Platform のすべてのロードバランサーをリストします。ロードバランサーの名前、ドメイン、その状態、およびロードバランサーがバインドされている Anypoint VPC ID を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-load-balancer-describe)cloudhub load-balancer describe

\> cloudhub load-balancer describe \[options\] <name>

このコマンドは、`<name>` で指定されるロードバランサーに関する情報を表示します。

ロードバランサーの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

ロードバランサーの名前、ドメイン、その状態、およびロードバランサーがバインドされている Anypoint VPC ID を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-load-balancer-describe-json)cloudhub load-balancer describe-json

\> cloudhub load-balancer describe \[options\] <name>

このコマンドでは、`<name>` で指定されるロードバランサーの未加工の JSON 応答を表示します。

ロードバランサーの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-load-balancer-create)cloudhub load-balancer create

\> cloudhub load-balancer create \[options\] <vpc> <name> <certificate> <privateKey>

このコマンドは、環境変数で指定される値を使用してロードバランサーを作成します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 53%;">
<col style="width: 35%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>vpc</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このロードバランサーがバインドされる Anypoint VPC の名前。<br>
Anypoint VPC 名にスペースが含まれている場合、「"」文字で囲んで渡す必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>vpc-demo</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>name</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>newtestloadbalancer</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>certificate</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルハードドライブのサーバー証明書の ​<code>.pem</code>​ ファイルへの絶対パス。<br>
証明書ファイルは、暗号化せずに PEM でエンコードする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/cert.pem</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>privateKey</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルハードドライブのサーバー証明書の非公開キーの ​<code>.pem</code>​ ファイルへの絶対パス。<br>
非公開キーファイルは、パスフレーズレスである必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/privateKey.pem</code></p>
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
<p><code>&lt;name&gt;</code>​ で渡すロードバランサーの名前は一意である必要があります。<br>
デフォルトでは、ロードバランサーは HTTPS で外部要求をリスンし、HTTP で内部的にワーカーと通知します。<br>
HTTPS でリスンするように Anypoint VPC 内の Mule アプリケーションを設定している場合、​<a href="#cloudhub-load-balancer-mappings-add">load-balancer mappings add</a>​ コマンドを使用してマッピングリストを作成するときに ​<code>upstreamProtocol</code>​ が HTTPS に設定されていることを確認してください。</p>
</div>
</td>
</tr>
</tbody></table>

このコマンドでは、デフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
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
<p><code>http</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーの HTTP 動作を指定する。これは ​<code>on</code>​ (HTTP 要求を受け入れて、設定したデフォルトの ​<code><em>sslendpoint</em></code>​ に転送する)、​<code>off</code>​ (すべての HTTP 要求を拒否する)、または ​<code>redirect</code>​ (HTTPS にリダイレクトする) に設定できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clientCertificate</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書ファイル</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>verificationMode</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント検証モードを指定する。​<code>on</code>​ (常に検証)、​<code>off</code>​ (検証しない)、または ​<code>optional</code>​ (検証は省略可能) に設定できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>crl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書失効リストファイル</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>tlsv1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLSv1、TLSv1.1、TLSv1.2 をサポートする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>dynamic-ips</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再起動後は保持されない動的 IP を使用する。</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CloudHub は、オンライン証明書状況プロトコル (OCSP) を実装しません。証明書失効リストを最新の状態に保つには、 <a href="https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/">CloudHub API</a>​ を使用してプログラムで証明書を更新することをお勧めします。</td></tr></tbody></table>

設定に関する詳細は、​[「SSL エンドポイントと証明書の設定」](https://docs.mulesoft.com/cloudhub/lb-ssl-endpoints)​を参照してください。

## [](#cloudhub-load-balancer-start)cloudhub load-balancer start

\> cloudhub load-balancer start \[options\] <name>

このコマンドは、​`<name>`​ で指定されるロードバランサーを開始します。  
このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-stop)cloudhub load-balancer stop

\> cloudhub load-balancer stop \[options\] <name>

このコマンドは、​`<name>`​ で指定されるロードバランサーを停止します。  
このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-delete)cloudhub load-balancer delete

\> cloudhub load-balancer delete \[options\] <name>

このコマンドは、​`<name>`​ で指定されるロードバランサーを削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-ssl-endpoint-add)cloudhub load-balancer ssl-endpoint add

\> cloudhub load-balancer ssl-endpoint add \[options\] <name> <certificate> <privateKey>

このコマンドは、渡される証明書と非公開キーを使用して、SSL エンドポイントを ​`<name>`​ で指定されるロードバランサーに追加します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 53%;">
<col style="width: 35%;">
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
<p><code>name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>newtestloadbalancer</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>certificate</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルハードドライブの証明書の ​<code>.pem</code>​ ファイルへの絶対パス。<br>
証明書ファイルは、暗号化せずに PEM でエンコードする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/cert.pem</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>privateKey</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルハードドライブの非公開キーの ​<code>.pem</code>​ ファイルへの絶対パス。<br>
非公開キーファイルは、パスフレーズレスである必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/privateKey.pem</code></p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CloudHub は、オンライン証明書状況プロトコル (OCSP) を実装しません。証明書失効リストを最新の状態に保つには、 <a href="https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/">CloudHub API</a>​ を使用してプログラムで証明書を更新することをお勧めします。</td></tr></tbody></table>

このコマンドでは、デフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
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
<p>clientCertificate</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書ファイル</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>verificationMode</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント検証モードを指定する。​<code>on</code>​ (常に検証)、​<code>off</code>​ (検証しない)、または ​<code>optional</code>​ (検証は省略可能) に設定できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>crl</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書失効リストファイル</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>tlsv1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLSv1、TLSv1.1、TLSv1.2 をサポートする</p>
</div></div></td>
</tr>
</tbody>
</table>

設定に関する詳細は、​[「SSL エンドポイントと証明書の設定」](https://docs.mulesoft.com/cloudhub/lb-ssl-endpoints)​を参照してください。

## [](#cloudhub-load-balancer-ssl-endpoint-remove)cloudhub load-balancer ssl-endpoint remove

\> cloudhub load-balancer ssl-endpoint remove \[options\] <name> <certificateName>

このコマンドは、​`<name>`​ で指定されるロードバランサーから ​`<certificateName>`​ で指定される SSL 証明書を削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-ssl-endpoint-set-default)cloudhub load-balancer ssl-endpoint set-default

\> cloudhub load-balancer ssl-endpoint set-default \[options\] <name> <certificateName>

このコマンドは、`<name>` で渡されるロードバランサーのデフォルトの証明書として `<certificateName>` で指定される証明書を設定します。  

ロードバランサーの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。  
このコマンドでは、デフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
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
<p><code>http</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーの HTTP 動作を指定する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-load-balancer-ssl-endpoint-describe)cloudhub load-balancer ssl-endpoint describe

\> cloudhub load-balancer ssl-endpoint describe \[options\] <name> <certificateName>

このコマンドは、​`<certificateName>`​ で指定される証明書の ​`<name>`​ で渡されるロードバランサーの設定に関する情報を表示します。  
ロードバランサーの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。  

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-whitelist-add)cloudhub load-balancer whitelist add

\> cloudhub load-balancer whitelist add \[options\] <name> <cidrBlock>

このコマンドでは、​`<cidrBlock>`​ で指定される IP アドレスの範囲を ​`<name>`​ で指定されるロードバランサーの許可リストに追加します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">許可リストは、CN 証明書レベルではなく、ロードバランサーレベルで動作します。 <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#IPv4_CIDR_blocks">CIDR 表記</a>​の形式の IP アドレスのみを渡してください。</td></tr></tbody></table>

ロードバランサーの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。  
このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-whitelist-remove)cloudhub load-balancer whitelist remove

\> cloudhub load-balancer whitelist remove <name> <cidrBlock>

このコマンドでは、​`<cidrBlock>`​ で指定される IP または IP アドレスの範囲を ​`<name>`​ で指定されるロードバランサーの許可リストから削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-allowlist-add)cloudhub load-balancer allowlist add

\> cloudhub load-balancer allowlist add \[options\] <name> <cidrBlock>

このコマンドでは、​`<cidrBlock>`​ で指定される IP アドレスの範囲を ​`<name>`​ で指定されるロードバランサーの許可リストに追加します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">許可リストは、CN 証明書レベルではなく、ロードバランサーレベルで動作します。 <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#IPv4_CIDR_blocks">CIDR 表記</a>​の形式の IP アドレスのみを渡してください。</td></tr></tbody></table>

ロードバランサーの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。  
このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">包括的な製品表現プログラムに準拠して、「許可リスト」という用語を使用しています。</td></tr></tbody></table>

## [](#cloudhub-load-balancer-allowlist-remove)cloudhub load-balancer allowlist remove

\> cloudhub load-balancer allowlist remove <name> <cidrBlock>

このコマンドでは、​`<cidrBlock>`​ で指定される IP または IP アドレスの範囲を ​`<name>`​ で指定されるロードバランサーの許可リストから削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">包括的な製品表現プログラムに準拠して、「許可リスト」という用語を使用しています。</td></tr></tbody></table>

## [](#cloudhub-load-balancer-mappings-describe)cloudhub load-balancer mappings describe

\> cloudhub load-balancer mappings describe <name> \[certificateName\]

このコマンドは、​`<name>`​ で指定されるロードバランサーのマッピングルールをリストします。  
`certificateName`​ が渡されない場合、Anypoint Platform CLI はデフォルトの SSL エンドポイントのマッピングを返します。

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-mappings-add)cloudhub load-balancer mappings add

\> cloudhub load-balancer mappings add \[options\] <name> <inputUri> <appName> <appUri> \[certificateName\]

このコマンドは、​`certificateName`​ オプションで渡される CN の ​`<name>`​ で指定されるロードバランサーにプロキシマッピングルールを追加します。  
`certificateName`​ が渡されない場合、Anypoint Platform CLI はマッピングをデフォルトの SSL エンドポイントに追加します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 68%;">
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
<p><code>name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールが適用されるロードバランサーの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testloadbalancer</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>inputUri</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>入力 URL の URI の名前</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>example.com</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>appName</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求が転送される出力 URL のアプリケーションの名前</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>{app}-example</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>appUri</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求が転送される出力 URL のアプリケーションの URI</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
</tr>
</tbody>
</table>

上の例の値の場合、​`my-superapp.api.example.com/status?limit=10`​ への入力コールでアプリケーションのエンドポイント ​`my-superapp-example: /status?limit=10`​ がコールされます。

このコマンドでは、​`--upstreamProtocol`​ オプションも使用できます。 `--upstreamProtocol`​ オプションは、内部的にロードバランサーと通信するためにアプリケーションで使用されるプロトコルを設定します。アップストリームプロトコルが設定されていない場合、HTTP がデフォルトとして使用されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 29.4117%;">
<col style="width: 70.5883%;">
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
<p><code>--upstreamProtocol &lt;protocol&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP ポート 8091 または HTTPS ポート 8092 でアップストリームアプリケーションを確認する。
サポートされている値: <code>http</code>​、​<code>https</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--certificateName &lt;certificate name&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なパラメーター</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-load-balancer-mappings-remove)cloudhub load-balancer mappings remove

\> cloudhub load-balancer mappings remove \[options\] <name> <index> \[certificateName\]

このコマンドは、​`<index>`​ で指定される優先度インデックスおよび ​`certificateName`​ オプションとして指定される CN で、​`<name>`​ で指定されるロードバランサーからプロキシマッピングルールを削除します。

このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。 ​`certificateName`​ が渡されない場合、Anypoint Platform CLI はデフォルトの SSL エンドポイントのマッピングを削除します。

## [](#cloudhub-load-balancer-dynamic-ips-enable)cloudhub load-balancer dynamic-ips enable

\> cloudhub load-balancer dynamic-ips enable \[options\] <name>

このコマンドは、​`<name>`​ で指定されるロードバランサーの動的 IP を有効にします。 このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-load-balancer-dynamic-ips-disable)cloudhub load-balancer dynamic-ips disable

\> cloudhub load-balancer dynamic-ips disable \[options\] <name>

このコマンドは、​`<name>`​ で指定されるロードバランサーの動的 IP を無効にします。 このコマンドでは、デフォルトのオプション (​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​) 以外のオプションは使用できません。

## [](#cloudhub-region-list)cloudhub region list

\> cloudhub region list \[options\]

このコマンドは、サポートされているすべてのリージョンをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#cloudhub-runtime-list)cloudhub runtime list

\> cloudhub runtime list \[options\]

このコマンドは、サポートされているすべてのランタイムをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。