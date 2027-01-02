---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b80f200e93d693e0190cabf7928e6393d22b2e60fba03f73bafc41b32c8ae867
title: API Manager の CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/latest/api-mgr.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/latest/api-mgr
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 57eeb2e5e517a7e3dc48188376b42f9fba9061b0f7a8849256541c23c293e991
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
---
# API Manager の CLI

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
<p><a href="#api-mgr-alert-add">api-mgr:alert:add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスアラートを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-alert-list">api-mgr:alert:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスのアラートをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-autodiscovery">api-mgr:api:autodiscovery</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自動検出プロパティをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-change-specification">api-mgr:api:change-specification</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange の新しいバージョンを選択して、API インスタンスのアセットバージョンを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-classify">api-mgr:api:classify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の環境の API インスタンスを分類する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-delete">api-mgr:api:delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-deploy">api-mgr:api:deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub、ハイブリッドサーバー、Runtime Fabric に API をデプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-deprecate">api-mgr:api:deprecate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスを非推奨にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-describe">api-mgr:api:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API の詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-download-proxy">api-mgr:api:download-proxy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルディレクトリに API プロキシ ZIP ファイルをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-edit">api-mgr:api:edit</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスを編集する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-list">api-mgr:api:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager 2.x のすべての API をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-manage">api-mgr:api:manage</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットを使用して、新しい API、API バージョン、新しい API インスタンスを管理する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-promote">api-mgr:api:promote</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>昇格元環境の API インスタンスを昇格する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-redeploy">api-mgr:api:redeploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub、ハイブリッドサーバー、Runtime Fabric に API を再デプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-api-undeprecate">api-mgr:api:undeprecate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスの非推奨を解除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-contract-delete">api-mgr:contract:delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API コントラクトを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-contract-list">api-mgr:contract:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスに対するすべてのコントラクトをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-apply">api-mgr:policy:apply</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスにポリシーを適用する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-describe">api-mgr:policy:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定のポリシーテンプレートの情報と使用可能な設定プロパティを表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-disable">api-mgr:policy:disable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスのポリシーを無効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-edit">api-mgr:policy:edit</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスのポリシー設定を編集する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-enable">api-mgr:policy:enable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスのポリシーを有効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-list">api-mgr:policy:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-policy-remove">api-mgr:policy:remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスからポリシーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-tier-add">api-mgr:tier:add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SLA 層を作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-tier-copy">api-mgr:tier:copy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元からコピー先 API インスタンスに SLA 層をコピーする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-tier-delete">api-mgr:tier:delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスから SLA 層を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#api-mgr-tier-list">api-mgr:tier:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスの SLA 層をリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#common-options)一般フラグと認証フラグ

Anypoint Platform に対して認証するコマンドの一般フラグと認証フラグを次に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--client_id=client_id</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_CLIENT_ID</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続アプリケーションクライアント ID。</p>
</div>
<div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/exchange/apicat-use-api-catalog-cli#authentication" class="xref page">「認証」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--client_secret</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_CLIENT_SECRET</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント ID の接続アプリケーションシークレットのプロンプト。</p>
</div>
<div class="paragraph">
<p>​<a href="https://docs.mulesoft.com/jp/exchange/apicat-use-api-catalog-cli#authentication" class="xref page">「認証」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--collectMetrics</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>COLLECT_METRICS</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在使用されていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--environment=environment</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_ENV</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API がカタログ化されている Anypoint Platform 環境の名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--host=host</code></p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_HOST</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルト:</p>
</div>
<div class="listingblock">
<div class="content">
<pre>anypoint.mulesoft.com</pre>
</div>
</div>
<div class="paragraph">
<p>プロトコルなしの Anypoint Platform ベース URL。</p>
</div>
<div class="paragraph">
<p>US Anypoint Platform の場合、次を使用します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>anypoint.mulesoft.com</pre>
</div>
</div>
<div class="paragraph">
<p>ヨーロッパの Anypoint Platform の場合、次を使用します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>eu1.anypoint.mulesoft.com</pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--organization=organization</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_ORG</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API がカタログ化されている Anypoint Platform 組織の ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-p</code>, ​<code>--password</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_PASSWORD</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint ユーザーパスワード。</p>
</div>
<div class="paragraph">
<p>​<a href="https://docs.mulesoft.com/jp/exchange/apicat-use-api-catalog-cli#authentication" class="xref page">「認証」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-u</code>, ​<code>--username=username</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>ANYPOINT_USERNAME</code>​ 環境変数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint ユーザー名。</p>
</div>
<div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/exchange/apicat-use-api-catalog-cli#authentication" class="xref page">「認証」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-alert-add)api-mgr:alert:add

\> api-mgr:alert:add <apiInstanceId> <name> \[flags\]

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンス ID の ​`name`​ で渡される名前を使用して、API インスタンスアラートを作成します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--duration &lt;num&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>条件が発生する期間。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--durationUnit &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>条件が発生する期間の単位。<br>
サポートされている値: <code>days</code>​、​<code>hours</code>​、​<code>minutes</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--email &lt;emailAddress&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラート通知を送信するメール。<br>
このフラグを複数回渡して、複数のメールを指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--enabled</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートを有効にするかどうかを設定する。アラートを有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--operator &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>しきい値に関する値を記述する条件演算子。<br>
サポートされている値: <code>gt</code>​、​<code>lt</code>​、​<code>eq</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--periods &lt;num&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>条件が発生する連続期間数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--policyId &lt;num&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>policy-violation</code>​ アラートタイプをトリガーする API インスタンスに適用されるポリシーの ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--recipient &lt;username&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラート通知を送信するユーザー名。<br>
このフラグを複数回渡して、複数のユーザー名を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--responseCode &lt;code&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>response-code</code>​ アラートタイプをトリガーする応答コード。<br>
このフラグを複数回渡して、複数のコードを指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--responseTime &lt;num&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>response-time</code>​ アラートタイプをトリガーする応答時間。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--severity &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートの重要度。<br>
サポートされている値: <code>Info</code>​、​<code>Warning</code>​、​<code>Critical</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--threshold &lt;num&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>条件が発生するしきい値。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--type &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートタイプ/条件。<br>
サポートされている値: <code>request-count</code>​、​<code>response-code</code>​、​<code>policy-violation</code>​、​<code>response-time</code></p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドには複数オプションのフラグがあります。コマンドで複数オプションのフラグを使用する場合は、フラグの前にパラメーターを置くか、パラメーターの前に ​`-- `​ (2 つのダッシュの後にスペース) を使用します。</td></tr></tbody></table>

## [](#api-mgr-alert-list)api-mgr:alert:list

\> api-mgr:alert:list \[flags\] <apiInstanceId>

`<apiInstanceId>`​ で渡される API インスタンスのアラートをリストする。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得する結果の数 (デフォルトは 10)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--offset &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された API の数をオフセットする (例: <code>--offset 3</code>​)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答形式を指定する<br>
サポートされている値は、​<code>table</code>​ (デフォルト) および ​<code>json</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--sort</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された項目名の結果を並び替える (例: <code>--sort "Latest Version"</code>​)</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-autodiscovery)api-mgr:api:autodiscovery

\> api-mgr:api:autodiscovery \[flags\] <apiInstanceId> <name>

このコマンドは、ゲートウェイが ​`<apiInstanceId>`​ で渡される API インスタンス ID を追跡するために必要な自動検出プロパティをリストします。

このコマンドでは、​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--gatewayVersion</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ダウンロードするゲートウェイバージョンを指定する<br>
例: <code>api-mgr:api:autodiscovery --gatewayVersion: 4.0.1  643404 /tmp/</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答形式を指定する<br>
サポートされている値は、​<code>table</code>​ (デフォルト) および ​<code>json</code>​ です。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-change-specification)api-mgr:api:change-specification

\> api-mgr:api:change-specification \[flags\] <apiInstanceId> <assetVersion>

`<assetVersion>`​ で渡される Exchange の新しいバージョンを選択して、​`<apiInstanceId>`​ で渡される API インスタンスのアセットバージョンを変更します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-api-classify)api-mgr:api:classify

\> api-mgr:api:classify \[flags\] <destEnvName> <apiInstanceId>

`<destEnvName>`​ で渡される環境の ​`<apiInstanceId>`​ で渡される API インスタンスを分類します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-api-delete)api-mgr:api:delete

\> api-mgr:api:delete \[flags\] <apiInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスを削除します。API インスタンスがデプロイされている場合、このコマンドは削除する前に API インスタンスのデプロイを解除します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-api-deploy)api-mgr:api:deploy

\> api-mgr:api:deploy \[flags\] <apiInstanceId>

このコマンドは、'<apiInstanceId>' で渡される API インスタンスを下記のフラグを使用して指定されるデプロイメント対象にデプロイします。API Manager CLI と API Manger UI のどちらを使用して作成されたかに関係なく、このコマンドを使用して未デプロイの API をデプロイします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドは、プロキシを持つエンドポイントでのみサポートされています。</td></tr></tbody></table>

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--applicationName &lt;name&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーション名</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--applicationName myMuleApp 643404</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--environmentName &lt;name&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象環境名。未分類の環境から API インスタンスをデプロイする場合にのみ使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--environmentName TestEnv 643404</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--gatewayVersion &lt;version&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub ゲートウェイのバージョン</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--gatewayVersion: 9.9.9.9  643404</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--overwrite</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを更新する (存在する場合)<br></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--overwrite:  643404</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--target &lt;id&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ハイブリッドまたは RTF デプロイメント対象 ID<br></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--target 1598794 643404</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-deprecate)api-mgr:api:deprecate

\> api-mgr:api:deprecate \[flags\] <apiInstanceId>

`<apiInstanceId>`​ で渡される API インスタンスを非推奨にします。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-api-describe)api-mgr:api:describe

\> api-mgr:api:describe \[flags\] <apiInstanceId>

`<apiInstanceId>`​ で渡される API インスタンスの詳細を表示します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に、​`--output`​ フラグも使用できます。​`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

## [](#api-mgr-api-download-proxy)api-mgr:api:download-proxy

\> api-mgr:api:download-proxy \[flags\] <apiInstanceId> <targetPath>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスの API プロキシ ZIP ファイルを ​`<targetPath>`​ で指定されるローカルディレクトリにダウンロードします。Flex Gateway API インスタンスの API プロキシをダウンロードすることはできません。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に ​`gatewayVersion`​ フラグを使用して、ダウンロードするゲートウェイのバージョンを指定することもできます。 例: `api-mgr:api:download-proxy --gatewayVersion: 4.0.1 643404 /tmp/`

## [](#api-mgr-api-edit)api-mgr:api:edit

\> api-mgr:api:edit \[flag\] <apiInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスを編集します。デプロイされた Flex Gateway API インスタンスを編集すると、インスタンスが再デプロイされます。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-f, --isFlex</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>これが Flex Gateway API インスタンスであるかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-m, --muleVersion4OrAbove</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>これが Mule 4 API インスタンスであるかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-p, --withProxy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンドポイントでプロキシを使用するかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-r, --referencesUserDomain</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシでユーザードメインを参照する必要があるかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--apiInstanceLabel &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスの表示ラベル (省略可能)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--deploymentType &lt;option&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント種別。<br>
サポートされているオプションは、​<code>cloudhub</code>​、​<code>hybrid</code>​、​<code>rtf</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--endpointUri &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンシューマーエンドポイント URI。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--inboundSecretGroupId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インバウンドシークレットグループ ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--inboundTlsContextId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンド TLS コンテキスト ID。<br>
TLS コンテキストのシークレットグループの ​<code>--inboundSecretGroupId</code>​ を指定します。TLS コンテキストを削除するには、値が ​<code>--inboundTlsContextId "null"</code>​ のフラグを適用します。
TLS コンテキストを削除するには、値が ​<code>--inboundTlsContextId "null"</code>​ のフラグを適用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--outboundSecretGroupId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンドシークレットグループ ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--outboundTlsContextId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンド TLS コンテキスト ID。<br>
TLS コンテキストのシークレットグループの ​<code>--outboundSecretGroupId</code>​ を指定します。TLS コンテキストを削除するには、値が ​<code>outboundTlsContextId "null"</code>​ のフラグを適用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--path &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシパス。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--port &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシポート。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--providerId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API が関連付けられている省略可能なクライアント ID プロバイダー ID。デフォルトは、Anypoint Platform クライアントプロバイダーです。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--responseTimeout &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最大応答タイムアウト。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--scheme &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシスキーム。<br>
サポートされている値は、​<code>http</code>​ または ​<code>https</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--serviceName &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL サービス名。Flex Gateway ではこのフラグはサポートされていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--serviceNamespace &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL サービス名前空間。Flex Gateway ではこのフラグはサポートされていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--servicePort &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL サービスポート。Flex Gateway ではこのフラグはサポートされていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--updateApisInSamePort</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この API のポートを共有する API インスタンスの TLS コンテキストを更新する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--uri &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実装 URI。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-list)api-mgr:api:list

\> api-mgr:api:list \[flags\]

API Manager 2.x のすべての API をリストします。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--apiVersion &lt;value&gt;</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果を絞り込む API バージョン</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--assetId &lt;value&gt;</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果を絞り込むアセット ID</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--instanceLabel &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果を絞り込む API インスタンスの表示ラベル</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit &lt;num&gt;</code>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得する結果の数</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--offset &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された API の数をオフセットする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--sort</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された項目名の結果を並び替える</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-manage)api-mgr:api:manage

\> api-mgr:api:manage \[flags\] <assetId> <assetVersion>

`<assetId>`​ で渡される Exchange アセット (​`<assetVersion>`​ で渡されるバージョン) を使用して、新しい API、API バージョン、新しい API インスタンスを管理します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-f, --isFlex</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>これが Flex Gateway API インスタンスであるかどうかを示す。<br>
有効にするフラグを含めます。Flex Gateway API インスタンスをデプロイする場合、このコマンドは ​<code>--deploymentType</code>​ オプションが ​<code>hybrid</code>​ であると想定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-m, --muleVersion4OrAbove</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この API インスタンスが Mule 4 以降で管理されているかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-p, --withProxy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンドポイントでプロキシを使用するかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-r, --referencesUserDomain</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシでユーザードメインを参照する必要があるかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--apiInstanceLabel &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスの表示ラベル (省略可能)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--deploymentType &lt;option&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント種別。<br>
サポートされている値は、​<code>cloudhub</code>​、​<code>hybrid</code>​、​<code>rtf</code>​ です。Flex Gateway API インスタンスをデプロイする場合、このコマンドは ​<code>--deploymentType</code>​ オプションが ​<code>hybrid</code>​ であると想定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--endpointUri &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンシューマーエンドポイント URI。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--inboundSecretGroupId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インバウンドシークレットグループ ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--inboundTlsContextId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンド TLS コンテキスト ID。<br>
TLS コンテキストのシークレットグループの ​<code>--inboundSecretGroupId</code>​ を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--outboundSecretGroupId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンドシークレットグループ ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--outboundTlsContextId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンド TLS コンテキスト ID。<br>
TLS コンテキストのシークレットグループの ​<code>--outboundSecretGroupId</code>​ を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--path &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシパス。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--port &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシポート。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--providerId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API が関連付けられている省略可能なクライアント ID プロバイダー ID。デフォルトは、Anypoint Platform クライアントプロバイダーです。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--responseTimeout &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答タイムアウト。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--scheme &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシスキーム。<br>
サポートされている値は、​<code>http</code>​ または ​<code>https</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--serviceName &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL サービス名。Flex Gateway ではこのフラグはサポートされていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--serviceNamespace &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL サービス名前空間。Flex Gateway ではこのフラグはサポートされていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--servicePort &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WSDL サービスポート。Flex Gateway ではこのフラグはサポートされていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--type &lt;option&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンドポイント種別。サポートされているオプションは、​<code>http</code>​、​<code>raml</code>​、および ​<code>wsdl</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--uri &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実装 URI。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-promote)api-mgr:api:promote

\> api-mgr:api:promote \[flags\] <apiInstanceId> <sourceEnvId>

`<sourceEnvId>`​ で渡される昇格元環境の ​`<apiInstanceId>`​ で渡される API インスタンスを昇格します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-a, --copyAlerts</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートをコピーするかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-p, --copyPolicies</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーをコピーするかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-t, --copyTiers</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>層をコピーするかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-providerId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API に関連付けられたプロバイダーの ID を示す。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-redeploy)api-mgr:api:redeploy

\> api-mgr:api:redeploy \[flags\] <apiInstanceId>

`<apiInstanceId>`​ で渡される API インスタンスを下記のフラグでセットアップされるデプロイメント対象に再デプロイします。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--applicationName &lt;name&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーション名</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--environmentName &lt;name&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象環境名<br>
未分類の環境から API を再デプロイする場合に含めます</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--gatewayVersion &lt;version&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub ゲートウェイのバージョン</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--overwrite</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを更新する (存在する場合)<br>
有効にするフラグを含めます</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--target &lt;id&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ハイブリッドまたは RTF デプロイメント対象 ID</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-api-undeprecate)api-mgr:api:undeprecate

\> api-mgr:api:undeprecate \[flags\] <apiInstanceId>

`<apiInstanceId>`​ で渡される API インスタンスの非推奨を解除します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-contract-delete)api-mgr:contract:delete

\> api-mgr:contract:delete \[flags\] <apiInstanceId> <clientId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスと ​`<clientId>`​ で渡されるクライアント間のコントラクトを削除します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-contract-list)api-mgr:contract:list

\> api-mgr:contract:list \[flags\] <apiInstanceId> \[searchText\]

`<apiInstanceId>`​ で渡される API のすべてのコントラクトをリストします。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">searchText でキーワードを指定して、それらの特定のキーワードが含まれる API のみが結果に表示されるように制限できます。</td></tr></tbody></table>

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得する結果の数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit 2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--offset &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された API の数をオフセットする</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--offset 3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答形式を指定する。サポートされている値は、​<code>table</code>​ (デフォルト) および ​<code>json</code>​ です</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output json</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--sort &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントアプリケーションに関連付けられた条件によってコントラクトを並べ替える。サポートされている値は、​<code>createdDate</code>​、​<code>id</code>​、​<code>name</code>​ です</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--sort id</code></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-policy-apply)api-mgr:policy:apply

\> api-mgr:policy:apply \[flags\] <apiInstanceId> <policyId>

`<policyId>`​ で渡されるポリシーを ​`<apiInstanceId>`​ で渡される API インスタンスに適用します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-c, --config [configJSON]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定データを JSON 文字列として渡す。<br>
例: <code>api-mgr:policy:apply -c '{"property": "value"}'</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--configFile [file]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定データをファイルとして渡す。<br>
例: <code>api-mgr policy apply --configFile ./config.json</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--groupId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule 4 ポリシーグループ ID。<br>
値が指定されていない場合、この値はデフォルトの MuleSoft グループ ID になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-p, --pointcut [dataJSON]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポイントカットデータを JSON 文字列として渡す。<br>
例: <code>api-mgr:policy:apply (…​) -p '[{"methodRegex":"GET|PUT","uriTemplateRegex":"/users*"}]'</code>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--policyVersion &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule 4 ポリシーバージョン。</p>
</div></div></td>
</tr>
</tbody>
</table>

次の例では、レート制限を 10 秒ごとに 1 件の要求として定義しています。

{
        "rateLimits": \[{
            "maximumRequests": 1,
            "timePeriodInMilliseconds": 10000
        }\],
        "clusterizable": true,
        "exposeHeaders": false
    }

## [](#api-mgr-policy-describe)api-mgr:policy:describe

\> api-mgr:policy:describe \[flags\] <policyId>

このコマンドは、​`<policyId>`​ で渡されるポリシーの情報と使用可能な設定プロパティを表示します。  

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--groupId &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule 4 ポリシーグループ ID<br>
値が指定されていない場合、デフォルトの MuleSoft グループ ID になります</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--policyVersion &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule 4 ポリシーバージョン</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答形式を指定する<br>
サポートされている値は、​<code>table</code>​ (デフォルト) および ​<code>json</code>​ です。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-policy-disable)api-mgr:policy:disable

\> api-mgr:policy:disable \[flags\] <apiInstanceId> <policyInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスの ​`<policyInstanceId>`​ で渡されるポリシーを無効にします。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-policy-edit)api-mgr:policy:edit

\> api-mgr:policy:edit \[flags\] <apiInstanceId> <policyInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスの ​`<policyInstanceId>`​ で渡されるポリシー設定を編集します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-c, --config [configJSON</code>​]</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定データを JSON 文字列として渡す<br>
例: <code>api-mgr:policy:apply -c '{"property": "value"}'</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-p, --pointcut [dataJSON]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポイントカットデータを JSON 文字列として渡す<br>
例: <code>api-mgr:policy:apply (…​) -p '[{"methodRegex":"GET|PUT","uriTemplateRegex":"/users*"}]'</code></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-policy-enable)api-mgr:policy:enable

\> api-mgr:policy:enable \[flags\] <apiInstanceId> <policyInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスの ​`<policyInstanceId>`​ で渡されるポリシーを有効にします。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-policy-list)api-mgr:policy:list

\> api-mgr:policy:list \[flags\] \[apiInstanceId\]

このコマンドは、API Manager 2.x のすべての API の全ポリシーをリストします。  
`[apiInstanceId]`​ フラグが指定されると、このコマンドはその API インスタンスに適用されるポリシーをリストします。​`[apiInstanceId]`​ を指定しないと、すべての API のすべてのポリシーがリストされます。

このコマンドは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に、​`-m, --muleVersion4OrAbove`​ フラグも受け入れます。  

## [](#api-mgr-policy-remove)api-mgr:policy:remove

\> api-mgr:policy:remove \[flags\] <apiInstanceId> <policyInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスから ​`<policyInstanceId>`​ で指定されるポリシーを削除します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-tier-add)api-mgr:tier:add

\> api-mgr:tier:add \[flags\] <apiInstanceId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスの SLA 層を作成します。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-a, --autoApprove</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SLA 層を自動承認する必要があるかどうかを示す。<br>
有効にするフラグを含めます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--name &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>層の名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--description &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>層の情報。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-l, --limit &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit A,B,C</code>​ 形式の SLA 層の制限の単一インスタンス。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>A</code>​ はこの制限がユーザーに表示されるかどうかを示すブール。</p>
</li>
<li>
<p><code>B</code>​ は「C」期間ごとの要求数。</p>
</li>
<li>
<p><code>C</code>​ は期間の単位。期間のオプションは、次のとおりです。</p>
<div class="ulist">
<ul>
<li>
<p><code>ms</code>​ (ミリ秒)</p>
</li>
<li>
<p><code>sec</code>​ (秒)</p>
</li>
<li>
<p><code>min</code>​ (分)</p>
</li>
<li>
<p><code>hr</code>​ (時間)</p>
</li>
<li>
<p><code>d</code>​ (日)</p>
</li>
<li>
<p><code>wk</code>​ (週)</p>
</li>
<li>
<p><code>mo</code>​ (月)</p>
</li>
<li>
<p><code>yr</code>​ (年)</p>
</li>
</ul>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>例: <code>--limit true,100,min</code>​ は、100 要求/分の制限 (visible) です。<br></p>
</div>
<div class="admonitionblock tip">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-tip" title="Tip"></i>
</td>
<td class="content">
複数の制限を作成するために、複数の ​<code>--limit</code>​ オプションを指定できます。<br>
例: <code>-l true,100,sec -l false,20,min</code>​。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-mgr-tier-copy)api-mgr:tier:copy

\> api-mgr:tier:copy \[flags\] <sourceAPIInstanceId> <targetAPIInstanceId>

このコマンドは、​`<sourceAPIInstanceId>`​ で渡される API インスタンスから ​`<targetAPIInstanceId>`​ で渡される API インスタンス ID に SLA 層をコピーします。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-tier-delete)api-mgr:tier:delete

\> api-mgr:tier:delete \[flags\] <apiInstanceId> <tierId>

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスから ​`<tierId>`​ で渡される SLA 層を削除します。

このコマンドでは、デフォルトのフラグ ​`--help`​、一般フラグ、認証フラグのみを受け入れます。

## [](#api-mgr-tier-list)api-mgr:tier:list

\> api-mgr:tier:list \[flags\] <apiInstanceId> \[searchText\]

このコマンドは、​`<apiInstanceId>`​ で渡される API インスタンスの SLA 層をリストします。

このコマンドでは、デフォルトの ​`--help`​ フラグ、一般フラグ、認証フラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得する結果の数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--limit 2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--offset</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された API の数をオフセットする</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--offset 3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output &lt;value&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答形式を指定する。サポートされている値は、​<code>table</code>​ (デフォルト) および ​<code>json</code>​ です</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--output json</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--sort</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>渡された項目名の結果を並び替える</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--sort "Latest Version"</code></p>
</div></div></td>
</tr>
</tbody>
</table>