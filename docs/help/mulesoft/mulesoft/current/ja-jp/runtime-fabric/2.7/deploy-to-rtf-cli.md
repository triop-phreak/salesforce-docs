---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 332721cd5f9b13ea9556550abe2a2546b6624d6ae71aa3c532a40ce367d07c60
title: Anypoint CLI を使用した Runtime Fabric への Mule アプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/deploy-to-rtf-cli.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/deploy-to-rtf-cli
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b8db05e964b0c99f438a00a703f4e96c1444fc8fa3ae04de6560ceac653c51c8
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# Anypoint CLI を使用した Runtime Fabric への Mule アプリケーションのデプロイ

これらの Anypoint Platform CLI コマンドを使用して、Runtime Fabric でアプリケーションをデプロイおよび管理します。CLI は、対話型シェルと標準 CLI モードの両方をサポートしています。

Runtime Fabric は現在、Anypoint CLI バージョン 3.x のみをサポートしています。

始める前に、​[Anypoint CLI の前提条件と、インストールと認証の手順](https://docs.mulesoft.com/jp/anypoint-cli/3.x/)​を確認しておいてください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Mule 4.5 以降、MuleSoft は Edge と長期サポート (LTS) という 2 つの新しいリリースチャネルを導入します。新しいリリースチャネルの Mule Runtime バージョン設定スキーマは次のとおりです。</p>
</div>
<div class="paragraph">
<p><em>メジャー[数値] .マイナー[数値] . パッチ[数値] : ビルド[数値] チャネル[Edge の場合は e、LTS の場合はなし]</em></p>
</div>
<div class="paragraph">
<p>これらの値の例としては、Edge の場合は ​<code>4.5.0:1e</code>​、LTS の場合は ​<code>4.6.0:1</code>​ となります。</p>
</div>
<div class="paragraph">
<p>詳細は、<a href="https://docs.mulesoft.com/jp/release-notes/mule-runtime/lts-edge-release-cadence" class="xref page">Edge and LTS Releases for Mule</a>を参照してください。</p>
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
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-delete" class="xref unresolved">runtime-mgr application delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-deploy" class="xref unresolved">runtime-mgr application deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アプリケーションを使用して指定された対象にアプリケーションをデプロイし、指定されたランタイムバージョンを実行する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-describe" class="xref unresolved">runtime-mgr application describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-describe-json" class="xref unresolved">runtime-mgr application describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の JSON 応答でアプリケーションの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-download-logs" class="xref unresolved">runtime-mgr application download-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仕様のアプリケーションのログを指定されたディレクトリにダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-list" class="xref unresolved">runtime-mgr application list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織内のすべてのアプリケーションをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-modify" class="xref unresolved">runtime-mgr application modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイ済みのアプリケーションを修正する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-start" class="xref unresolved">runtime-mgr application start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>停止中のアプリケーションを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-stop" class="xref unresolved">runtime-mgr application stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの実行を停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-fabric-apps.adoc#runtime-mgr-application-tail-logs" class="xref unresolved">runtime-mgr application tail-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仕様のアプリケーションのログを追跡する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-application-delete)runtime-mgr application delete

\> runtime-mgr application delete \[options\] <appID>

`<appID>`​ で指定された実行中のアプリケーションを削除します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-deploy)runtime-mgr application deploy

\> runtime-mgr application deploy \[options\] <appID> <deploymentTargetID> <runtimeVersion> <artifactID>

`<appID>`​ で指定されたアプリケーションを、次のオプションを使用して指定されたデプロイメント対象にデプロイします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 53%;">
<col style="width: 35%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>ArtifactId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange から取得したアプリケーションのアーティファクト ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mule-test-plugin</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>deploymentTargetID</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント対象の ID。<br>
この ID は、Runtime Manager から直接取得できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>app.runetime</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイするアプリケーションの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testCloudhub2app</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>runtimeVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント対象のランタイムバージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1.0.1</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>

このコマンドでは、デフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 53%;">
<col style="width: 35%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>assetVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する Exchange アプリケーションのバージョン。<br>
デフォルト: 最新のアプリケーションバージョン</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>2.0.4</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clustered</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスタリングされたノードを有効にします。少なくとも 2 つのレプリカが必要です。<br>
 デフォルト:.<code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>disableAmLogForwarding</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Monitoring へのアプリケーションログの転送を無効にします。<br>
デフォルト: <code>enabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>forwardSslSession</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SSL セッション転送を有効にします。<br>
デフォルト: <code>disabled</code><br>
値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>groupId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイするアセットの ID。<br>
デフォルト: 選択済み組織 ID</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.test</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>lastMileSecurity</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Last Mile セキュリティを有効にします。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>objectStoreV2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object Store v2 を有効にします。<br>
デフォルト: <code>disabled</code><br>
 サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>pathRewrite</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの HTTP リスナーで要求されるベースパスを提供します。<br>
形式: <code>/</code>​ で始まる必要があります</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/http://localhost:3000</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>property</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロパティを設定します。<br>
形式: <code>name:value</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testproperty:true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>propertiesFile</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのプロパティを選択済みファイルの値に置き換えます。<br>
形式: 1 行以上の ​<code>name:value</code>​ 形式</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/properties.txt</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>publicEndpoints</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>公開インターネット経由で到達するエンドポイントを提供します。<br>
形式: カンマ区切りでスペースなし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>my-superapp-example:/status?limit=10</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>replicas</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レプリカの数。​<code>0</code>​ より大きい必要があります。<br>
デフォルト: <code>1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>replicaSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>vCore のレプリカのサイズ。<br>
デフォルト: <code>0.1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0.5</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>scopeLoggingConfig</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スコープログ記録を定義します。<br>
形式: <code>scopeName: logLevel</code>​、カンマ区切りでスペースなし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testscope1:WARN,testscope2:DEBUG</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>scopeLoggingConfigFile</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイルをアップロードしてスコープログ記録を定義します。<br>
形式: 1 行に 1 タプル、スタイル: <code>{scope: scopeName, logLevel: logLevelType}</code>​ を ​<code>{}</code> ​<code>()</code>​ または ​<code>[]</code>​ で囲む</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/cert.txt</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>updateStrategy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用される戦略を更新します。<br>
デフォルト: <code>rolling</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>recreate</code></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-application-describe)runtime-mgr application describe

\> runtime-mgr application describe \[options\] <appID>

`<appID>`​ で指定されたアプリケーションに関する情報を表示します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-describe-json)runtime-mgr application describe-json

\> runtime-mgr application describe-json \[options\] <appID>

`<appID>`​ で指定されたアプリケーションから未加工の JSON 応答を表示します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-download-logs)runtime-mgr application download-logs

\> runtime-mgr application download-logs \[options\] <appID> <directory> <specID>

`<specID>`​ で指定された仕様から、選択したディレクトリに ​`<appID>`​ で指定されたアプリケーションのログをダウンロードします。

`<appID>`​ を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

`<specID>`​ を取得するには、​`runtime-mgr application describe`​ コマンドを実行します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-list)runtime-mgr application list

\> runtime-mgr application list \[options\]

組織内のすべてのアプリケーションをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-modify)runtime-mgr application modify

\> runtime-mgr application modify \[options\] <appID> <certificateName>

`<appID>`​ で指定された既存のアプリケーションの設定を更新します。 `<appID>`​ を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドでは、デフォルトの ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 53%;">
<col style="width: 35%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>ArtifactId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange から取得したアプリケーションの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mule-maven-plugin</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>assetVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する Exchange アプリケーションのバージョン。<br>
デフォルト: 最新のアプリケーションバージョン</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>2.0.4</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clustered</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスタリングされたノードを有効にします。少なくとも 2 つのレプリカが必要です。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>disableAmLogForwarding</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Monitoring へのアプリケーションログの転送を無効にします。<br>
デフォルト: <code>enabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>forwardSslSession</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SSL セッション転送を有効にします。<br>
デフォルト: <code>disabled</code><br>
値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>groupId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイするアセットの ID。<br>
デフォルト: 選択済み組織 ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.testgroup</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>lastMileSecurity</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Last Mile セキュリティを有効にします。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>objectStoreV2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object Store v2 を有効にします。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>pathRewrite</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの HTTP リスナーで要求されるベースパスを提供します。<br>
形式: <code>/</code>​ で始まる必要があります</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/http://localhost:3000</code>​.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>property</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロパティを設定します。<br>
形式: <code>name:value</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testproperty:true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>propertiesFile</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのプロパティを選択済みファイルの値に置き換えます。<br>
形式: 1 行以上の ​<code>name:value</code>​ 形式</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/properties.txt</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>publicEndpoints</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>公開インターネット経由で到達するエンドポイントを提供します。<br>
 形式: カンマ区切りでスペースなし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>my-superapp-example: /status?limit=10</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>replicas</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レプリカの数。​<code>0</code>​ より大きい必要があります。<br>
デフォルト: <code>1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>replicaSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>vCore のレプリカのサイズ。<br>
デフォルト: <code>0.1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0.5</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>runtimeVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント対象のランタイムバージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1.0.1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>scopeLoggingConfig</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スコープログ記録を定義します。<br>
形式: <code>scopeName: logLevel</code>​、カンマ区切りでスペースなし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testscope1:WARN,testscope2:DEBUG</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>scopeLoggingConfigFile</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイルをアップロードしてスコープログ記録を定義します。<br>
形式: 1 行に 1 タプル、スタイル: <code>{scope: scopeName, logLevel: logLevelType}</code>​ を ​<code>{}</code> ​<code>()</code>​ または ​<code>[]</code>​ で囲む</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/cert.txt</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>updateStrategy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用される戦略を更新します。<br>
デフォルト: <code>rolling</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>recreate</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-application-start)runtime-mgr application start

\> runtime-mgr application start \[options\] <appid>

`<appID>`​ で指定されたアプリケーションの実行を開始します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-stop)runtime-mgr application stop

\> runtime-mgr application stop \[options\] <appID>

`<appID>`​ で指定されたアプリケーションの実行を停止します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-tail-logs)runtime-mgr application tail-logs

\> runtime-mgr:application:tail-logs \[options\] <appID> <specID>

`<specID>`​ で指定された仕様から、​`<appID>`​ で指定されたアプリケーションのアプリケーションログを追跡します。

`<appID>`​ を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

`<specID>`​ を取得するには、​`runtime-mgr application describe`​ コマンドを実行します。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

    \[\[runtime-mgr-application-delete\]\]
== runtime-mgr application delete

\> runtime-mgr application delete \[options\] <appID>

`<appID>`​ で指定された実行中のアプリケーションを削除します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-describe)runtime-mgr application describe

\> runtime-mgr application describe \[options\] <appID>

`<appID>`​ で指定されたアプリケーションに関する情報を表示します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-describe-json)runtime-mgr application describe-json

\> runtime-mgr application describe-json \[options\] <appID>

`<appID>`​ で指定されたアプリケーションから未加工の JSON 応答を表示します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-download-logs)runtime-mgr application download-logs

\> runtime-mgr application download-logs \[options\] <appID> <directory> <specID>

`<specID>`​ で指定された仕様から、選択したディレクトリに ​`<appID>`​ で指定されたアプリケーションのログをダウンロードします。

`<appID>`​ を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

`<specID>`​ を取得するには、​`runtime-mgr application describe`​ コマンドを実行します。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-list)runtime-mgr application list

\> runtime-mgr application list \[options\]

組織内のすべてのアプリケーションをリストします。

このコマンドでは、デフォルトのオプション ​`--help`​ のみを受け入れます。

## [](#runtime-mgr-application-modify)runtime-mgr application modify

\> runtime-mgr application modify \[options\] <appID> <certificateName>

`<appID>`​ で指定された既存のアプリケーションの設定を更新します。 `<appID>`​ を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドでは、デフォルトの ​`--help`​ オプション以外に次のオプションも使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12%;">
<col style="width: 53%;">
<col style="width: 35%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>ArtifactId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange から取得したアプリケーションの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mule-maven-plugin</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>assetVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する Exchange アプリケーションのバージョン。<br>
デフォルト: 最新のアプリケーションバージョン</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>2.0.4</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clustered</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスタリングされたノードを有効にします。少なくとも 2 つのレプリカが必要です。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>disableAmLogForwarding</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Monitoring へのアプリケーションログの転送を無効にします。<br>
デフォルト: <code>enabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>forwardSslSession</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SSL セッション転送を有効にします。<br>
デフォルト: <code>disabled</code><br>
値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>groupId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイするアセットの ID。<br>
デフォルト: 選択済み組織 ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>org.mule.testgroup</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>lastMileSecurity</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Last Mile セキュリティを有効にします。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>objectStoreV2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object Store v2 を有効にします。<br>
デフォルト: <code>disabled</code><br>
サポートされている値: <code>true</code>​、​<code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>pathRewrite</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの HTTP リスナーで要求されるベースパスを提供します。<br>
形式: <code>/</code>​ で始まる必要があります</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/http://localhost:3000</code>​.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>property</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロパティを設定します。<br>
形式: <code>name:value</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testproperty:true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>propertiesFile</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのプロパティを選択済みファイルの値に置き換えます。<br>
形式: 1 行以上の ​<code>name:value</code>​ 形式</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/properties.txt</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>publicEndpoints</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>公開インターネット経由で到達するエンドポイントを提供します。<br>
 形式: カンマ区切りでスペースなし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>my-superapp-example: /status?limit=10</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>replicas</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レプリカの数。​<code>0</code>​ より大きい必要があります。<br>
デフォルト: <code>1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>replicaSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>vCore のレプリカのサイズ。<br>
デフォルト: <code>0.1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0.5</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>runtimeVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント対象のランタイムバージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1.0.1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>scopeLoggingConfig</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スコープログ記録を定義します。<br>
形式: <code>scopeName: logLevel</code>​、カンマ区切りでスペースなし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>testscope1:WARN,testscope2:DEBUG</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>scopeLoggingConfigFile</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイルをアップロードしてスコープログ記録を定義します。<br>
形式: 1 行に 1 タプル、スタイル: <code>{scope: scopeName, logLevel: logLevelType}</code>​ を ​<code>{}</code> ​<code>()</code>​ または ​<code>[]</code>​ で囲む</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/Users/mule/Documents/cert.txt</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>updateStrategy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用される戦略を更新します。<br>
デフォルト: <code>rolling</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>recreate</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#runtime-mgr-application-start-2)runtime-mgr application start

\> runtime-mgr application start \[options\] <appid>

`<appID>`​ で指定されたアプリケーションの実行を開始します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-stop-2)runtime-mgr application stop

\> runtime-mgr application stop \[options\] <appID>

`<appID>`​ で指定されたアプリケーションの実行を停止します。この ID を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-application-tail-logs-2)runtime-mgr application tail-logs

\> runtime-mgr application tail-logs \[options\] <appID> <specID>

`<specID>`​ で指定された仕様から、​`<appID>`​ で指定されたアプリケーションのアプリケーションログを追跡します。

`<appID>`​ を取得するには、​`runtime-mgr application list`​ コマンドを実行します。

`<specID>`​ を取得するには、​`runtime-mgr application describe`​ コマンドを実行します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

## [](#runtime-mgr-rtf-list)runtime-mgr rtf list

\> runtime-mgr rtf list \[options\]

このコマンドは、使用可能な Runtime Fabric インスタンスをリストします。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

コマンドラインを使用した Runtime Fabric インスタンスの管理については、​[「サポートされている rtfctl コマンド」](https://docs.mulesoft.com/runtime-fabric/latest/install-rtfctl#supported-commands)​を参照してください。