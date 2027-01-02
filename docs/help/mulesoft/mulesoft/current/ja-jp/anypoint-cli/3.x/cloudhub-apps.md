---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c601213dc1cbc3744f3b6b78813e9a8127a2ec292e564197f914a27eea62946e
title: CloudHub アプリケーションの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/cloudhub-apps.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 50249a03da0052f0fbd44b7374470f37669861b40f63f64af9103d723a108d00
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# CloudHub アプリケーションの CLI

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
<p><a href="#runtime-mgr-cloudhub-alert-list">runtime-mgr cloudhub-alert list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのアラートをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-alert-history-describe">runtime-mgr cloudhub-alert-history describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラームの履歴の情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-list">runtime-mgr cloudhub-application list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのアプリケーションをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-describe">runtime-mgr cloudhub-application describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-describe-json">runtime-mgr cloudhub-application describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工のアプリケーション JSON 応答を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-stop">runtime-mgr cloudhub-application stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中のアプリケーションを停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-start">runtime-mgr cloudhub-application start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-restart">runtime-mgr cloudhub-application restart</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中のアプリケーションを再起動する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-delete">runtime-mgr cloudhub-application delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#deploy-to-cloudhub">runtime-mgr cloudhub-application deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいアプリケーションをデプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-modify">runtime-mgr cloudhub-application modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存のアプリケーションを変更する (必要に応じて ZIP ファイルを更新する)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-download-logs">runtime-mgr cloudhub-application download-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたディレクトリにアプリケーションをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-tail-logs">runtime-mgr cloudhub-application tail-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションログの末尾を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-mgr-cloudhub-application-copy">runtime-mgr cloudhub-application copy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub アプリケーションをコピーする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-cloudhub-alert-list)runtime-mgr cloudhub-alert list

\> runtime-mgr cloudhub-alert list \[options\]

このコマンドでは、現在の環境に関連付けられているすべてのアラートをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-alert-history-describe)runtime-mgr cloudhub-alert-history describe

\> runtime-mgr cloudhub-alert-history describe \[options\] <name>

このコマンドは、​`<name>`​ で渡されるアラームの履歴の情報を表示します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-list)runtime-mgr cloudhub-application list

\> runtime-mgr cloudhub-application list \[options\]

このコマンドは、Anypoint Platform CLI で使用できるすべてのアプリケーションをリストします。アプリケーション、その状況、割り当てられている vCore の数、最終更新時間を返します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-describe)runtime-mgr cloudhub-application describe

\> runtime-mgr cloudhub-application describe \[options\] <name>

このコマンドは、​`<name>`​ で渡すアプリケーションに関する情報を表示します。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。  
アプリケーションのドメイン、その状況、最終更新時間、Mule バージョン、ZIP ファイル名、リージョン、監視、ワーカー、および永続的なキューや静的 IP の有効化に関する ​`TRUE`​ または ​`FALSE`​ 情報などのデータを返します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-describe-json)runtime-mgr cloudhub-application describe-json

\> runtime-mgr cloudhub-application describe-json  \[options\] <name>

このコマンドは、​`<name>`​ で指定するアプリケーションの未加工の JSON 応答を返します。

アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-stop)runtime-mgr cloudhub-application stop

\> runtime-mgr cloudhub-application stop  \[options\] <name>

このコマンドは、​`<name>`​ で指定する実行中のアプリケーションを停止します。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-start)runtime-mgr cloudhub-application start

\> runtime-mgr cloudhub-application start \[options\] <name>

このコマンドは、​`<name>`​ で指定する実行中のアプリケーションを開始します。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-restart)runtime-mgr cloudhub-application restart

\> runtime-mgr cloudhub-application restart  \[options\] <name>

このコマンドは、​`<name>`​ で指定する実行中のアプリケーションを再起動します。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-delete)runtime-mgr cloudhub-application delete

\> runtime-mgr cloudhub-application delete \[options\] <name>

このコマンドは、​`<name>`​ で指定する実行中のアプリケーションを削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#deploy-to-cloudhub)runtime-mgr cloudhub-application deploy

\> runtime-mgr cloudhub-application deploy  \[options\] <name> <zipfile>

このコマンドは、​`<name>`​ で設定する名前を使用して、​`<zipfile>`​ で指定する Mule のデプロイ可能なアーカイブ ZIP ファイルをデプロイします。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。  
ローカルハードドライブのデプロイ可能な ZIP ファイルの絶対パスまたは相対パスを指定する必要があります。また、アプリケーションには一意の名前を付ける必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">成功すると、このコマンドの出力に ​<code>UNDEPLOYED</code>​ のデプロイメントの状況が含まれます。これは、CloudHub でアプリケーションが正常にアップロードされたことを示します。</td></tr></tbody></table>

このコマンドで使用できるオプションは、次のとおりです。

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
<p>--runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ランタイム環境の名前とバージョン。<br>
このオプションを使用して、デプロイするランタイムの名前とバージョンを指定します。<br>
この値の例として、​<code>2.1.1-API-Gateway</code>​、​<code>3.9.1-visualizer</code>​、​<code>4.1.1</code>​ などが挙げられます。<br>
CLI で使用可能なすべてのオプションを表示するには、このオプションの後で ​<code>tab</code>​ キーをタップします。
(この値は、デフォルトでは最新の CloudHub Runtime バージョンとなります。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--workers</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ワーカーの数。(このデフォルト値は「1」)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--workerSize</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>vCore のワーカーのサイズ。(このデフォルト値は「1」)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--region</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイ先のリージョンの名前。<br>
サポートされているすべてのリージョンのリストを取得するには、​<a href="https://docs.mulesoft.com/jp/anypoint-cli/latest/cloudhub-dlb#cloudhub-region-list" class="xref page">cloudhub region list</a>​ コマンドを使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--property</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロパティ (​<code>name:value</code>​) を設定する。複数回指定できます。<br>
設定するプロパティは引用符で囲み、文字 ​<code>:</code>​ および ​<code>=</code>​ はエスケープする必要があります。<br>
(例: <code>--property "salesforce.password:qa\=34534"</code>​)。</p>
</div>
<div class="paragraph">
<p>文字 ​<code>:</code>​ は、プロパティの名前に使用できません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--propertiesFile</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このファイルの値ですべてのプロパティを上書きする。ファイル形式は、1 行以上の ​<code>name:value</code>​ 形式です。ローカルハードドライブのプロパティファイルの絶対パスを設定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--persistentQueues</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>永続的なキューを有効または無効にする。​<code>true</code>​ または ​<code>false</code>​ の値を使用できます。(このデフォルト値は ​<code>false</code>​)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--persistentQueuesEncrypted</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>永続的なキューの暗号化を有効または無効にする。​<code>true</code>​ または ​<code>false</code>​ の値を使用できます。(このデフォルト値は ​<code>false</code>​)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--staticIPsEnabled</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>静的 IP を有効または無効にする。​<code>true</code>​ または ​<code>false</code>​ の値を使用できます。(このデフォルト値は ​<code>false</code>​)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--objectStoreV1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object Store V1 を有効または無効にする。​<code>true</code>​ または ​<code>false</code>​ の値を使用できます。<br>
<code>objectStoreV1</code>​ を使用する場合、​<code>objectStoreV2</code>​ も指定することはできません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--objectStoreV2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object Store V2 を有効または無効にする。​<code>true</code>​ または ​<code>false</code>​ の値を使用できます。<br>
<code>objectStoreV2</code>​ を使用する場合、​<code>objectStoreV1</code>​ も指定することはできません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--autoRestart</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答しない場合にアプリケーションを自動的に再起動する。​<code>true</code>​ または ​<code>false</code>​ の値を使用できます。(このデフォルト値は ​<code>true</code>​ です。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--help</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用量情報を出力する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>--timeout</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>タイムアウト値をミリ秒単位で設定します。​<code>60000</code>​ ～ ​<code>300000</code>​ の値を設定できます。</p>
</div></div></td>
</tr>
</tbody>
</table>

Anypoint Platform CLI から静的 IP を割り当てることはできません。有効化または無効化のみが可能です。

オプションの入力後、​`tab`​ キーをダブルタップすると、使用可能なすべてのオプションのリストが表示されます。 次に例を示します。

\> deploy <app name> --runtime \[tab\]\[tab\]

選択できる使用可能なすべてのランタイムをリストします。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>オプションを使用せずにデプロイする場合、アプリケーションはすべてのデフォルト値を使用してデプロイされます。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#runtime-mgr-cloudhub-application-modify)runtime-mgr cloudhub-application modify

\> runtime-mgr cloudhub-application modify  \[options\] <name> \[zipfile\]

このコマンドは、既存のアプリケーションの設定を更新します。必要に応じて、新しい ZIP ファイルをアップロードして更新できます。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。 このコマンドでは、​`deploy`​ オプションとまったく同じオプションを使用できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドの出力には、​<code>Status</code>​ (アプリケーションの以前のデプロイメントの状況の状態) が含まれます。</td></tr></tbody></table>

また、オプションの入力を開始して ​`tab`​ キーを押し、Anypoint Platform CLI でオプションをオートコンプリートすることもできます。

## [](#runtime-mgr-cloudhub-application-download-logs)runtime-mgr cloudhub-application download-logs

\> runtime-mgr cloudhub-application download-logs \[options\] <name> <directory>

このコマンドは、​`<name>`​ で指定されるアプリケーションのログを指定のディレクトリにダウンロードします。

アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

UI とは異なり、CLI からダウンロードするログでは、システムログとワーカーログが分離されません。

## [](#runtime-mgr-cloudhub-application-tail-logs)runtime-mgr cloudhub-application tail-logs

\> runtime-mgr cloudhub-application tail-logs \[options\] <name>

このコマンドは、アプリケーションログの末尾を表示します。  
アプリケーションの名前の入力を開始して ​`tab`​ キーを押すと、Anypoint Platform CLI によって名前がオートコンプリートされます。また、​`tab`​ キーをダブルタップすると、渡すことができるすべての値の完全なリストが表示されます。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-cloudhub-application-copy)runtime-mgr cloudhub-application copy

\> runtime-mgr cloudhub-application copy \[options\] <source> <target>

このコマンドは、​`source`​ で渡される CloudHub アプリケーションを ​`target`​ で渡される対象にコピーします。

引数 ​`source`​ および ​`target`​ は、​`([group_id]/)<asset_id>/<version>`​ の形式にする必要があります。

`group_id`​ が指定されていない場合、現在選択されている組織 ID がデフォルトに設定されます。

次に例を示します。

\> runtime-mgr cloudhub-application copy Services:QA/application-1 Development:QA/application-2

`application-1`​ という名前のアプリケーションをサービス組織の QA 環境から開発組織の QA 環境にコピーします。  
Anypoint Platform CLI でサービス組織の QA 環境を使用する場合、コマンドの ​`source`​ としてアプリケーション名を使用できます。

\> runtime-mgr cloudhub-application copy application-1 Development/QA/application-2

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドを実行するには、ユーザーに OS の ​<code>/tmp</code>​ ディレクトリ (CLI のインストール先) への参照/更新アクセス権が必要です。</td></tr></tbody></table>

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
<p>--property</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロパティ (​<code>name:value</code>​) を設定する。複数回指定できます。</p>
</div>
<div class="paragraph">
<p>プロパティは引用符で囲み、​<code>:</code>​ 文字と ​<code>=</code>​ 文字はエスケープします。例:</p>
</div>
<div class="paragraph">
<p><code>--property "salesforce.password:qa\=34534"</code></p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">安全な隠しアプリケーションプロパティが含まれるアプリケーションをコピーする場合は、​<code>--property</code>​ オプションを使用して ​<code>copy</code>​ コマンドのプロパティを渡します。 安全な隠しアプリケーションプロパティについては、​<a href="https://docs.mulesoft.com/cloudhub/secure-application-properties" class="xref page">「アプリケーションプロパティを安全に隠す」</a>​を参照してください。</td></tr></tbody></table>