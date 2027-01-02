---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 15a4086c167bf5ece51ffea4621bd175f4f25460b8f6e4fe38938ecba8ca6cc0
title: Amazon S3 Connector 5.8 リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.8/amazon-s3-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b284de116ace1329d46a42f972051a081387841878b417455557c324d78e156
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.8"
latest: false
---
# Amazon S3 Connector 5.8 リファレンス

Amazon S3 用 Anypoint Connector (Amazon S3 Connector) を使用すると、Amazon S3 API に接続できます。これにより、Amazon S3 と連携して、オブジェクトを保存したり、他の AWS サービスでデータをダウンロードして使用したり、インターネットストレージが必要なアプリケーションをビルドしたりできます。

## [](#config)設定

Amazon S3 Connector のデフォルト設定。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定の名前。コネクタはこの名前の設定を参照します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#config_basic">Basic (基本)</a>​</p>
</li>
<li>
<p><a href="#config_role">Role (ロール)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定の接続種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Policy (有効期限ポリシー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#ExpirationPolicy">Expiration Policy (有効期限ポリシー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#config_basic)基本接続種別

Amazon STS が提供するセッショントークンを使用して Amazon S3 に接続します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Session Token (セッショントークン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon Secure Token Service (STS) が提供するセッショントークン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リモートサーバーへの接続を確立するときのコネクタの待機時間。この時間を経過するとタイムアウトします。値 ​<code>0</code>​ は無限を意味するため、お勧めできません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>50</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout Unit (接続タイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>DAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Connection Timeout (接続タイムアウト)]</strong>​ 項目の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>SECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Connections (最大接続数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>許可される開いた HTTP 接続の最大数を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Socket Timeout (ソケットタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続がタイムアウトする前に、確立または開いた接続でのデータの転送をソケットで待機する時間。値 ​<code>0</code>​ は無限を意味するため、お勧めできません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>50</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Socket Timeout Unit (ソケットタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>DAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Socket Timeout (ソケットタイムアウト)]</strong>​ 項目の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>SECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Key (アクセスキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するアクセスキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Secret Key (シークレットキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するシークレットキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Region Endpoint (リージョンエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トピックリージョンエンドポイントを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>US_EAST_1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Try Default AWSCredentials Provider Chain (デフォルトの AWSCredentials プロバイダーチェーンを試す)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS 環境からログイン情報を取得するには、この項目を ​<code>true</code>​ に設定します。詳細は、 <a href="https://docs.aws.amazon.com/sdk-for-java/v2/developer-guide/credentials.html">「Using Credentials (ログイン情報の使用)」</a>​を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom Service Endpoint (カスタムサービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムサービスエンドポイントを設定します。VPC エンドポイントなど、非標準のサービスエンドポイントが必要な場合に役立ちます。ローカル接続の場合、この項目を ​<code>http://localhost:8000/</code>​ に設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS Configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS を設定します。HTTPS プロトコルを使用する場合、TLS を設定する必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コネクタ操作で外部サーバーへの接続に失敗した場合に使用する再接続戦略を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host (ホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシホスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシポート。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシユーザー名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Domain (ドメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシドメイン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Workstation (ワークステーション)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシワークステーション。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Force Global Bucket Access (グローバルバケットアクセスを強制)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このオプションを有効にすると、このコネクタ用に設定されたリージョン以外のリージョンに対してバケット関連の操作を実行できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>S3 Compatible Storage URL (S3 互換ストレージの URL) (非推奨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>S3 互換ストレージが使用されている場合に接続する URL。指定されていない場合、コネクタにはデフォルトの AWS S3 の URL が使用されます。​<strong>[Custom Service Endpoint (カスタムサービスエンドポイント)]</strong>​ と ​<strong>[S3 Compatible Storage URL (S3 互換ストレージの URL)]</strong>​ の両方が指定されている場合は、​<strong>[Custom Service Endpoint (カスタムサービスエンドポイント)]</strong>​ が使用されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#config_role)ロール接続種別

クロスアカウントアクセスを許可するロールを一意に特定する Amazon ロール ARN を使用します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ロール接続種別は、スタンドアロン、CloudHub 2.0、または Runtime Fabric デプロイメントでのみサポートされます。CloudHub デプロイメントではロール接続種別はサポートされていません。</td></tr></tbody></table>

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role ARN (ロール ARN)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クロスアカウントアクセスを取得するために使用するロールを一意に特定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom STS Endpoint (カスタム STS エンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタム STS エンドポイントを設定します。VPC エンドポイントなど、非標準のサービスエンドポイントが必要な場合に役立ちます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リモートサーバーへの接続を確立するときのコネクタの待機時間。この時間を経過するとタイムアウトします。値 ​<code>0</code>​ は無限を意味するため、お勧めできません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>50</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout Unit (接続タイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>DAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Connection Timeout (接続タイムアウト)]</strong>​ 項目の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>SECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Connections (最大接続数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>許可される開いた HTTP 接続の最大数を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Socket Timeout (ソケットタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続がタイムアウトする前に、確立または開いた接続でのデータの転送をソケットで待機する時間。値 ​<code>0</code>​ は無限を意味するため、お勧めできません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>50</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Socket Timeout Unit (ソケットタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>DAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Socket Timeout (ソケットタイムアウト)]</strong>​ 項目の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>SECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Key (アクセスキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するアクセスキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Secret Key (シークレットキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するシークレットキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Region Endpoint (リージョンエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トピックリージョンエンドポイントを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>US_EAST_1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Try Default AWSCredentials Provider Chain (デフォルトの AWSCredentials プロバイダーチェーンを試す)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS 環境からログイン情報を取得するには、この項目を ​<code>true</code>​ に設定します。詳細は、 <a href="https://docs.aws.amazon.com/sdk-for-java/v2/developer-guide/credentials.html">「Using Credentials (ログイン情報の使用)」</a>​を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom Service Endpoint (カスタムサービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムサービスエンドポイントを設定します。VPC エンドポイントなど、非標準のサービスエンドポイントが必要な場合に役立ちます。ローカル接続の場合、この項目を ​<code>http://localhost:8000/</code>​ に設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS Configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS を設定します。HTTPS プロトコルを使用する場合、TLS を設定する必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コネクタ操作で外部サーバーへの接続に失敗した場合に使用する再接続戦略を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host (ホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシホスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシポート。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシユーザー名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Domain (ドメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシドメイン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Workstation (ワークステーション)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能なプロキシワークステーション。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Force Global Bucket Access (グローバルバケットアクセスを強制)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このオプションを有効にすると、このコネクタ用に設定されたリージョン以外のリージョンに対してバケット関連の操作を実行できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>S3 Compatible Storage URL (S3 互換ストレージの URL) (非推奨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>S3 互換ストレージが使用されている場合に接続する URL。指定されていない場合、コネクタにはデフォルトの AWS S3 の URL が使用されます。​<strong>[Custom Service Endpoint (カスタムサービスエンドポイント)]</strong>​ と ​<strong>[S3 Compatible Storage URL (S3 互換ストレージの URL)]</strong>​ の両方が指定されている場合は、​<strong>[Custom Service Endpoint (カスタムサービスエンドポイント)]</strong>​ が使用されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#ソース)ソース

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Amazon S3 Connector で提供されているソースを使用するには、追加の設定が必要です。ソースを設定する前に​<a href="https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-config-topics#prereq" class="xref page">前提条件</a>​を確認してください。</td></tr></tbody></table>

- [On Deleted Object](#deleted-object-trigger)
- [On New Object](#new-object-trigger)

### [](#deleted-object-trigger)On Deleted Object

`<s3:deleted-object-trigger>`

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Amazon S3 Connector で提供されているソースを使用するには、追加の設定が必要です。ソースを設定する前に​<a href="https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-config-topics#prereq" class="xref page">前提条件</a>​を確認してください。</td></tr></tbody></table>

Amazon S3 バケットからオブジェクトが削除された時点で Mule フローを開始し、削除されたオブジェクトに関する SQS 通知を送信します。

このソースには、次の IAM 権限も追加する必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された ​<strong>Notification Queue Name (通知キュー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>sqs:ReceiveMessage</code>​</p>
</li>
<li>
<p><code>sqs:DeleteMessage</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された ​<strong>Notification Configuration Name (通知設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>s3:GetBucketNotification</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">未指定の ​<strong>Notification Queue Name (通知キュー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>sqs:CreateQueue</code>​</p>
</li>
<li>
<p><code>sqs:GetQueueAttributes</code>​</p>
</li>
<li>
<p><code>sqs:SetQueueAttributes</code>​</p>
</li>
<li>
<p><code>sqs:GetQueueUrl</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">未指定の ​<strong>Notification Configuration Name (通知設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>s3:PutBucketNotification</code></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Primary Node Only (プライマリノードのみ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスターでの Mule インスタンスの実行時、このソースをプライマリノード上でのみ実行するかどうかを決定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scheduling Strategy (スケジュール戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>scheduling-strategy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポーリングをトリガーするスケジューラーを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redelivery Policy (再配信ポリシー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RedeliveryPolicy">Redelivery Policy (再配信ポリシー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>同じメッセージの再配信を処理するためのポリシーを定義します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Notification Queue Name (通知キュー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>S3 バケットで新しいオブジェクトが削除されたときにユーザーに通知するために使用する Amazon SQS キューの名前。省略した場合、​<code>MULE-S3-TRIGGER-DELETED-QUEUE-&lt;'bucket-name'&gt;</code>​ が使用されます。​<strong>Notification Queue Name (通知キュー名)</strong>​ と ​<strong>Notification Configuration Name (通知設定名)</strong>​ は相互に排他的である点に注意してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Notification Configuration Name (通知設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ソースで使用する通知設定の名前を指定します。省略した場合、​<code>MULE-S3-TRIGGER-DELETED-OBJECT-CONF-&lt;'bucket-name'&gt;</code>​ が使用されます。通知設定が存在し、イベント種別が ​<code>s3:ObjectRemoved:*</code>​ である必要があります。イベント種別が同じである複数の設定で、プレフィックス設定やサフィックス設定が重複することはできません。<strong>Notification Queue Name (通知キュー名)</strong> と ​<strong>Notification Configuration Nam (通知設定名)</strong>​ は相互に排他的である点に注意してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#S3ObjectSummary">S3 Object Summary (S3 オブジェクトの概要)</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#S3ObjectAttributes">S3 Object Attributes (S3 オブジェクト属性)</a></p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定)関連する設定

- [設定](#config)

### [](#new-object-trigger)On New Object

`<s3:new-object-trigger>`

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Amazon S3 Connector で提供されているソースを使用するには、追加の設定が必要です。ソースを設定する前に​<a href="https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-config-topics#prereq" class="xref page">前提条件</a>​を確認してください。</td></tr></tbody></table>

Amazon S3 バケットでオブジェクトが作成された時点で Mule フローを開始し、新しいオブジェクトに関する SQS 通知を送信します。

このソースには、次の IAM 権限も追加する必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された ​<strong>Notification Queue Name (通知キュー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>sqs:ReceiveMessage</code>​</p>
</li>
<li>
<p><code>sqs:DeleteMessage</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された ​<strong>Notification Configuration Name (通知設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>s3:GetBucketNotification</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">未指定の ​<strong>Notification Queue Name (通知キュー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>sqs:CreateQueue</code>​</p>
</li>
<li>
<p><code>sqs:GetQueueAttributes</code>​</p>
</li>
<li>
<p><code>sqs:SetQueueAttributes</code>​</p>
</li>
<li>
<p><code>sqs:GetQueueUrl</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">未指定の ​<strong>Notification Configuration Name (通知設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>s3:PutBucketNotification</code></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Primary Node Only (プライマリノードのみ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスターでの Mule インスタンスの実行時、このソースをプライマリノード上でのみ実行するかどうかを決定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scheduling Strategy (スケジュール戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>scheduling-strategy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポーリングをトリガーするスケジューラーを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redelivery Policy (再配信ポリシー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RedeliveryPolicy">Redelivery Policy (再配信ポリシー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>同じメッセージの再配信を処理するためのポリシーを定義します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Notification Queue Name (通知キュー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>S3 バケットで新しいオブジェクトが作成されたときにユーザーに通知するために使用する Amazon SQS キューの名前。省略した場合、​<code>MULE-S3-TRIGGER-NEW-QUEUE-&lt;'bucket-name'&gt;</code>​ が使用されます。​<strong>Notification Queue Name (通知キュー名)</strong>​ と ​<strong>Notification Configuration Name (通知設定名)</strong>​ は相互に排他的である点に注意してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Notification Configuration Name (通知設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ソースで使用する通知設定の名前を指定します。省略した場合、​<code>MULE-S3-TRIGGER-NEW-OBJECT-CONF-&lt;'bucket-name'&gt;</code>​ が使用されます。通知設定が存在し、イベント種別が ​<code>s3:ObjectCreated:*</code>​ である必要があります。イベント種別が同じである複数の設定で、プレフィックス設定やサフィックス設定が重複することはできません。<strong>Notification Queue Name (通知キュー名)</strong> と ​<strong>Notification Configuration Nam (通知設定名)</strong>​ は相互に排他的である点に注意してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-2)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#S3ObjectSummary">S3 Object Summary (S3 オブジェクトの概要)</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#S3ObjectAttributes">S3 Object Attributes (S3 オブジェクト属性)</a></p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-2)関連する設定

- [設定](#config)

## [](#操作)操作

- [Abort Multipart Upload](#abortMultipartUpload)
- [Complete Multipart Upload](#completeMultipartUpload)
- [Copy Object](#copyObject)
- [Create Bucket](#createBucket)
- [Create Object](#createObject)
- [Create Object Presigned Uri](#createObjectPresignedUri)
- [Delete Bucket](#deleteBucket)
- [Delete Bucket Cors Configuration](#deleteBucketCorsConfiguration)
- [Delete Bucket Lifecycle Configuration](#deleteBucketLifecycleConfiguration)
- [Delete Bucket Policy](#deleteBucketPolicy)
- [Delete Bucket Tagging Configuration](#deleteBucketTaggingConfiguration)
- [Delete Bucket Website Configuration](#deleteBucketWebsiteConfiguration)
- [Delete Object](#deleteObject)
- [Delete Objects](#deleteObjects)
- [Get Bucket Acl](#getBucketAcl)
- [Get Bucket Cors Configuration](#getBucketCorsConfiguration)
- [Get Bucket Lifecycle Configuration](#getBucketLifecycleConfiguration)
- [Get Bucket Location](#getBucketLocation)
- [Get Bucket Logging Configuration](#getBucketLoggingConfiguration)
- [Get Bucket Notification Configuration](#getBucketNotificationConfiguration)
- [Get Bucket Policy](#getBucketPolicy)
- [Get Bucket Tagging Configuration](#getBucketTaggingConfiguration)
- [Get Bucket Versioning Configuration](#getBucketVersioningConfiguration)
- [Get Bucket Website Configuration](#getBucketWebsiteConfiguration)
- [Get Object](#getObject)
- [Get Object Acl](#getObjectAcl)
- [Get Object Metadata](#getObjectMetadata)
- [Initiate Multipart Upload](#initiateMultipartUpload)
- [List Buckets](#listBuckets)
- [List Multipart Uploads](#listMultipartUploads)
- [List Objects](#listObjects)
- [List Parts](#listParts)
- [List Versions](#listVersions)
- [Set Bucket Acl](#setBucketAcl)
- [Set Bucket Cors Configuration](#setBucketCorsConfiguration)
- [Set Bucket Lifecycle Configuration](#setBucketLifecycleConfiguration)
- [Set Bucket Logging Configuration](#setBucketLoggingConfiguration)
- [Set Bucket Notification Configuration](#setBucketNotificationConfiguration)
- [Set Bucket Policy](#setBucketPolicy)
- [Set Bucket Tagging Configuration](#setBucketTaggingConfiguration)
- [Set Bucket Versioning Configuration](#setBucketVersioningConfiguration)
- [Set Bucket Website Configuration](#setBucketWebsiteConfiguration)
- [Set Object Acl](#setObjectAcl)
- [Set Object Storage Class](#setObjectStorageClass)
- [Upload Part](#uploadPart)
- [Upload Part Copy](#uploadPartCopy)

### [](#abortMultipartUpload)Abort Multipart Upload

`<s3:abort-multipart-upload>`

マルチパートアップロードを中止します。マルチパートアップロードが中止されると、そのアップロード ID を使用して追加パートをアップロードできなくなります。以前にアップロードされたパートでコンシュームされているストレージは解放されます。ただし、現在進行中のパートのアップロードは、成功する場合もあれば失敗する場合もあります。そのため、すべてのパートでコンシュームされている全ストレージを完全に解放するために、特定のマルチパートアップロードを複数回中止することが必要になる場合もあります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>中止するマルチパートアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>中止するマルチパートアップロードのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>中止するアップロードの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-3)関連する設定

- [設定](#config)

#### [](#スロー)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#completeMultipartUpload)Complete Multipart Upload

`<s3:complete-multipart-upload>`

以前にアップロードされたパートを組み合わせてマルチパートアップロードを完了します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>完了するマルチパートアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>完了するマルチパートアップロードが保存されるキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>完了するマルチパートアップロードの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part ETags (パートの ETag)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PartETag">Part ETag (パートの ETag)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>完了するマルチパートアップロードの個々のパートを識別するパート番号と ETag のリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-3)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#CompleteMultipartUploadResult">Complete Multipart Upload Result</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-4)関連する設定

- [設定](#config)

#### [](#スロー-2)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#copyObject)Copy Object

`<s3:copy-object>`

コピー元オブジェクトを新しいコピー先にコピーします。オブジェクトをコピーするには、コール元のアカウントにコピー元オブジェクトへの読み取りアクセス権とコピー先バケットへの書き込みアクセス権が必要です。デフォルトでは、新しいオブジェクトメタデータが指定されていない限り、コピー元オブジェクトのすべてのオブジェクトメタデータが新しいコピー先オブジェクトにコピーされます。

アクセス制御リスト (ACL) は新しいオブジェクトにコピーされません。また、新しい ACL が指定されていない限り、​`PRIVATE`​ に設定されます。

コピー先バケットが指定されていない場合、コピー元バケットと同じバケットが使用されます (ローカルコピー)。見積オブジェクトの ​**Content-Type**​ HTTP ヘッダーは、指定した値で設定されます。​`null`​ が渡された場合、デフォルトの MIME タイプ ​`application/octet-stream`​ が設定されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source Bucket Name (コピー元バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元オブジェクトのバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source Key (コピー元キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source Version Id (コピー元バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーするコピー元オブジェクトの特定のバージョン (バージョン設定が有効になっている場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination Bucket Name (宛先バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー先オブジェクトのバケット。バケットが指定されていない場合、オブジェクトは同じバケット内でコピーされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination Key (コピー先キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー先オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Canned ACL (既定 ACL)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>PRIVATE</p>
</li>
<li>
<p>PUBLIC_READ​</p>
</li>
<li>
<p>PUBLIC_READ_WRITE​</p>
</li>
<li>
<p>AUTHENTICATED_READ​</p>
</li>
<li>
<p>LOG_DELIVERY_WRITE​</p>
</li>
<li>
<p>BUCKET_OWNER_READ​</p>
</li>
<li>
<p>BUCKET_OWNER_FULL_CONTROL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー先オブジェクトのアクセス制御リスト (ACL)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>PRIVATE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination Storage Class (コピー先ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Storage Class (ストレージクラス)] 列挙値のいずれか。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>STANDARD</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination User Metadata (コピー先ユーザーメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー先オブジェクトの新しいメタデータ。指定されている場合、これによりコピー元オブジェクトからコピーされたものが上書きされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Modified Since (変更基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定日以降にオブジェクトが変更された場合にのみこの要求が実行されるように制限する変更制約。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Unmodified Since (未変更基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この日付以降にオブジェクトが変更されなかった場合にのみこの要求が実行されるように制限する未変更制約。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encryption (暗号化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバー側の暗号化の暗号化方法。サポートされている値は ​<code>AES256</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Type (コンテンツタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー先オブジェクトの Content-Type HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-4)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#ObjectResult">Object Result (オブジェクトの結果)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-5)関連する設定

- [設定](#config)

#### [](#スロー-3)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#createBucket)Create Bucket

`<s3:create-bucket>`

新しいバケットを作成します。この操作が成功するには、コネクタが匿名として設定されていない必要があります。バケット名は、すべての Amazon S3 ユーザーで一意である必要があります。バケットの所有権は、インターネットドメイン名の所有権と似ています。Amazon S3 内では、1 人のユーザーのみが各バケットを所有します。Amazon S3 で一意の名前のバケットが作成されたら、任意の方法でバケット内のオブジェクトを整理して名前を付けることができます。

オーナーに Amazon S3 アカウントがある限り、バケットの所有権は保持されます。DNS 要件に準拠するには、バケット名が 3 ～ 63 文字である必要があります。アンダースコア、連続したピリオド、ピリオドの横にダッシュ、大文字が含まれていない必要があります。また、末尾はダッシュではない必要があります。

アプリケーションの高可用性コードパスでバケットの作成または削除コールを実行しないでください。個別の初期化やセットアップでバケットを作成または削除してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成するバケット。まだ存在していないバケットである必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>リージョン</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいバケットを作成するリージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>US_STANDARD</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Canned ACL (既定 ACL)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>PRIVATE</p>
</li>
<li>
<p>PUBLIC_READ​</p>
</li>
<li>
<p>PUBLIC_READ_WRITE​</p>
</li>
<li>
<p>AUTHENTICATED_READ​</p>
</li>
<li>
<p>LOG_DELIVERY_WRITE​</p>
</li>
<li>
<p>BUCKET_OWNER_READ​</p>
</li>
<li>
<p>BUCKET_OWNER_FULL_CONTROL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいバケットのアクセス制御リスト (ACL)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>PRIVATE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-5)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Bucket">Bucket (バケット)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-6)関連する設定

- [設定](#config)

#### [](#スロー-4)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#createObject)Create Object

`<s3:create-object>`

オブジェクトを S3 にアップロードします。サポートされているコンテンツは、入力ストリーム、文字列、バイト配列、ファイルです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Content (オブジェクトのコンテンツ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>S3 にアップロードされるコンテンツ。​<code>PutObjectRequest</code>​ を作成できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Canned ACL (既定 ACL)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>PRIVATE</p>
</li>
<li>
<p>PUBLIC_READ​</p>
</li>
<li>
<p>PUBLIC_READ_WRITE​</p>
</li>
<li>
<p>AUTHENTICATED_READ​</p>
</li>
<li>
<p>LOG_DELIVERY_WRITE​</p>
</li>
<li>
<p>BUCKET_OWNER_READ​</p>
</li>
<li>
<p>BUCKET_OWNER_FULL_CONTROL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいオブジェクトのアクセス制御リスト (ACL)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>PRIVATE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Kms Master Key (KMS マスターキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS KMS マスターキーを使用して、S3 バケットにアップロードされたオブジェクトを暗号化します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Metadata (ユーザーメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーメタデータ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトが最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Length (コンテンツの長さ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたオブジェクトのサイズ (バイト単位) を示す Content-Length HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Type (コンテンツタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたオブジェクトに保存されているコンテンツタイプを示す Content-Type HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Language (コンテンツ言語)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>含まれるエンティティの対象オーディエンスの自然言語を示す Content-Language HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Encoding (コンテンツエンコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトに適用されているコンテンツのエンコード、および Content-Type 項目で参照されるメディア種別を取得するために適用する必要があるデコードメカニズムを指定する、省略可能な Content-Encoding HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Cache Control (キャッシュコントロール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーが HTTP 要求または返信チェーンに沿ってキャッシュ動作を指定できる、省略可能な Cache-Control HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content MD5 (コンテンツ MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RFC 1864 に従う、関連付けられたオブジェクト (ヘッダーを含まないコンテンツ) の Base64 でエンコードされた 128 ビット MD5 ダイジェスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Disposition (コンテンツ配置)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>保存されたオブジェクトの推奨ファイル名などの表示情報を指定する、省略可能な Content-Disposition HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンティティタグ。オブジェクトのハッシュ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられた Amazon S3 オブジェクトのバージョン ID (使用可能な場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Algorithm (SSE アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 がオブジェクトを作成するときに使用するサーバー側の暗号化アルゴリズムを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Customer Algorithm (SSE 顧客アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトを暗号化するときに使用するアルゴリズムを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Customer Key Md5 (SSE 顧客キー MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RFC 1321 に従う、暗号化キーの base64 でエンコードされた 128 ビット MD5 ダイジェストを指定します。Amazon S3 はこのヘッダーをメッセージの整合性チェックに使用して、暗号化キーがエラーなしで送信されるようにします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time (有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限 (時間)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time Rule Id (有効期限 (時間) ルール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限設定のルール ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Restore Expiration Time (復元の有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクト新しい復元有効期限。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Ongoing Restore (進行中の復元)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>進行中の復元要求があるかどうかを示すブール値を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Http Expires Date (HTTP の有効期限 (日))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトがキャッシュできなくなる日付を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのストレージクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>STANDARD</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Aws Kms Key Id (SSE AWS KMS キー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 オブジェクトのサーバー側の暗号化に使用される AWS Key Management System キー ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Requester Charged (課金されるリクエスター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのリクエスター支払いが有効になっている場合、リクエスター支払いが無効な状態のバケットからの操作では ​<code>403</code>​ エラーが発生します。バケットオーナーはその要求に対して課金されます。リクエスター支払いを有効にすると、バケットへの匿名アクセス権が無効になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Replication Status (複製の状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトがクロスリージョン複製のコピー元またはコピー先であるバケットからのものである場合の複製の状況。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-6)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#ObjectResult">Object Result (オブジェクトの結果)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-7)関連する設定

- [設定](#config)

#### [](#スロー-5)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#createObjectPresignedUri)Create Object Presigned Uri

`<s3:create-object-presigned-uri>`

Amazon S3 オブジェクトにアクセスするための事前に署名された URL を返します。事前に署名された URL は他のユーザーと共有できます。これにより、アカウントの AWS セキュリティログイン情報を入力することなくリソースにアクセスできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この要求に関連するバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この要求に関連オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration (有効期限)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>事前に署名された新しい URL が Amazon S3 で受け入れられなくなる有効期限 (ミリ秒)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>900000</code>​ (15 分)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content MD5 (コンテンツ MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求の想定される Content-MD5 ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Type (コンテンツタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求の想定される Content-Type。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Method (メソッド)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>GET</p>
</li>
<li>
<p>POST</p>
</li>
<li>
<p>PUT</p>
</li>
<li>
<p>DELETE</p>
</li>
<li>
<p>HEAD</p>
</li>
<li>
<p>PATCH</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この要求で使用される HTTP メソッド (GET、PUT、DELETE、HEAD)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>PUT</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse S3 Encryption (SSE S3 暗号化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AES256</p>
</li>
<li>
<p>KMS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>事前に署名された URL で使用される暗号化方法 (KMS、AES256)。この項目は、HTTP GET メソッドでは使用できません。この項目に値を設定して HTTP GET メソッドを使用すると、エラーが発生します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-7)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-8)関連する設定

- [設定](#config)

#### [](#スロー-6)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteBucket)Delete Bucket

`<s3:delete-bucket>`

指定されたバケットを削除します。バケットのすべてのオブジェクト (バージョン設定が有効化されたことがある場合はすべてのオブジェクトバージョン) は、バケットを削除する前に削除しておく必要があります。この制限を緩和するには、属性 force=​`true`​ を指定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Force (強制)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(省略可能) 空でない場合でもバケットを削除する場合は、このオプションを ​<code>true</code>​ に設定します。このシナリオでは操作が失敗するようにするには、デフォルトのままにします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-9)関連する設定

- [設定](#config)

#### [](#スロー-7)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteBucketCorsConfiguration)Delete Bucket Cors Configuration

`<s3:delete-bucket-cors-configuration>`

バケットに設定されたクロスオリジン設定情報を削除します。この操作を使用するには、s3:PutCORSConfiguration アクションを実行するための権限が必要です。バケットオーナーには、デフォルトでこの権限があり、この権限を他のユーザーに付与できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クロスオリジン設定を削除するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-10)関連する設定

- [設定](#config)

#### [](#スロー-8)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteBucketLifecycleConfiguration)Delete Bucket Lifecycle Configuration

`<s3:delete-bucket-lifecycle-configuration>`

指定されたバケットからライフサイクル設定を削除します。バケットに関連付けられているライフサイクルサブリソースのすべてのライフサイクル設定ルールが削除されます。オブジェクトの有効期限は切れなくなり、削除されたライフサイクル設定のルールに基づいて自動的にオブジェクトが削除されることがなくなります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ライフサイクル設定を削除するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-11)関連する設定

- [設定](#config)

#### [](#スロー-9)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteBucketPolicy)Delete Bucket Policy

`<s3:delete-bucket-policy>`

バケットのポリシーを削除します。バケットのオーナーのみがバケットポリシーを削除できます。バケットポリシーを使用すると、バケットリソースと含まれるオブジェクトリソースの両方のアクセス制御をバケットレベルで管理できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーを削除するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-12)関連する設定

- [設定](#config)

#### [](#スロー-10)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteBucketTaggingConfiguration)Delete Bucket Tagging Configuration

`<s3:delete-bucket-tagging-configuration>`

指定されたバケットに関連付けられているタギング設定を削除します。バケットオーナーには、デフォルトでこの権限があり、この権限を他のユーザーに付与できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>タグを削除するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-13)関連する設定

- [設定](#config)

#### [](#スロー-11)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteBucketWebsiteConfiguration)Delete Bucket Website Configuration

`<s3:delete-bucket-website-configuration>`

バケットの Web サイト設定を削除します。この操作には、DeleteBucketWebsite 権限が必要です。デフォルトでは、バケットオーナーのみがバケットに関連付けられている Web サイト設定を削除できます。ただし、バケットオーナーは、​`S3:DeleteBucketWebsite`​ 権限を他のユーザーに付与するバケットポリシーを作成して、Web サイト設定を削除する権限を他のユーザーに付与できます。

Web サイト設定のないバケットでこの操作を呼び出しても失敗しません。存在しないバケットでこの操作を呼び出すと失敗します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web サイト設定を削除するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-14)関連する設定

- [設定](#config)

#### [](#スロー-12)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteObject)Delete Object

`<s3:delete-object>`

特定のオブジェクトを削除します。この操作は、そのバージョンが含まれるバケットのオーナーのみが実行できます。バージョンを指定する場合、バージョン設定が有効になっている必要があります。

削除すると、そのバージョンは復元できなくなります。バージョンを指定しない場合、オブジェクトを削除したときにバージョン設定が有効になっていないとオブジェクトを復元できなくなります。存在しないオブジェクトを削除しようとすると、Amazon S3 からエラーメッセージではなく成功メッセージが返されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除するオブジェクトの特定のバージョン (バージョン設定が有効になっている場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-15)関連する設定

- [設定](#config)

#### [](#スロー-13)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#deleteObjects)Delete Objects

`<s3:delete-objects>`

S3 の 1 つのバケットの複数のオブジェクトを削除します。キーのバージョンの指定は省略可能です。一部のオブジェクトは正常に削除されるが、一部の試行でエラーが発生する可能性もあります。要求のいずれかのオブジェクトを削除できない場合、このメソッドは、エラーの詳細と共に ​`com.amazonaws.services.s3.model.MultiObjectDeleteException`​ をスローします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Keys (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#KeyVersion">Key Version (キーバージョン)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。バージョンは省略可能です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-16)関連する設定

- [設定](#config)

#### [](#スロー-14)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketAcl)Get Bucket Acl

`<s3:get-bucket-acl>`

指定されたバケットのアクセス制御リスト (ACL) を返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ACL を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-8)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Grant">Grant (許可)</a>​ の配列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#AccessControlListAttributes">Access Control List Attributes (アクセス制御リスト属性)</a></p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-17)関連する設定

- [設定](#config)

#### [](#スロー-15)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketCorsConfiguration)Get Bucket Cors Configuration

`<s3:get-bucket-cors-configuration>`

バケットに設定された CORS 設定情報を返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CORS 設定情報を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-9)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#CORSRule">CORS Rule (CORS ルール)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-18)関連する設定

- [設定](#config)

#### [](#スロー-16)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketLifecycleConfiguration)Get Bucket Lifecycle Configuration

`<s3:get-bucket-lifecycle-configuration>`

バケットに設定されたライフサイクル設定情報を返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ライフサイクル設定情報を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-10)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#BLCRule">BLC Rule (BLC ルール)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-19)関連する設定

- [設定](#config)

#### [](#スロー-17)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketLocation)Get Bucket Location

`<s3:get-bucket-location>`

Amazon S3 が指定されたバケットを保存する地理的リージョンを返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-11)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-20)関連する設定

- [設定](#config)

#### [](#スロー-18)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketLoggingConfiguration)Get Bucket Logging Configuration

`<s3:get-bucket-logging-configuration>`

バケットのロギング状況と、その状況を表示および変更するためのユーザー権限を返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロギング状況を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-12)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#BucketLoggingConfiguration">Bucket Logging Configuration</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-21)関連する設定

- [設定](#config)

#### [](#スロー-19)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketNotificationConfiguration)Get Bucket Notification Configuration

`<s3:get-bucket-notification-configuration>`

バケットの通知設定を返します。現在、トピック設定のみがサポートされています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>通知設定を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-13)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-22)関連する設定

- [設定](#config)

#### [](#スロー-20)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketPolicy)Get Bucket Policy

`<s3:get-bucket-policy>`

指定されたバケットのポリシーを返します。バケットのオーナーのみがバケットポリシーを取得できます。バケットにポリシーが設定されていない場合、null のポリシーテキスト項目が返されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーを取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-14)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-23)関連する設定

- [設定](#config)

#### [](#スロー-21)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketTaggingConfiguration)Get Bucket Tagging Configuration

`<s3:get-bucket-tagging-configuration>`

バケットに関連付けられているタグセットを返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>タギング設定を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-15)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Array of Object (オブジェクトの配列)</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-24)関連する設定

- [設定](#config)

#### [](#スロー-22)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketVersioningConfiguration)Get Bucket Versioning Configuration

`<s3:get-bucket-versioning-configuration>`

指定されたバケットのバージョン設定を返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バージョン設定を取得するバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-16)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock"><strong> OFF
</strong> ENABLED
** SUSPENDED</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-25)関連する設定

- [設定](#config)

#### [](#スロー-23)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getBucketWebsiteConfiguration)Get Bucket Website Configuration

`<s3:get-bucket-website-configuration>`

特定のバケットの Web サイトを返します。この操作には、GetBucketWebsite 権限が必要です。デフォルトでは、バケットオーナーのみがバケットの Web サイト設定を読み取ることができます。ただし、バケットオーナーは、GetBucketWebsite 権限を他のユーザーに付与するバケットポリシーを作成して、Web サイト設定の読み取りを他のユーザーに許可できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-17)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#BucketWebsiteConfiguration">Bucket Website Configuration</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-26)関連する設定

- [設定](#config)

#### [](#スロー-24)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getObject)Get Object

`<s3:get-object>`

指定されたバケットとキーで Amazon S3 に保存されているオブジェクトを返します。指定された制約を満たしていない場合、null を返します。Amazon S3 のオブジェクトを取得するには、コール元にオブジェクトに対する com.amazonaws.services.s3.model.Permission#Read アクセス権が必要です。

この操作を使用する場合、コール元は非常に慎重に作業する必要があります。返される Amazon S3 オブジェクトには、HTTP 接続のデータのダイレクトストリームが含まれています。基盤となる HTTP 接続は、ユーザーがデータの読み取りを完了してストリームを閉じるまで終了できません。条件付き get 制約について、Amazon S3 は将来の日付を無視します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するオブジェクトの特定のバージョン (バージョン設定が有効になっている場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Modified Since (変更基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定日以降にオブジェクトが変更された場合にのみこの要求が実行されるように制限する変更制約。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Unmodified Since (未変更基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この日付以降にオブジェクトが変更されなかった場合にのみこの要求が実行されるように制限する未変更制約。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output Mime Type (出力 MIME タイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この操作で出力されるペイロードの MIME タイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output Encoding (出力エンコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この操作で出力されるペイロードのエンコード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Streaming Strategy (ストリーミング戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream (反復可能なメモリ内ストリーム)</a>​</p>
</li>
<li>
<p><a href="#repeatable-file-store-stream">Repeatable File Store Stream (反復可能なファイルストアストリーム)</a>​</p>
</li>
<li>
<p>non-repeatable-stream</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule によるストリームの処理方法を設定します。反復可能ストリームは、デフォルトの動作です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>起動</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの指定された範囲バイトをダウンロードする範囲ヘッダーの開始バイト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>End (終了)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの指定された範囲バイトをダウンロードする範囲ヘッダーの終了バイト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>9223372036854775806</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-18)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary (バイナリ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#S3ObjectAttributes">S3 Object Attributes (S3 オブジェクト属性)</a></p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-27)関連する設定

- [設定](#config)

#### [](#スロー-25)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getObjectAcl)Get Object Acl

`<s3:get-object-acl>`

オブジェクトのアクセス制御リスト (ACL) を返します。デフォルトでは、GET はオブジェクトの現在のバージョンに関する ACL 情報を返します。別のバージョンに関する ACL 情報を返すには、​**\[Version ID (バージョン ID)\]**​ パラメーターを使用します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバージョン ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-19)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Grant">Grant (許可)</a>​ の配列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#AccessControlListAttributes">Access Control List Attributes (アクセス制御リスト属性)</a></p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-28)関連する設定

- [設定](#config)

#### [](#スロー-26)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#getObjectMetadata)Get Object Metadata

`<s3:get-object-metadata>`

指定されたバケットとキーで Amazon S3 に保存されているオブジェクトメタデータを返します。Amazon S3 のオブジェクトメタデータを返すには、コール元にオブジェクトに対する com.amazonaws.services.s3.model.Permission#Read アクセス権が必要です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>返されるメタデータが含まれるオブジェクトの特定のバージョン (バージョン設定が有効になっている場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-20)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#ObjectMetadataParameterGroup">Object Metadata Parameter Group (オブジェクトメタデータパラメーターグループ)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-29)関連する設定

- [設定](#config)

#### [](#スロー-27)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#initiateMultipartUpload)Initiate Multipart Upload

`<s3:initiate-multipart-upload>`

マルチパートアップロードを開始し、マルチパートアップロード内のすべてのパートを関連付けるアップロード ID を返します。後続のパートのアップロード要求ごとにこのアップロード ID を指定します。このアップロード ID を最終要求に含めて、マルチパートアップロード要求を完了または中止します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいマルチパートアップロードを作成するバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいマルチパートアップロードを保存するキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Metadata (オブジェクトメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#ObjectMetadataParameterGroup">Object Metadata Parameter Group (オブジェクトメタデータパラメーターグループ)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成する新しいオブジェクトに関する追加情報 (コンテンツタイプ、エンコードなど)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Canned ACL (既定 ACL)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>PRIVATE</p>
</li>
<li>
<p>PUBLIC_READ​</p>
</li>
<li>
<p>PUBLIC_READ_WRITE​</p>
</li>
<li>
<p>AUTHENTICATED_READ​</p>
</li>
<li>
<p>LOG_DELIVERY_WRITE​</p>
</li>
<li>
<p>BUCKET_OWNER_READ​</p>
</li>
<li>
<p>BUCKET_OWNER_FULL_CONTROL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードの完了時に作成されるオブジェクトの権限を設定するために使用される既定アクセス制御リスト (ACL) (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>PRIVATE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redirect Location (リダイレクト先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいオブジェクトのリダイレクト先 (省略可能) を取得します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-21)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-30)関連する設定

- [設定](#config)

#### [](#スロー-28)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#listBuckets)List Buckets

`<s3:list-buckets>`

要求の認証済み送信者が所有するすべての Amazon S3 バケットのリストを返します。ユーザーは、Amazon S3 に登録されている有効な AWS アクセスキー ID で認証されている必要があります。匿名要求ではバケットをリストできません。また、ユーザーは作成していないバケットをリストできません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>リージョン</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットをリストするリージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-22)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Bucket">Bucket (バケット)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-31)関連する設定

- [設定](#config)

#### [](#スロー-29)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#listMultipartUploads)List Multipart Uploads

`<s3:list-multipart-uploads>`

進行中のマルチパートアップロードをリストします。進行中のマルチパートアップロードは、InitiateMultipartUpload 要求を使用して開始されたが、まだ完了していないか、中止されていないマルチパートアップロードです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delimiter (区切り文字)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プレフィックスと最初に出現する区切り文字の間に同じ文字列が含まれるキーのマルチパートアップロードを 1 つの結果要素に結合する区切り文字パラメーター (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding Type (エンコード種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答で適用されるエンコード方法を示すエンコード種別パラメーター (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Marker (キーマーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果のどこからリストするのかを示すキーマーカー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Uploads (最大アップロード数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>返されるアップロードの最大数 (省略可能)。この要求でアップロードの最大数が設定されていない場合は null になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Prefix (プレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答を指定されたプレフィックスで始まるキーのマルチパートアップロードに制限するプレフィックスパラメーター (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id Marker (アップロード ID マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果のどこからリストするのかを示すアップロード ID マーカー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-23)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#MultipartUploadListing">Multipart Upload Listing (マルチパートアップロードリスト)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-32)関連する設定

- [設定](#config)

#### [](#スロー-30)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#listObjects)List Objects

`<s3:list-objects>`

特定のプレフィックスのすべてのオブジェクトをリストします (遅延あり)。S3 ではオブジェクト数が制限されておらず、このリストで任意の量のオブジェクトを取得できるため、反復処理の間に API に対して追加コールを実行することが必要になる場合があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Prefix (プレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするオブジェクトのプレフィックス。指定されていない場合、すべてのオブジェクトがリストされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Marker (マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのリストを開始する場所。マーカーの後のリストには、辞書的順序で並び替えられたキーのみが表示されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delimiter (区切り文字)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プレフィックスと最初に出現する区切り文字の間に同じ文字列が含まれるキーを 1 つの結果要素に積み上げます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Keys (最大キー数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ページごとに返されるキーの最大数。指定されていない場合、S3 によってページごとに返される結果数が制限されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding Type (エンコード種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NOT_ENCODED​</p>
</li>
<li>
<p>URL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答で適用されるエンコード方法。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NOT_ENCODED</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Streaming Strategy (ストリーミング戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable (反復可能なメモリ内イテラブル)</a>​</p>
</li>
<li>
<p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable (反復可能なファイルストアイテラブル)</a>​</p>
</li>
<li>
<p>non-repeatable-iterable</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule によるストリームの処理方法を設定します。反復可能ストリームは、デフォルトの動作です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-24)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#S3ObjectSummary">S3 Object Summary (S3 オブジェクトの概要)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-33)関連する設定

- [設定](#config)

#### [](#スロー-31)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#listParts)List Parts

`<s3:list-parts>`

特定のマルチパートアップロードのアップロードされているパートをリストします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートをリストするマルチパートアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするパートが含まれる関連マルチパートアップロードのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするパートが含まれるマルチパートアップロードの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding Type (エンコード種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答で適用されるエンコード方法を示すエンコード種別パラメーター (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Parts (最大パート数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートのリストで返されるパートの最大数 (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number Marker (パート番号マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果のどこからパートのリストを開始するのかを示すパート番号マーカー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-25)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#PartListing">Part Listing (パートリスト)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-34)関連する設定

- [設定](#config)

#### [](#スロー-32)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#listVersions)List Versions

`<s3:list-versions>`

バージョン設定が有効になっている特定のバケットのすべてのオブジェクトバージョンをリストします (遅延あり)。S3 ではオブジェクト数が制限されておらず、このリストで任意の量のオブジェクトバージョンを取得できるため、反復処理の間に API に対して追加コールを実行することが必要になる場合があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Prefix (プレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたプレフィックスで始まるキーに応答を制限するパラメーター (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Marker (キーマーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたバケットのすべてのバージョンの並び替え済みリストのどこから結果を返すのかを示します。結果は、必ず最初にアルファベット順に並び替えられ、次にバージョン順 (最新バージョンが最初) に並び替えられます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id Marker (バージョン ID マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたバケットのすべてのバージョンの並び替え済みリストのどこから結果を返すのかを示します。結果は、必ず最初にアルファベット順に並び替えられ、次にバージョン順 (最新バージョンが最初) に並び替えられます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delimiter (区切り文字)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プレフィックスと最初に出現する区切り文字の間に同じ文字列が含まれるキーをリストの 1 つの結果要素に積み上げます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Results (最大結果数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ページごとに返される結果の最大数。指定されていない場合、S3 によってページごとに返される結果数が制限されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding Type (エンコード種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NOT_ENCODED​</p>
</li>
<li>
<p>URL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>応答に適用されるエンコード方法。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NOT_ENCODED</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Streaming Strategy (ストリーミング戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable (反復可能なメモリ内イテラブル)</a>​</p>
</li>
<li>
<p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable (反復可能なファイルストアイテラブル)</a>​</p>
</li>
<li>
<p>non-repeatable-iterable</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule によるストリームの処理方法を設定します。反復可能ストリームは、デフォルトの動作です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-26)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#S3VersionSummary">S3 Version Summary (S3 バージョンの概要)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-35)関連する設定

- [設定](#config)

#### [](#スロー-33)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketAcl)Set Bucket Acl

`<s3:set-bucket-acl>`

アクセス制御リスト (ACL) を使用して、既存のバケットの権限を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ACL のオーナー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Grants (許可)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Grant">Grant (許可)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ACL の許可。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-36)関連する設定

- [設定](#config)

#### [](#スロー-34)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketCorsConfiguration)Set Bucket Cors Configuration

`<s3:set-bucket-cors-configuration>`

バケットの CORS 設定を定義します。設定が存在する場合、Amazon S3 によって置き換えられます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Rules</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#CORSRule">CORS Rule (CORS ルール)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのクロスオリジンルール。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-37)関連する設定

- [設定](#config)

#### [](#スロー-35)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketLifecycleConfiguration)Set Bucket Lifecycle Configuration

`<s3:set-bucket-lifecycle-configuration>`

バケットの新しいライフサイクル設定を作成するか、既存のライフサイクル設定を置き換えます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Lifecycle Configuration Rules (ライフサイクル設定ルール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BLCRule">BLC Rule (BLC ルール)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのライフサイクル設定ルール。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-38)関連する設定

- [設定](#config)

#### [](#スロー-36)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketLoggingConfiguration)Set Bucket Logging Configuration

`<s3:set-bucket-logging-configuration>`

バケットのロギングパラメーターを設定し、ロギングパラメーターを表示または変更できるユーザーの権限を指定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Logging Configuration</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BucketLoggingConfiguration">Bucket Logging Configuration</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのロギング設定。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-39)関連する設定

- [設定](#config)

#### [](#スロー-37)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketNotificationConfiguration)Set Bucket Notification Configuration

`<s3:set-bucket-notification-configuration>`

指定されたバケットの通知設定を定義します。デフォルトでは、新しいバケットに通知設定は定義されていません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>通知設定を定義する Amazon S3 バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Topic Configurations (トピック設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット通知設定を定義するためのすべてのオプションが含まれる要求オブジェクト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-40)関連する設定

- [設定](#config)

#### [](#スロー-38)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketPolicy)Set Bucket Policy

`<s3:set-bucket-policy>`

バケットのポリシーを設定します。以前に設定されたポリシーは上書きされます。バケットのオーナーのみがバケットポリシーを設定できます。バケットポリシーを使用すると、バケットリソースと含まれるオブジェクトリソースの両方のアクセス制御をバケットレベルで管理できます。バケットごとに指定できるポリシーは 1 つのみです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Policy Text (ポリシーテキスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーテキスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-41)関連する設定

- [設定](#config)

#### [](#スロー-39)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketTaggingConfiguration)Set Bucket Tagging Configuration

`<s3:set-bucket-tagging-configuration>`

タグのセットを既存のバケットに追加します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Tag Sets (タグセット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>タグのセット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-42)関連する設定

- [設定](#config)

#### [](#スロー-40)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketVersioningConfiguration)Set Bucket Versioning Configuration

`<s3:set-bucket-versioning-configuration>`

特定のバケットのバージョン設定の状況を設定します。バケットのバージョン設定の状況は、次のいずれかになります。

- `Off`
- `Enabled`
- `Suspended`

デフォルトでは、新しいバケットの状況は ​`Off`​ になります。バケットのバージョン設定が有効になると、状況を ​`Off`​ に戻すことはできません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Versioning Status (バージョン設定の状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>OFF</p>
</li>
<li>
<p>ENABLED</p>
</li>
<li>
<p>SUSPENDED</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>定義する設定。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-43)関連する設定

- [設定](#config)

#### [](#スロー-41)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setBucketWebsiteConfiguration)Set Bucket Website Configuration

`<s3:set-bucket-website-configuration>`

特定のバケットの Web サイト設定を定義します。この操作には、PutBucketWebsite 権限が必要です。デフォルトでは、バケットオーナーのみがバケットに関連付けられている Web サイトを設定できます。ただし、バケットオーナーは、S3:PutBucketWebsite 権限を他のユーザーに付与するバケットポリシーを作成して、Web サイトの設定を他のユーザーに許可できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Website Configuration</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BucketWebsiteConfiguration">Bucket Website Configuration</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットの Web サイト設定。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-44)関連する設定

- [設定](#config)

#### [](#スロー-42)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setObjectAcl)Set Object Acl

`<s3:set-object-acl>`

バケットにすでに存在するオブジェクトのアクセス制御リスト (ACL) 権限を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの特定のバージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ACL のオーナー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Grants (許可)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Grant">Grant (許可)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ACL の許可。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-45)関連する設定

- [設定](#config)

#### [](#スロー-43)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#setObjectStorageClass)Set Object Storage Class

`<s3:set-object-storage-class>`

特定のオブジェクトの Amazon S3 ストレージクラスを設定します。バージョン設定が有効になっているバケットのオブジェクトのストレージクラスを変更すると、新しいストレージクラスでオブジェクトの新しいバージョンが作成されます。オブジェクトの既存のバージョンでは、以前のストレージクラスが保持されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定するストレージクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>STANDARD</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-46)関連する設定

- [設定](#config)

#### [](#スロー-44)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#uploadPart)Upload Part

`<s3:upload-part>`

マルチパートアップロードのパートをアップロードします。パートをアップロードする前にマルチパートアップロードを開始する必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この新しいパートが関連付けられる既存の開始済みマルチパートアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>開始済みマルチパートアップロードのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この新しいパートが関連付けられる既存の開始済みマルチパートアップロードの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number (パート番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードの他のパートに対するこのパートの相対的な位置を表すパート番号。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Size (パートサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパートのサイズ (バイト)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Md5 Digest (MD5 ダイジェスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパートのコンテンツの MD5 ハッシュ (省略可能だが推奨)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content (コンテンツ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいパートのアップロードするデータが含まれるストリーム。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>File Offset (ファイルのオフセット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたファイルのオフセット (省略可能)。このオフセットからこのパートのデータのアップロードが開始されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Is Last Part (最後のパート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この要求の作成者が、このパートがマルチパートアップロードの最後にアップロードするパートであることを示した場合は ​<code>true</code>​ に設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-27)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#UploadPartResult">Upload Part Result (パートのアップロードの結果)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-47)関連する設定

- [設定](#config)

#### [](#スロー-45)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

### [](#uploadPartCopy)Upload Part Copy

`<s3:upload-part-copy>`

コピー元オブジェクトをマルチパートアップロードのパートにコピーします。オブジェクトをコピーするには、コール元のアカウントにコピー元オブジェクトへの読み取りアクセス権とコピー先バケットへの書き込みアクセス権が必要です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source Bucket Name (コピー元バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーするコピー元オブジェクトが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source Key (コピー元キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーするコピー元オブジェクトが保存されるコピー元バケットキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source Version Id (コピー元バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーされるコピー元オブジェクトのバージョン (コピー元バケットでバージョン設定が有効になっている場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination Bucket Name (宛先バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーされた新しいオブジェクトが含まれるコピー先バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination Key (コピー先キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーされた新しいオブジェクトが保存されるコピー先バケットキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この新しいパートが関連付けられる既存の開始済みマルチパートアップロードの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number (パート番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードの他のパートに対するこのパートの相対的な位置を表すパート番号。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Matching ETag Constraints (ETag 一致制約)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元オブジェクトのエンティティタグ (ETag) が、指定された値と一致する場合にコピーを実行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Modified Since (変更基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定日以降にコピー元オブジェクトが変更された場合にのみこの要求が実行されるように制限する変更制約 (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Unmodified Since (未変更基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定日以降にコピー元オブジェクトが変更されなかった場合にのみこの要求が実行されるように制限する未変更制約 (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>First Byte (最初のバイト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元バケットの 0 から始まる最初のバイト (省略可能)。このバイトからコピーが開始されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Byte (最後のバイト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元バケットの最後のバイト (省略可能)。このバイトまでコピーされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Variable (対象変数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を保存する変数の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Target Value (対象値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#出力-28)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#CopyPartResult">Copy Part Result (パートのコピーの結果)</a></p></td>
</tr>
</tbody>
</table>

#### [](#関連する設定-48)関連する設定

- [設定](#config)

#### [](#スロー-46)スロー

- S3:INVALID\_RANGE
- S3:REDIRECT
- S3:SERVICE\_UNAVAILABLE
- S3:REQUEST\_TIME\_TOO\_SKEWED
- S3:INVALID\_STORAGE\_CLASS
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
- S3:UNEXPECTED\_CONTENT
- S3:NO\_SUCH\_BUCKET
- S3:ENTITY\_TOO\_SMALL
- S3:INVALID\_SOAP\_REQUEST
- S3:INVALID\_PART
- S3:METADATA\_TOO\_LARGE
- S3:NO\_SUCH\_VERSION
- S3:PRECONDITION\_FAILED
- S3:BUCKET\_ALREADY\_EXISTS
- S3:MISSING\_SECURITY\_ELEMENT
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:INVALID\_URI
- S3:NOT\_SIGNED\_UP
- S3:INVALID\_ADDRESSING\_HEADER
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
- S3:INVALID\_PAYER
- S3:INVALID\_SECURITY
- S3:NO\_SUCH\_BUCKET\_POLICY
- S3:OPERATION\_ABORTED
- S3:INVALID\_ACCESS\_KEY\_ID
- S3:INVALID\_LOCATION\_CONSTRAINT
- S3:INLINE\_DATA\_TOO\_LARGE
- S3:SIGNATURE\_DOES\_NOT\_MATCH
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
- S3:KEY\_TOO\_LONG
- S3:INVALID\_BUCKET\_NAME
- S3:INVALID\_TOKEN
- S3:TEMPORARY\_REDIRECT
- S3:BUCKET\_NOT\_EMPTY
- S3:MALFORMED\_POST\_REQUEST
- S3:BAD\_DIGEST
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
- S3:REQUEST\_TIMEOUT
- S3:TOO\_MANY\_BUCKETS
- S3:NO\_SUCH\_KEY
- S3:MISSING\_ATTACHMENT
- S3:INVALID\_BUCKET\_STATE
- S3:RETRY\_EXHAUSTED
- S3:INVALID\_PART\_ORDER
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
- S3:INVALID\_POLICY\_DOCUMENT
- S3:MALFORMED\_XML
- S3:ACCOUNT\_PROBLEM
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
- S3:MISSING\_CONTENT\_LENGTH
- S3:INVALID\_DIGEST
- S3:ACCESS\_DENIED
- S3:MISSING\_REQUEST\_BODY\_ERROR
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
- S3:TOKEN\_REFRESH\_REQUIRED
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
- S3:INVALID\_OBJECT\_STATE
- S3:CONNECTIVITY
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
- S3:PERMANENT\_REDIRECT
- S3:INVALID\_REQUEST
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
- S3:UNKNOWN
- S3:MALFORMED\_ACL\_ERROR
- S3:CREDENTIALS\_NOT\_SUPPORTED
- S3:NOT\_IMPLEMENTED
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
- S3:INVALID\_ARGUMENT
- S3:NO\_SUCH\_UPLOAD
- S3:INTERNAL\_ERROR
- S3:SLOW\_DOWN
- S3:METHOD\_NOT\_ALLOWED
- S3:ENTITY\_TOO\_LARGE
- S3:EXPIRED\_TOKEN
- S3:MISSING\_SECURITY\_HEADER
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
- S3:INCOMPLETE\_BODY

## [](#object-types-オブジェクト種別)Object Types (オブジェクト種別)

- [Access Control List Attributes (アクセス制御リスト属性)](#AccessControlListAttributes)
- [BLC Rule (BLC ルール)](#BLCRule)
- [Bucket (バケット)](#Bucket)
- [Bucket Logging Configuration](#BucketLoggingConfiguration)
- [Bucket Website Configuration](#BucketWebsiteConfiguration)
- [Complete Multipart Upload Result](#CompleteMultipartUploadResult)
- [Copy Part Result (パートのコピーの結果)](#CopyPartResult)
- [CORS Rule (CORS ルール)](#CORSRule)
- [CRL File (CRL ファイル)](#crl-file)
- [Custom OCSP Responder (カスタム OCSP レスポンダー)](#custom-ocsp-responder)
- [Expiration Policy (有効期限ポリシー)](#ExpirationPolicy)
- [Grant (許可)](#Grant)
- [Grantee (被許可者)](#Grantee)
- [Key Store (キーストア)](#KeyStore)
- [Key Version (キーバージョン)](#KeyVersion)
- [Multipart Upload (マルチパートアップロード)](#MultipartUpload)
- [Multipart Upload Listing (マルチパートアップロードリスト)](#MultipartUploadListing)
- [Noncurrent Version Transition (最新以外のバージョンの移行)](#NoncurrentVersionTransition)
- [Object Metadata Parameter Group (オブジェクトメタデータパラメーターグループ)](#ObjectMetadataParameterGroup)
- [Object Result (オブジェクトの結果)](#ObjectResult)
- [Owner (オーナー)](#Owner)
- [Part ETag (パートの ETag)](#PartETag)
- [Part Listing (パートリスト)](#PartListing)
- [Part Summary (パートの概要)](#PartSummary)
- [Reconnect (再接続)](#reconnect)
- [Reconnect Forever (繰り返し再接続)](#reconnect-forever)
- [Reconnection (再接続)](#Reconnection)
- [Redelivery Policy (再配信ポリシー)](#RedeliveryPolicy)
- [Redirect Rule (リダイレクトルール)](#RedirectRule)
- [Repeatable File Store Iterable (反復可能なファイルストアイテラブル)](#repeatable-file-store-iterable)
- [Repeatable File Store Stream (反復可能なファイルストアストリーム)](#repeatable-file-store-stream)
- [Repeatable In Memory Iterable (反復可能なメモリ内イテラブル)](#repeatable-in-memory-iterable)
- [Repeatable In Memory Stream (反復可能なメモリ内ストリーム)](#repeatable-in-memory-stream)
- [Routing Rule (ルーティングルール)](#RoutingRule)
- [Routing Rule Condition (ルーティングルール条件)](#RoutingRuleCondition)
- [S3 Object Attributes (S3 オブジェクト属性)](#S3ObjectAttributes)
- [S3 Object Summary (S3 オブジェクトの概要)](#S3ObjectSummary)
- [S3 Version Summary (S3 バージョンの概要)](#S3VersionSummary)
- [Standard Revocation Check (標準の取り消し確認)](#standard-revocation-check)
- [TLS](#Tls)
- [Transition (移行)](#Transition)
- [トラストストア](#TrustStore)
- [Upload Part Result (パートのアップロードの結果)](#UploadPartResult)

### [](#AccessControlListAttributes)Access Control List Attributes (アクセス制御リスト属性)

アクセス制御リスト (ACL) 属性種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner Display Name (オーナー表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オーナー表示名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner Id (オーナー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オーナー ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BLCRule)BLC Rule (BLC ルール)

BLC ルールのコンテナ。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Date (有効期限 (日))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの有効期限。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration In Days (有効期限 (日数))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの有効期限 (日数)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Id</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Noncurrent Version Expiration In Days (最新以外のバージョンの有効期限 (日数))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの最新以外のバージョンの有効期限 (日数)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Noncurrent Version Transition (最新以外のバージョンの移行)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#NoncurrentVersionTransition">Noncurrent Version Transition (最新以外のバージョンの移行)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最新以外のバージョンの移行種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Prefix (プレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールのプレフィックス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの状況。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Transition (移行)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Transition">Transition (移行)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>移行種別</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Bucket)Bucket (バケット)

バケット種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Creation Date (作成日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットの作成日。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのオーナー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BucketLoggingConfiguration)Bucket Logging Configuration

バケットのロギング設定種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination Bucket Name (宛先バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>宛先バケット名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Log File Prefix (ログファイルのプレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログファイルのプレフィックス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BucketWebsiteConfiguration)Bucket Website Configuration

バケットの Web サイト設定種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Error Document (エラードキュメント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4xx エラーの場合に提供されるドキュメントへの完全パス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Index Document Suffix (インデックスドキュメントのサフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>index.html など、ディレクトリが指定された場合に提供されるドキュメント。このパスは、要求されたリソースに対して相対的です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redirect All Requests To (すべての要求のリダイレクト先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RedirectRule">Redirect Rule (リダイレクトルール)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての要求のリダイレクト先に関するリダイレクト情報のコンテナ。要求を別のホストや別のページにリダイレクトしたり、別のプロトコルでリダイレクトしたりできます。エラーが発生した場合、別のエラーコードを指定して返します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Routing Rules (ルーティングルール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RoutingRule">Routing Rule (ルーティングルール)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の条件が満たされた場合のリダイレクトを設定するために使用するルーティングルールのリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#CompleteMultipartUploadResult)Complete Multipart Upload Result

**Complete Multipart Upload**​ 操作に関する情報が含まれます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>完了したマルチパートアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ETag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいオブジェクトを識別するエンティティタグ。エンティティタグは、オブジェクトのデータが変更された場合にのみ変更される不透明な文字列です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time (有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限が切れる時間。有効期限がない場合は null。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time Rule Id (有効期限 (時間) ルール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限ルール。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトが保存されているキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Location (場所)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいマルチパートオブジェクトを識別する URL。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいオブジェクトのバージョン ID。バケットのバージョン設定が有効になっている場合にのみ存在します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#CopyPartResult)Copy Part Result (パートのコピーの結果)

パートのコピーの結果。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいパートの ETag 値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified Date (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいパートの最終更新日。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number (パート番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーされたパートのパート番号。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元オブジェクトのバージョン ID。この項目は、オブジェクトのコピー元のバケットに対してオブジェクトのバージョン設定が有効になっている場合にのみ存在します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#CORSRule)CORS Rule (CORS ルール)

クロスオリジン設定のルールのコンテナ。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Allowed Headers (許可されるヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの許可されるヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Allowed Methods (許可されるメソッド)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Enumeration (列挙の配列)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>GET</p>
</li>
<li>
<p>PUT</p>
</li>
<li>
<p>HEAD</p>
</li>
<li>
<p>POST</p>
</li>
<li>
<p>DELETE</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの許可されるメソッド。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Allowed Origins (許可されるオリジン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの許可されるオリジン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Exposed Headers (公開されるヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの公開されるヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Id</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Age Seconds (最長有効期間 (秒))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールの最長有効期間 (秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#crl-file)CRL File (CRL ファイル)

証明書失効リスト (CRL) ファイルの場所を指定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Path (パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CRL ファイルへのパス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#custom-ocsp-responder)Custom OCSP Responder (カスタム OCSP レスポンダー)

証明書の取り消し確認のカスタム OCSP レスポンダーを設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Url</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OCSP レスポンダーの URL。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Cert Alias (証明書の別名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OCSP 応答の署名証明書の別名。指定した場合、別名はトラストストアに存在する必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ExpirationPolicy)Expiration Policy (有効期限ポリシー)

有効期限ポリシー戦略を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Idle Time (最大アイドル時間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的設定インスタンスがアイドル状態を続けられる最大時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Time Unit (時間単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>DAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Max Idle Time (最大アイドル時間)]</strong>​ 項目の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Grant)Grant (許可)

許可種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Grantee (被許可者)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Grantee">Grantee (被許可者)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>被許可者。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>権限</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>FULL_CONTROL​</p>
</li>
<li>
<p>READ</p>
</li>
<li>
<p>WRITE</p>
</li>
<li>
<p>READ_ACP​</p>
</li>
<li>
<p>WRITE_ACP</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>許可の権限。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Grantee)Grantee (被許可者)

被許可者種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Display Name (表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>被許可者の表示名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Group Uri (グループ URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AllUsers</p>
</li>
<li>
<p>AuthenticatedUsers</p>
</li>
<li>
<p>LogDelivery</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>被許可者のグループ URI。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Identifier (識別子)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>被許可者の識別子。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Type Identifier (種別識別子)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ID</p>
</li>
<li>
<p>EMAIL_ADDRESS​</p>
</li>
<li>
<p>URI</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>被許可者の種別識別子。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#KeyStore)Key Store (キーストア)

TLS プロトコル用のキーストアを設定します。生成したキーストアには、非公開キーと公開証明書が格納されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Path (パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアへのパス。Mule では、現在のクラスパスとファイルシステムへの相対的なパスを解決します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Type (型)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアの種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Alias (別名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアに複数の非公開キーが含まれている場合に使用するキーの別名。デフォルトでは、Mule はファイル内の最初のキーを使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Password (キーパスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非公開キーを保護するために使用するパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアを保護するために使用するパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Algorithm (アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアで使用する暗号化アルゴリズム。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#KeyVersion)Key Version (キーバージョン)

省略可能なバージョン設定サポートが有効になっているバケット内の S3 オブジェクトの一意の識別子。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Value (値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーバージョンの値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>バージョン</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーバージョンのバージョン。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#MultipartUpload)Multipart Upload (マルチパートアップロード)

マルチパートアップロードは、オブジェクトの個々の部分をアップロードすることで作成される Amazon S3 へのアップロードであり、アップロード後にマルチパートアップロードを完了してすべての個々の部分を 1 つのオブジェクトに連結するように Amazon S3 に指示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initiated (開始済み)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アップロードが開始される日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initiator (イニシエーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードのイニシエーター。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アップロードが保存されているキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードのオーナー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロード内のデータの保存方法を示すストレージクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードの一意の ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#MultipartUploadListing)Multipart Upload Listing (マルチパートアップロードリスト)

**List Multipart Uploads**​ 操作に関するすべての情報が含まれます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元の要求で指定されている、リストされたマルチパートアップロードが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Common Prefixes (一般的なプレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このマルチパートアップロードリストに含まれる一般的なプレフィックスのリスト。一般的なプレフィックスは、区切り文字を指定する要求でのみ入力され、このリストに含まれない他のマルチパートアップロードを含む追加のキープレフィックスを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delimiter (区切り文字)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>一般的なプレフィックスを持つキーのマルチパートアップロードを縮小する方法を制御するために元の要求で指定された省略可能な区切り文字。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding Type (エンコード種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードリストが返された場合に最初にコール元により指定されたパラメーター。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Marker (キーマーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果のどこからマルチパートアップロードをリストするのかを指定するために元の要求で指定された省略可能なキーマーカー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Uploads (最大アップロード数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元の要求で指定された、リストするアップロードの省略可能な最大数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Multipart Uploads (マルチパートアップロード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#MultipartUpload">Multipart Upload (マルチパートアップロード)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードのリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Next Key Marker (次のキーマーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このリストが切り捨てられている場合、これは、次の結果ページを取得するために次の要求で使用される次のキーマーカーになります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Next Upload Id Marker (次のアップロード ID マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このリストが切り捨てられている場合、これは、次の結果ページを取得するために次の要求で使用される次のアップロード ID マーカーになります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Prefix (プレフィックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>返されるマルチパートアップロードを、このプレフィックスに一致するキーのマルチパートアップロードに制限するために元の要求で指定された省略可能なプレフィックス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Truncated (切り捨て)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストが切り捨てられているかどうかと、他の結果を取得するには追加の要求が必要かどうかを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id Marker (アップロード ID マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果のどこからマルチパートアップロードをリストするのかを指定するために元の要求で指定された省略可能なアップロード ID マーカー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#NoncurrentVersionTransition)Noncurrent Version Transition (最新以外のバージョンの移行)

最新以外のバージョンの移行種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Days (日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>日数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストレージクラスの種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ObjectMetadataParameterGroup)Object Metadata Parameter Group (オブジェクトメタデータパラメーターグループ)

オブジェクトメタデータパラメーターグループ種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Metadata (ユーザーメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーメタデータ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトが最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Length (コンテンツの長さ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたオブジェクトのサイズ (バイト単位) を示す Content-Length HTTP ヘッダー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Type (コンテンツタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたオブジェクトに保存されているコンテンツタイプを示す Content-Type HTTP ヘッダー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Language (コンテンツ言語)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>含まれるエンティティの対象オーディエンスの自然言語を示す Content-Language HTTP ヘッダー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Encoding (コンテンツエンコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトに適用されているコンテンツのエンコード、および Content-Type 項目で参照されるメディア種別を取得するために適用する必要があるデコードメカニズムを指定する、省略可能な Content-Encoding HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Cache Control (キャッシュコントロール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーが HTTP 要求または返信チェーンに沿ってキャッシュ動作を指定できる、省略可能な Cache-Control HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content MD5 (コンテンツ MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RFC 1864 に従う、関連付けられたオブジェクト (ヘッダーを含まないコンテンツ) の Base64 でエンコードされた 128 ビット MD5 ダイジェスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Disposition (コンテンツ配置)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>保存されるオブジェクトの推奨ファイル名などの表示情報を指定する、省略可能な Content-Disposition HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンティティタグ。オブジェクトのハッシュ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられた Amazon S3 オブジェクトのバージョン ID (使用可能な場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Algorithm (SSE アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 がオブジェクトを作成するときに使用するサーバー側の暗号化アルゴリズムを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Customer Algorithm (SSE 顧客アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトを暗号化するときに使用するアルゴリズムを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Customer Key Md5 (SSE 顧客キー MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RFC 1321 に従う、暗号化キーの base64 でエンコードされた 128 ビット MD5 ダイジェストを指定します。Amazon S3 はこのヘッダーをメッセージの整合性チェックに使用して、暗号化キーがエラーなしで送信されるようにします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time (有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限 (時間)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time Rule Id (有効期限 (時間) ルール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限設定のルール ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Restore Expiration Time (復元の有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクト新しい復元有効期限。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Ongoing Restore (進行中の復元)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>進行中の復元要求があるかどうかを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Http Expires Date (HTTP の有効期限 (日))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトがキャッシュできなくなる日付を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのストレージクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>STANDARD</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Aws Kms Key Id (SSE AWS KMS キー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 オブジェクトのサーバー側の暗号化に使用される AWS Key Management System キー ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Requester Charged (課金されるリクエスター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのリクエスター支払いが有効になっている場合、リクエスター支払いが無効な状態のバケットからの操作では 403 エラーが発生し、バケットオーナーはその要求に対して課金されます。リクエスター支払いを有効にすると、バケットへの匿名アクセス権が無効になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Replication Status (複製の状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトがクロスリージョン複製のコピー元またはコピー先であるバケットからのものである場合の複製の状況。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ObjectResult)Object Result (オブジェクトの結果)

オブジェクトの結果種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの結果を識別するエンティティタグ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time (有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの結果の有効期限が切れる時間。有効期限がない場合は null。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time Rule Id (有効期限 (時間) ルール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの結果の有効期限ルール。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified Date (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトの結果が最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの結果のバージョン ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Owner)Owner (オーナー)

Amazon S3 バケットのオーナー。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Display Name (表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オーナーの表示名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Id</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オーナーの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PartETag)Part ETag (パートの ETag)

アップロードされたパートのパート番号と ETag のコンテナ。パートが Amazon S3 にアップロードされたら、このデータは、マルチパートアップロードを完了するときに使用されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたパートのコンテンツから生成されたエンティティタグ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number (パート番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたパートのパート番号。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PartListing)Part Listing (パートリスト)

**List Parts**​ 操作に関するすべての情報が含まれます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元の要求で指定されている、リストされたパートが含まれるバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding Type (エンコード種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートリストが返された場合に最初にコール元により指定されたパラメーター。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initiator (イニシエーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたマルチパートアップロードのイニシエーター。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするパートが含まれるマルチパートアップロードを識別するために使用する、元の要求で指定されたキー値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Parts (最大パート数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするパート数を制限するために元の要求で指定された省略可能な最大パート数の値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Next Part Number Marker (次のパート番号マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このリストが切り捨てられている場合、これは、次の結果ページを取得するために次の要求で使用されるパート番号マーカーになります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたマルチパートアップロードを所有するユーザー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number Marker (パート番号マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>結果のどこからパートをリストするのかを指定するために元の要求で指定された省略可能なパート番号マーカー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Parts (パート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PartSummary">Part Summary (パートの概要)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートリストで記述されているパートのリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたマルチパートアップロード内のパートで使用されるストレージのクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Truncated (切り捨て)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストが切り捨てられているかどうかと、他の結果を取得するには追加の要求が必要かどうかを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Id (アップロード ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストするパートが含まれるマルチパートアップロードを識別するために使用する、元の要求で指定されたアップロード ID 値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PartSummary)Part Summary (パートの概要)

マルチパートアップロード内のパートに関する概要情報 (パート番号、サイズなど) のコンテナ。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ETag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートのコンテンツから生成されたエンティティタグ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトが最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number (パート番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチパートアップロードの他のパートに対するパートの相対的な位置を表すパート番号。パート番号は ​<code>1</code>​ ～ ​<code>10,000</code>​ (これらの値を含む) である必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Size (サイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートのサイズ (バイト単位)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#reconnect)Reconnect (再接続)

標準再接続戦略を設定し、再接続の頻度と、コネクタソースまたは操作で実行できる再接続の試行回数を指定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Frequency (頻度)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再接続を試行する頻度 (ミリ秒)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Blocking (ブロック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code>​ の場合、再接続戦略が個別の非ブロックスレッドで実行されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Count (数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule アプリケーションで実行できる再接続の試行回数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#reconnect-forever)Reconnect Forever (繰り返し再接続)

Mule アプリケーションが実行されている間はコネクタソースや操作によって指定された頻度で再接続が試行される Forever 再接続戦略を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Frequency (頻度)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再接続を試行する頻度 (ミリ秒)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Blocking (ブロック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code>​ の場合、再接続戦略が個別の非ブロックスレッドで実行されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Reconnection)Reconnection (再接続)

操作の再接続戦略を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fails Deployment (デプロイメントに失敗)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションのデプロイ時に、関連する再接続戦略をすべて実行した後、接続テストに合格しない場合の処理:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​</p>
<div class="paragraph">
<p>デプロイメントの失敗を許可します。</p>
</div>
</li>
<li>
<p><code>false</code>​</p>
<div class="paragraph">
<p>接続テストの結果を無視します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection Strategy (再接続戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#Reconnect">[Reconnect]</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する再接続戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RedeliveryPolicy)Redelivery Policy (再配信ポリシー)

エラーを生成する要求を実行するための再配信ポリシーを設定します。再配信ポリシーは、フロー内のあらゆる提供元に追加できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Redelivery Count (最大再配信数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再配信される要求の最大処理失敗回数。この回数を超えると、​REDELIVERY_EXHAUSTED​ エラーが返されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Use Secure Hash (セキュアハッシュを使用)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再配信されたメッセージの識別にセキュアハッシュアルゴリズムを使用するかどうか。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Message Digest Algorithm (メッセージダイジェストアルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Use Secure Hash (セキュアハッシュを使用)]</strong>​ 項目が ​<code>true</code>​ の場合に使用するセキュアハッシュアルゴリズム。メッセージのペイロードが Java オブジェクトの場合、Mule ではこの値が無視され、ペイロードの ​<code>hashCode()</code>​ が返した値が返されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Id Expression (ID 式)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージがいつ再配信されたのかを判断するために使用する 1 つ以上の式を定義します。このプロパティは、useSecureHash が false の場合にのみ設定できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Store (オブジェクトストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ObjectStore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各メッセージの再配信カウンターが保存されるオブジェクトストアを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RedirectRule)Redirect Rule (リダイレクトルール)

リダイレクト情報のコンテナ。要求を別のホストや別のページにリダイレクトしたり、別のプロトコルでリダイレクトしたりできます。エラーが発生した場合、別のエラーコードを指定して返します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host Name (ホスト名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト要求で使用するホスト名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Http Redirect Code (HTTP リダイレクトコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト応答で使用する HTTP コード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Protocol (プロトコル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト要求で使用するプロトコル。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Replace Key Prefix With (キープレフィックスの置換後の値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト要求で使用するオブジェクトプレフィックスキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Replace Key With (キーの置換後の値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト要求で使用する特定のキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-file-store-iterable)Repeatable File Store Iterable (反復可能なファイルストアイテラブル)

反復可能なファイルストアイテラブル型を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>In Memory Objects (メモリ内オブジェクト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メモリ内に保持されるインスタンスの最大数。これ以上の量が必要な場合、ディスク上のコンテンツがバッファされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Buffer Unit (バッファ単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>BYTE (バイト)</p>
</li>
<li>
<p>KB</p>
</li>
<li>
<p>MB</p>
</li>
<li>
<p>GB</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[In Memory Size (メモリ内サイズ)]</strong>​ 項目の単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-file-store-stream)Repeatable File Store Stream (反復可能なファイルストアストリーム)

反復可能なファイルストアストリーミング戦略を設定します。この戦略では、ストリームコンテンツの一部がメモリ内に格納されます。ストリームのコンテンツが、設定されたバッファサイズよりも大きい場合、Mule はバッファのコンテンツをディスクにバックアップしてからメモリをクリアします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>In Memory Size (メモリ内サイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリームのデータで使用できるメモリの最大量。メモリ量がこの値を超えると、コンテンツはディスクにバッファされます。パフォーマンスを最適化する方法は、次のとおりです。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>バッファサイズを大きくすると、Mule がバッファをディスクに書き込む回数を減らせます。これによってパフォーマンスが高まりますが、より多くのメモリが必要になるため、アプリケーションが処理できる同時要求数が制限されます。</p>
</li>
<li>
<p>バッファサイズを小さくすると、メモリの負荷は低減しますが、応答時間が長くなります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Buffer Unit (バッファ単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>BYTE (バイト)</p>
</li>
<li>
<p>KB</p>
</li>
<li>
<p>MB</p>
</li>
<li>
<p>GB</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[In Memory Size (メモリ内サイズ)]</strong>​ 項目の単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-in-memory-iterable)Repeatable In Memory Iterable (反復可能なメモリ内イテラブル)

反復可能なメモリ内イテラブル型を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initial Buffer Size (初期バッファサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリームをコンシュームし、ランダムアクセスを提供するために、最初にメモリ内に保持するインスタンスの量。ストリームのデータ量がこのバッファサイズを超える場合は、​<strong>[Buffer Size Increment (バッファサイズ増分)]</strong>​ 属性に従って、​<strong>[Max In Memory Size (最大メモリ内サイズ)]</strong>​ を上限としてバッファが拡張されます。デフォルト値は 100 インスタンスです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Buffer Size Increment (バッファサイズ増分)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バッファサイズが初期サイズを超えた場合に、どれだけ拡張するか。値を ​<code>0</code>​ 以下に設定すると、バッファが拡張されません。つまり、バッファがフルになると、​<code>STREAM_MAXIMUM_SIZE_EXCEEDED</code>​ エラーが発生します。デフォルト値は 100 インスタンスです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Buffer Size (最大バッファサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するメモリの最大量。これを超えると、​<code>STREAM_MAXIMUM_SIZE_EXCEEDED</code>​ エラーが発生します。​<code>0</code>​ 以下の値は無制限を意味します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-in-memory-stream)Repeatable In Memory Stream (反復可能なメモリ内ストリーム)

データが最大バッファサイズを超えた場合に要求が失敗するメモリ内ストリーミング戦略を設定します。ユースケースで最適なバッファサイズは、必ずパフォーマンステストを実施して決めてください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initial Buffer Size (初期バッファサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>データストリームに割り当てるメモリの初期容量。ストリーミングされたデータがこの値を超える場合は、​<strong>[Buffer Size Increment (バッファサイズ増分)]</strong>​ の単位で ​<strong>[Max In Memory Size (最大メモリ内サイズ)]</strong>​ 値を上限としてバッファが拡張されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Buffer Size Increment (バッファサイズ増分)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バッファサイズが初期サイズを超えた場合に、拡張する量。値を ​<code>0</code>​ またはそれ以下に設定すると、バッファは拡張されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Buffer Size (最大バッファサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するメモリの最大量。これを超えると、​STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。0 以下の値は無制限を意味します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Buffer Unit (バッファ単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>BYTE (バイト)</p>
</li>
<li>
<p>KB</p>
</li>
<li>
<p>MB</p>
</li>
<li>
<p>GB</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Initial Buffer Size (初期バッファサイズ)]</strong>​ 項目、​<strong>[Buffer Size Increment (バッファサイズ増分)]</strong>​ 項目、​<strong>[Buffer Unit (バッファ単位)]</strong>​ 項目の単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RoutingRule)Routing Rule (ルーティングルール)

条件および条件が満たされた場合に適用されるリダイレクトを特定する 1 つのルーティングルールのコンテナ。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Conditional (条件)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RoutingRuleCondition">Routing Rule Condition (ルーティングルール条件)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定したリダイレクトを適用するために満たす必要がある条件。たとえば、/docs フォルダー内のページへの要求の場合は、/documents フォルダーに要求をリダイレクトします。また、要求で HTTP エラー 4xx が発生した場合は、エラーを処理する別のホストに要求をリダイレクトします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redirect (リダイレクト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RedirectRule">Redirect Rule (リダイレクトルール)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト情報のコンテナ。要求を別のホストや別のページにリダイレクトしたり、別のプロトコルでリダイレクトしたりできます。エラーが発生した場合、別のエラーコードを指定して返します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RoutingRuleCondition)Routing Rule Condition (ルーティングルール条件)

指定したリダイレクトを適用するために満たす必要がある条件を記述するためのコンテナ。たとえば、/docs フォルダー内のページへの要求の場合は、/documents フォルダーに要求をリダイレクトします。また、要求で HTTP エラー 4xx が発生した場合は、エラーを処理する別のホストに要求をリダイレクトします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Http Error Code Returned Equals (返される HTTP エラーコードが等しい)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクトを適用する場合の HTTP エラーコード。エラー発生時にエラーコードがこの値に等しい場合、指定したリダイレクトが適用されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Prefix Equals (キープレフィックスが等しい)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクトを適用する場合のオブジェクトのキー名プレフィックス。たとえば、ExamplePage.html の要求をリダイレクトするには、キープレフィックスを ExamplePage.html にします。プレフィックス docs/ を持つすべてのページの要求をリダイレクトするには、キープレフィックスを、docs/ フォルダーのすべてのオブジェクトを識別する /docs にします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#S3ObjectAttributes)S3 Object Attributes (S3 オブジェクト属性)

S3 オブジェクト属性種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Cache Control (キャッシュコントロール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーが HTTP 要求または返信チェーンに沿ってキャッシュ動作を指定できる、省略可能な Cache-Control HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Disposition (コンテンツ配置)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>保存されるオブジェクトの推奨ファイル名などの表示情報を指定する、省略可能な Content-Disposition HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Encoding (コンテンツエンコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトに適用されているコンテンツのエンコード、および Content-Type 項目で参照されるメディア種別を取得するために適用する必要があるデコードメカニズムを指定する、省略可能な Content-Encoding HTTP ヘッダー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Language (コンテンツ言語)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>含まれるエンティティの対象オーディエンスの自然言語を示す Content-Language HTTP ヘッダー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Length (コンテンツの長さ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたオブジェクトのサイズ (バイト単位) を示す Content-Length HTTP ヘッダー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content MD5 (コンテンツ MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RFC 1864 に従う、関連付けられたオブジェクト (ヘッダーを含まないコンテンツ) の Base64 でエンコードされた 128 ビット MD5 ダイジェスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content Type (コンテンツタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられたオブジェクトに保存されているコンテンツタイプを示す Content-Type HTTP ヘッダー (省略可能)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンティティタグ。オブジェクトのハッシュ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time (有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限 (時間)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Expiration Time Rule Id (有効期限 (時間) ルール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトの有効期限設定のルール ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Http Expires Date (HTTP の有効期限 (日))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトがキャッシュできなくなる日付を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトが最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Ongoing Restore (進行中の復元)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>進行中の復元要求があるかどうかを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redirect Location (リダイレクト先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リダイレクト先。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Replication Status (複製の状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトがクロスリージョン複製のコピー元またはコピー先であるバケットからのものである場合の複製の状況。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Requester Charged (課金されるリクエスター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バケットのリクエスター支払いが有効になっている場合、リクエスター支払いが無効な状態のバケットからの操作では 403 エラーが発生し、バケットオーナーはその要求に対して課金されます。リクエスター支払いを有効にすると、バケットへの匿名アクセス権が無効になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Restore Expiration Time (復元の有効期限 (時間))</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクト新しい復元有効期限。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Algorithm (SSE アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 がオブジェクトを作成するときに使用するサーバー側の暗号化アルゴリズムを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Aws Kms Key Id (SSE AWS KMS キー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 オブジェクトのサーバー側の暗号化に使用される AWS Key Management System キー ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Customer Algorithm (SSE 顧客アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトを暗号化するときに使用するアルゴリズムを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sse Customer Key Md5 (SSE 顧客キー MD5)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RFC 1321 に従う、暗号化キーの base64 でエンコードされた 128 ビット MD5 ダイジェストを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのストレージクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>STANDARD</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Metadata (ユーザーメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーメタデータ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>関連付けられた Amazon S3 オブジェクトのバージョン ID (使用可能な場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#S3ObjectSummary)S3 Object Summary (S3 オブジェクトの概要)

S3 オブジェクトの概要種別。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ETag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 で計算された、オブジェクトのコンテンツの Hex でエンコードされた MD5 ハッシュ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトが保存されているバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトが保存されているキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトが最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのオーナー。オブジェクトの所有権情報を表示する権限がリクエスターにない場合、null になる可能性があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Size (サイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのサイズ (バイト単位)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトを保存するために Amazon S3 で使用されるストレージのクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#S3VersionSummary)S3 Version Summary (S3 バージョンの概要)

Amazon S3 バケットに保存されているバージョンの概要が含まれます。このオブジェクトにバージョンの完全なメタデータまたはそのコンテンツは含まれません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ETag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 で計算された、バージョンのコンテンツの Hex でエンコードされた MD5 ハッシュ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bucket Name (バケット名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バージョンが保存されているバケットの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delete Marker (削除マーカー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトが削除マーカーを表している場合、​<code>true</code>​ に設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バージョンが保存されているキー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Modified (最終更新日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon S3 に従う、オブジェクトが最後に変更された日付。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Latest (最新)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このバージョンが、関連付けられたオブジェクトの最終バージョンかどうかを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Owner (オーナー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Owner">Owner (オーナー)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのオーナー。オブジェクトの所有権情報を表示する権限がリクエスターにない場合、null になる可能性があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Size (サイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バージョンのサイズ (バイト単位)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトを保存するために Amazon S3 で使用されるストレージのクラス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version Id (バージョン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトのバージョンを一意に識別するバージョン ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#standard-revocation-check)Standard Revocation Check (標準の取り消し確認)

TLS 証明書の標準取り消し確認を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Only End Entities (最後のエンティティのみ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書チェーン内で確認する要素:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​</p>
<div class="paragraph">
<p>証明書チェーンの最後の要素のみを確認します。</p>
</div>
</li>
<li>
<p><code>false</code>​</p>
<div class="paragraph">
<p>証明書チェーンのすべての要素を確認します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Prefer Crls (CRL を優先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書の有効性を確認する方法:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​</p>
<div class="paragraph">
<p>証明書失効リスト (CRL) で証明書の有効性を確認します。</p>
</div>
</li>
<li>
<p><code>false</code>​</p>
<div class="paragraph">
<p>オンライン証明書状況プロトコル (OCSP) を使用して証明書の有効性を確認します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>No Fallback (代替なし)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書の有効性を確認するための第 2 の方法を使用するかどうか:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​</p>
<div class="paragraph">
<p><strong>[Prefer Crls (CRL を優先)]</strong>​ 項目で指定されていない方法 (第 2 の方法) を使用して証明書の有効性を確認します。</p>
</div>
</li>
<li>
<p><code>false</code>​</p>
<div class="paragraph">
<p>証明書の有効性を確認するための第 2 の方法を使用しません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Soft Fail (ソフトフェール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取り消しサーバーに到達できない場合や取り消しサーバーが混雑している場合の処理:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​</p>
<div class="paragraph">
<p>検証エラーを回避します。</p>
</div>
</li>
<li>
<p><code>false</code>​</p>
<div class="paragraph">
<p>検証の失敗を許可します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Tls)TLS

Mule アプリケーションのセキュアな通信を提供するように TLS を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Enabled Protocols (有効化されたプロトコル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このコンテキストで有効化されたプロトコルのカンマ区切りリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Enabled Cipher Suites (有効化された暗号化スイート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このコンテキストで有効化された暗号化スイートのカンマ区切りリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Trust Store (トラストストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#TrustStore">トラストストア</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS トラストストアを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Store (キーストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#KeyStore">Key Store (キーストア)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS キーストアを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Revocation Check (取り消し確認)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#standard-revocation-check">Standard Revocation Check (標準の取り消し確認)</a>​</p>
</li>
<li>
<p><a href="#custom-ocsp-responder">Custom OCSP Responder (カスタム OCSP レスポンダー)</a>​</p>
</li>
<li>
<p><a href="#crl-file">CRL File (CRL ファイル)</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取り消し確認メカニズムを設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Transition)Transition (移行)

移行種別

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Date (日付)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>移行日。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Days (日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>日数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Storage Class (ストレージクラス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>STANDARD</p>
</li>
<li>
<p>STANDARD_IA​</p>
</li>
<li>
<p>INTELLIGENT_TIERING​</p>
</li>
<li>
<p>ONEZONE_IA​</p>
</li>
<li>
<p>REDUCED_REDUNDANCY​</p>
</li>
<li>
<p>GLACIER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストレージクラスの種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#TrustStore)トラストストア

TLS 用のトラストストアを設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Path (パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トラストストアへのパス。Mule では、現在のクラスパスとファイルシステムへの相対的なパスを解決します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トラストストアを保護するために使用するパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Type (型)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トラストストアの型。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Algorithm (アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トラストストアで使用する暗号化アルゴリズム。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Insecure (安全ではない)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code>​ の場合、Mule では証明書の検証の実行を停止します。これを ​<code>true</code>​ に設定すると、接続が攻撃に対して脆弱になる可能性があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#UploadPartResult)Upload Part Result (パートのアップロードの結果)

**Upload Part**​ 操作のコール後に Amazon S3 から返される詳細が含まれます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Etag</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートのアップロードのコンテンツから生成されたエンティティタグ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Part Number (パート番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しくアップロードされたパートのパート番号。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)