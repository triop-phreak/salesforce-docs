---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 210fd2381e1f73002cb0e237b6eb001f85b3f48f50d69b736feb910ce142f0e3
title: NetSuite Connector 9.3 リファレンス - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/netsuite-connector/9.3/netsuite-reference.md
canonical_url: https://docs.mulesoft.com/jp/netsuite-connector/9.3/netsuite-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4c2082cb132cb1db0adf2f74f5d8c19b5e09b94ccaa1f0e78c77ea8b5785da18
description: MuleSoft Documentation Site
products:
  - NetSuite Connector
release: "9.3"
latest: false
---
# NetSuite Connector 9.3 リファレンス - Mule 4

サポートカテゴリ: [選択](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

NetSuite 用 Anypoint Connector は、NetSuite とオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。このコネクタは、SuiteTalk WSDL を使用して SOAP ベースのインテグレーションを提供することにより、NetSuite ビジネスオブジェクトを生成し、異なる認証レベルを使用し、エラー処理をサポートします。

リリースノート: ​[NetSuite Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/netsuite-connector-release-notes-mule-4)​

## [](#設定)設定

* * *

### [](#config)設定

#### [](#パラメーター)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<p><a href="#config_login-authentication">​ Login Authentication (ログイン認証)</a>​</p>
</li>
<li>
<p><a href="#config_request-based-authentication">​ Request Based Authentication (要求ベース認証)</a>​</p>
</li>
<li>
<p><a href="#config_sso-authentication">​ SSO Authentication (SSO 認証)</a>​</p>
</li>
<li>
<p><a href="#config_token-authentication">​ Token Authentication (トークン認証)</a>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定に指定する接続型。</p>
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
<p>動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。これは、インスタンスが有効期限の対象となった瞬間にプラットフォームでそのインスタンスが期限切れになるということではありません。必要に応じて、インスタンスがパージされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Show warnings as errors (警告をエラーとして表示)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定を有効にすると、NetSuite によって生成された警告メッセージは例外を引き起こすエラーとして扱われ、要求が拒否されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Disable Mandatory Custom Field Validation (必須カスタム項目検証を無効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定は、UI で必須に設定されているカスタム項目の処理に影響します。この設定を true に設定すると、SOAP Web サービスの要求時に項目は必須として扱われません。設定が false に設定されている場合、項目は必須になります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Disable System Notes For Custom Fields (カスタム項目のシステムメモを無効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>システムメモは、特定の項目値への変更を含む、レコードへの変更を追跡するシステム生成のレコードです。この設定を使用して、カスタム項目の変更に関するシステムメモの作成を無効にできます。インテグレーションによっては、この設定を使用するとパフォーマンスが向上する可能性があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Ignore read-only fields (参照のみ項目を無視)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定は、参照のみ項目の値を誤って送信したときのシステムの動作に影響します。この設定を true に設定すると、システムはこれらの誤りを無視します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Run server SuiteScript and trigger workflows (サーバーの SuiteScript を実行してワークフローをトリガー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>runServerSuiteScriptAndTriggerWorkflows 設定を使用して、要求ごとに SuiteScript を制御し、ワークフローをトリガーできます。この設定を要求に含めない場合、[Web Services Preferences (Web サービスプリファレンス)] ページで設定した会社の設定が使用されます。この設定を要求に含める場合、UI で設定した会社の設定が上書きされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Send runServerSuiteScript tag in Preferences header (runServerSuiteScript タグを Preferences ヘッダーで送信)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Send runServerSuiteScript tag in Preferences header (runServerSuiteScript タグを Preferences ヘッダーで送信)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Customizations Separator (カスタマイズセパレーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタム項目/レコードの適切なサポートに必要なキーを生成するために使用される区切り文字。   カスタム項目/レコードを定義するカスタマイズのスクリプト ID にデフォルトの区切り文字が含まれている場合は、新しくセットアップし、メタデータを再生成します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>__</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#接続種別)接続種別

##### [](#config_login-authentication)Login Authentication (ログイン認証)

###### [](#パラメーター-2)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで応答を待機する時間 (ミリ秒) を指定します。0 を指定すると、クライアントは無期限に待機します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout Unit (読み取りタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Timeout. (読み取りタイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>MILLISECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで接続の確立を試みる時間 (ミリ秒) を指定します。0 を指定すると、クライアントは接続の確立を無期限に試行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection Timeout (接続タイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web Service Endpoint (Web サービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite Web サービスのエンドポイント。ユーザーのアカウント ID に固有のホスト名。URL の残りの部分にはサイトの API バージョンが含まれます。たとえば、 ​ です。<br>
 <br>
<code><a href="http://user.netsuite.com/tstNetSuite_2019" class="bare">http://user.netsuite.com/tstNetSuite_2019</a></code>​
 <br>
 <br>
指定されたエンドポイントへのコールが完了しなかった場合、コネクタは自動で取得するリモート URL を使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule アプリケーションの通信を保護するためにクライアント側とサーバー側の両方から使用できる TLS の設定を定義します。HTTPS プロトコルを使用すると、HTTP 通信が TLS または SSL を使用して保護されます。プロトコルとして HTTPS が設定されている場合、ユーザーは <code>listener-config</code>​ の <code>tls:context</code>​ 子要素で少なくともキーストアを設定する必要があります。</p>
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
<p>HTTP プロキシのホスト名 (例: localhost)。この項目を指定すると、ポートも設定する必要があります。</p>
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
<p>HTTP プロキシのポート番号 (例: 3128)。ポート番号を指定した場合は、ホスト名も指定する必要があります。</p>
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
<p>NetSuite へのすべての要求で HTTP プロキシに提供されるユーザー名。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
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
<p>NetSuite へのすべての要求で HTTP プロキシに提供されるパスワード。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>E-mail (メール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite UI と SuiteTalk の両方のログインメール。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite UI と SuiteTalk の両方のログインパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite SuiteTalk WebService アカウント ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role ID (ロール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SuiteTalk にログインするために使用するロールの ID。これによってプロセッサーの権限が決まります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application ID (アプリケーション ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するインテグレーションレコードに関連した ID。インテグレーションレコードは、NetSuite 環境でセットアップされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pooling Profile (プーリングプロファイル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PoolingProfile">Pooling Profile (プーリングプロファイル)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続プールの特性</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

##### [](#config_request-based-authentication)Request Based Authentication (要求ベース認証)

###### [](#パラメーター-3)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで応答を待機する時間 (ミリ秒) を指定します。0 を指定すると、クライアントは無期限に待機します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout Unit (読み取りタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Timeout. (読み取りタイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで接続の確立を試みる時間 (ミリ秒) を指定します。0 を指定すると、クライアントは接続の確立を無期限に試行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection Timeout (接続タイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web Service Endpoint (Web サービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite Web サービスのエンドポイント。ユーザーのアカウント ID に固有のホスト名。URL の残りの部分にはサイトの API バージョンが含まれます。たとえば、 ​ です。<br>
 <br>
<code><a href="http://user.netsuite.com/tstNetSuite_2019" class="bare">http://user.netsuite.com/tstNetSuite_2019</a></code>​
 <br>
 <br>
指定されたエンドポイントへのコールが完了しなかった場合、コネクタは自動で取得するリモート URL を使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule アプリケーションの通信を保護するためにクライアント側とサーバー側の両方から使用できる TLS の設定を定義します。HTTPS プロトコルを使用すると、HTTP 通信が TLS または SSL を使用して保護されます。プロトコルとして HTTPS が設定されている場合、ユーザーは <code>listener-config</code>​ の <code>tls:context</code>​ 子要素で少なくともキーストアを設定する必要があります。</p>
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
<p>HTTP プロキシのホスト名 (例: localhost)。この項目を指定すると、ポートも設定する必要があります。</p>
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
<p>HTTP プロキシのポート番号 (例: 3128)。ポート番号を指定した場合は、ホスト名も指定する必要があります。</p>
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
<p>NetSuite へのすべての要求で HTTP プロキシに提供されるユーザー名。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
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
<p>NetSuite へのすべての要求で HTTP プロキシに提供されるパスワード。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>E-mail (メール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite UI と SuiteTalk の両方のログインメール。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite UI と SuiteTalk の両方のログインパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite SuiteTalk WebService アカウント ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role ID (ロール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SuiteTalk にログインするために使用するロールの ID。これによってプロセッサーの権限が決まります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application ID (アプリケーション ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するインテグレーションレコードに関連した ID。インテグレーションレコードは、NetSuite 環境でセットアップされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pooling Profile (プーリングプロファイル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PoolingProfile">Pooling Profile (プーリングプロファイル)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続プールの特性</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

##### [](#config_sso-authentication)SSO Authentication (SSO 認証)

###### [](#パラメーター-4)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで応答を待機する時間 (ミリ秒) を指定します。0 を指定すると、クライアントは無期限に待機します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout Unit (読み取りタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Timeout. (読み取りタイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで接続の確立を試みる時間 (ミリ秒) を指定します。0 を指定すると、クライアントは接続の確立を無期限に試行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection Timeout (接続タイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>MILLISECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web Service Endpoint (Web サービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web Service Endpoint (Web サービスエンドポイント)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite Web サービスのエンドポイント。ユーザーのアカウント ID に固有のホスト名。URL の残りの部分にはサイトの API バージョンが含まれます。たとえば、 ​ です。<br>
 <br>
<code><a href="http://user.netsuite.com/tstNetSuite_2019" class="bare">http://user.netsuite.com/tstNetSuite_2019</a></code>​
 <br>
 <br>
指定されたエンドポイントへのコールが完了しなかった場合、コネクタは自動で取得するリモート URL を使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS configuration (TLS 設定)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule アプリケーションの通信を保護するためにクライアント側とサーバー側の両方から使用できる TLS の設定を定義します。HTTPS プロトコルを使用すると、HTTP 通信が TLS または SSL を使用して保護されます。プロトコルとして HTTPS が設定されている場合、ユーザーは <code>listener-config</code>​ の <code>tls:context</code>​ 子要素で少なくともキーストアを設定する必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP プロキシのホスト名 (例: localhost)。この項目を指定すると、ポートも設定する必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP プロキシのポート番号 (例: ​<code>3128</code>​)。 ポート番号を指定した場合は、ホスト名も指定する必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Username (ユーザー名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite へのすべての要求で HTTP プロキシに提供するユーザー名。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Password (パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite へのすべての要求で HTTP プロキシに提供するパスワード。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Partner ID (パートナー ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SSO を有効にしたときに使用されたパートナー ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Partner Account (パートナーアカウント)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite SuiteTalk WebService アカウント ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Company ID (会社 ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SSO マッピングをセットアップしたときに使用した companyId。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>User ID (ユーザー ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SSO マッピングをセットアップしたときに使用した UserID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Key File (キーファイル)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>companyId と userId を認証トークンに暗号化するために使用される非公開キーファイル。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Application ID (アプリケーション ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するインテグレーションレコードに関連した ID。インテグレーションレコードは、NetSuite 環境でセットアップされます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reconnection (再接続)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Pooling Profile (プーリングプロファイル)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PoolingProfile">Pooling Profile (プーリングプロファイル)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続プールの特性</p>
</div></div></td>
</tr>
</tbody>
</table>

##### [](#config_token-authentication)Token Authentication (トークン認証)

###### [](#パラメーター-5)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで応答を待機する時間 (ミリ秒) を指定します。0 を指定すると、クライアントは無期限に待機します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout Unit (読み取りタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Timeout. (読み取りタイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで接続の確立を試みる時間 (ミリ秒) を指定します。0 を指定すると、クライアントは接続の確立を無期限に試行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection Timeout (接続タイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web Service Endpoint (Web サービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite Web サービスのエンドポイント。ユーザーのアカウント ID に固有のホスト名。URL の残りの部分にはサイトの API バージョンが含まれます。たとえば、 ​ です。<br>
 <br>
<code><a href="http://user.netsuite.com/tstNetSuite_2019" class="bare">http://user.netsuite.com/tstNetSuite_2019</a></code>​
 <br>
 <br>
指定されたエンドポイントへのコールが完了しなかった場合、コネクタは自動で取得するリモート URL を使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule アプリケーションの通信を保護するためにクライアント側とサーバー側の両方から使用できる TLS の設定を定義します。HTTPS プロトコルを使用すると、HTTP 通信が TLS または SSL を使用して保護されます。プロトコルとして HTTPS が設定されている場合、ユーザーは <code>listener-config</code>​ の <code>tls:context</code>​ 子要素で少なくともキーストアを設定する必要があります。</p>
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
<p>HTTP プロキシのホスト名 (例: localhost)。この項目を指定すると、ポートも設定する必要があります。</p>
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
<p>HTTP プロキシのポート番号 (例: 3128)。ポート番号を指定した場合は、ホスト名も指定する必要があります。</p>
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
<p>NetSuite へのすべての要求で HTTP プロキシに提供されるユーザー名。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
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
<p>NetSuite へのすべての要求で HTTP プロキシに提供されるパスワード。ユーザーが認証されていない HTTP プロキシを経由する場合があるので、この項目は省略できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するトークンベース認証対応のインテグレーションレコードのコンシューマーキー値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するトークンベース認証対応のインテグレーションレコードのコンシューマーシークレット値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token ID (トークン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite 環境内で生成されたユーザーとインテグレーションの一意の組み合わせを表すトークン ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Secret (トークンシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザー/インテグレーションの各組み合わせに対するトークンシークレット。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>NetSuite SuiteTalk WebService アカウント ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Signature Algorithm (署名アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>HMAC_SHA​_256</p>
</li>
<li>
<p>HMAC_SHA​_1</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SHA ハッシュ署名を計算するために使用するアルゴリズム。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HMAC_SHA​_1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pooling Profile (プーリングプロファイル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PoolingProfile">Pooling Profile (プーリングプロファイル)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続プールの特性</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#supported_operations)サポートされている操作

- [Add File](#addFile)​
- [Add List](#addList)​
- [Add Record](#addRecord)​
- [Add Record Objects](#addRecordObjects)​
- [Async Add List](#asyncAddList)​
- [Async Delete List](#asyncDeleteList)​
- [Async Delete List Records](#asyncDeleteListRecords)​
- [Async Get List](#asyncGetList)​
- [Async Get List Records](#asyncGetListRecords)​
- [Async Initialize List](#asyncInitializeList)​
- [Async Search](#asyncSearch)​
- [Async Update List](#asyncUpdateList)​
- [Async Upsert List](#asyncUpsertList)​
- [Attach Record](#attachRecord)​
- [Change Email](#changeEmail)​
- [Change Password](#changePassword)​
- [Check Async Status](#checkAsyncStatus)​
- [Delete](#delete)​
- [Delete List](#deleteList)​
- [Delete Record](#deleteRecord)​
- [Delete Records List](#deleteRecordsList)​
- [Detach Record](#detachRecord)​
- [Get](#get)​
- [Get Async Result](#getAsyncResult)​
- [Get Budget Exchange Rates](#getBudgetExchangeRates)​
- [Get Current Rate](#getCurrentRate)​
- [Get Custom Record](#getCustomRecord)​
- [Get Customization Ids](#getCustomizationIds)​
- [Get Data Center URLs](#getDataCenterUrls)​
- [Get Deleted Records](#getDeletedRecords)​
- [Get Item Availability](#getItemAvailability)​
- [Get List](#getList)​
- [Get Posting Transaction Summary](#getPostingTransactionSummary)​
- [Get Record](#getRecord)​
- [Get Records](#getRecords)​
- [Get Saved Search](#getSavedSearch)​
- [Get Select Value](#getSelectValue)​
- [Get Server Time](#getServerTime)​
- [Initialize](#initialize)​
- [Initialize List](#initializeList)​
- [Map SSO](#mapSso)​
- [Search](#search)​
- [Update Invitee Status](#updateInviteeStatus)​
- [Update Invitee Status List](#updateInviteeStatusList)​
- [Update List](#updateList)​
- [Update Record](#updateRecord)​
- [Update Records List](#updateRecordsList)​
- [Upsert List](#upsertList)​
- [Upsert Record](#upsertRecord)

## [](#supported_sources)サポートされている入力元

- [On Deleted Object](#deleted-object-trigger)​
- [On Modified Object](#modified-object-trigger)​
- [On New Object](#new-object-trigger)

* * *

### [](#rest-config)REST Config (REST 設定)

#### [](#パラメーター-6)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<p><a href="#rest-config_restlet-login">​ Restlet Login (RESTlet ログイン)</a>​</p>
</li>
<li>
<p><a href="#rest-config_restlet-token">​ Restlet Token (RESTlet トークン)</a>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定に指定する接続型。</p>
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
<p>動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。これは、インスタンスが有効期限の対象となった瞬間にプラットフォームでそのインスタンスが期限切れになるということではありません。必要に応じて、インスタンスがパージされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

#### [](#接続種別-2)接続種別

##### [](#rest-config_restlet-login)RESTlet Login (RESTlet ログイン)

RESTlet ログイン認証

###### [](#パラメーター-7)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで応答を待機する時間。0 を指定すると、クライアントは無期限に待機します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout Unit (読み取りタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Timeout. (読み取りタイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>MILLISECONDS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントが接続の確立を試行する時間。この時間を経過するとタイムアウトになります。0 を指定すると、クライアントは接続の確立を無期限に試行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection Timeout (接続タイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web Service Endpoint (Web サービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host (ホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>E-mail (メール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role ID (ロール ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application ID (アプリケーション ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pooling Profile (プーリングプロファイル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PoolingProfile">Pooling Profile (プーリングプロファイル)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続プールの特性</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

##### [](#rest-config_restlet-token)RESTlet Token (RESTlet トークン)

Restlet トークン認証

###### [](#パラメーター-8)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントがタイムアウトするまで応答を待機する時間。0 を指定すると、クライアントは無期限に待機します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout Unit (読み取りタイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Timeout. (読み取りタイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントが接続の確立を試行する時間。この時間を経過するとタイムアウトになります。0 を指定すると、クライアントは接続の確立を無期限に試行します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout Unit (接続タイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection Timeout (接続タイムアウト) の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MILLISECONDS (ミリ秒)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>&nbsp;​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Web Service Endpoint (Web サービスエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Tls">TLS</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host (ホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token ID (トークン ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Secret (トークンシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Signature Algorithm (署名アルゴリズム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>HMAC_SHA​_256</p>
</li>
<li>
<p>HMAC_SHA​_1</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HMAC_SHA​_1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reconnection (再接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Reconnection">Reconnection (再接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pooling Profile (プーリングプロファイル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PoolingProfile">Pooling Profile (プーリングプロファイル)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続プールの特性</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#restlet-トークンのサポートされている操作)RESTlet トークンのサポートされている操作。

RESTlet トークンは「[​ サポートされている操作](#supported_operations)​」および「[​ サポートされている入力元](#supported_sources)​」に記載されている標準の操作と入力元をサポートします。

次の操作もサポートします。

- [Call RESTlet (DELETE)](#callRestletDelete)​
- [Call RESTlet (GET)](#callRestletGet)​
- [Call RESTlet (POST)](#callRestletPost)​
- [Call RESTlet (PUT)](#callRestletPut)

## [](#操作)操作

### [](#addFile)Add File

`<netsuite:add-file>`​

新しいファイルレコードを作成します。このプロセッサーは addRecord に似ていますが、ローカルコンテンツの受け渡しを簡略化するためにカスタマイズされています。

#### [](#パラメーター-9)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Folder Id (フォルダー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このファイルを追加するファイルレコードの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>属性</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>追加のファイル属性。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content (コンテンツ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Any (いずれか)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>追加するファイルレコードのコンテンツ。 String (文字列) 型、Byte Array (バイト配列) 型、File (ファイル) 型、InputStream 型を使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>File Name (ファイル名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リモートファイルの名前。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#RecordRef">Record Ref (レコード参照)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合)次の設定の場合

- [設定](#config)

#### [](#スロー)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#addList)Add List

`<netsuite:add-list>`​

1 つ以上のレコードをシステムに追加するために使用します。各レコードを定義する属性は、項目に対応する POJO か、それを表すマップのいずれかになります。

#### [](#パラメーター-10)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>追加するレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Records (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードとその属性。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-2)次の設定の場合

- [設定](#config)

#### [](#スロー-2)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#addRecord)Add Record

`<netsuite:add-record>`​

新しいレコードを作成します。属性は、項目に対応する POJO か、それを表すマップのいずれかになります。

#### [](#パラメーター-11)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>追加するレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>属性</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコード属性。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-3)次の設定の場合

- [設定](#config)

#### [](#スロー-3)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#addRecordObjects)Add Record Objects

`<netsuite:add-record-objects>`​

新しいレコードを作成します。

#### [](#パラメーター-12)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Added Records (追加されるレコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Record">Record (レコード)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードのリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-4)次の設定の場合

- [設定](#config)

#### [](#スロー-4)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncAddList)Async Add List

`<netsuite:async-add-list>`​

`RecordOperations#addList`​ と同等の非同期要求。

属性は、項目に対応する POJO か、それを表すマップのいずれかになります。非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間のすべての使用可能なジョブは連続して処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-13)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Attributes (レコード属性)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>追加されるレコードの属性を含む Map&lt;String,Object&gt; のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-5)次の設定の場合

- [設定](#config)

#### [](#スロー-5)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncDeleteList)Async Delete List

`<netsuite:async-delete-list>`​

`RecordOperations#deleteList(NetSuiteSoapConfig, NetSuiteSoapConnection, List)`​ と同等の非同期要求。

非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間のすべての使用可能なジョブは連続して処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-14)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Base Ref Types (削除される基本参照種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRefType">Base Ref Type (基本参照種別)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除されるオブジェクトを参照する BaseRefType のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-6)次の設定の場合

- [設定](#config)

#### [](#スロー-6)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncDeleteListRecords)Async Delete List Records

`<netsuite:async-delete-list-records>`​

RecordOperations#deleteRecordsList(NetSuiteSoapConfig, NetSuiteSoapConnection, List) に相当する非同期要求。非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。各ポーリング期間で使用可能なすべてのジョブが連続処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-15)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Record Refs (削除されるレコード参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除されるオブジェクトを参照する RecordRef のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-7)次の設定の場合

- [設定](#config)

#### [](#スロー-7)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncGetList)Async Get List

`<netsuite:async-get-list>`​

`RecordOperations#getList(NetSuiteSoapConfig, NetSuiteSoapConnection, List)`​ と同等の非同期要求。

非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間で使用可能なすべてのジョブが連続処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-16)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Retrieved Base Ref Types (取得される基本参照種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRef">Base Ref (基本参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得されるオブジェクトを参照する BaseRefType のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-8)次の設定の場合

- [設定](#config)

#### [](#スロー-8)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncGetListRecords)Async Get List Records

`<netsuite:async-get-list-records>`​

`RecordOperations#getList(NetSuiteSoapConfig, NetSuiteSoapConnection, List)`​ と同等の非同期要求。

非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間で使用可能なすべてのジョブが連続処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-17)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Retrieved Record Refs (取得されるレコード参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得されるオブジェクトを参照する RecordRef のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-9)次の設定の場合

- [設定](#config)

#### [](#スロー-9)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncInitializeList)Async Initialize List

`<netsuite:async-initialize-list>`​

`RecordOperations#initializeList(NetSuiteSoapConfig, NetSuiteSoapConnection, List)`​ と同等の非同期要求。

非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間で使用可能なすべてのジョブが連続処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-18)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initialize Records (レコードの初期化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeRecord">Initialize Record (レコードの初期化)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>初期化されるオブジェクトを参照する InitializeRecord のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-10)次の設定の場合

- [設定](#config)

#### [](#スロー-10)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncSearch)Async Search

`<netsuite:async-search>`​

`RecordOperations#search(NetSuiteSoapConfig, String, SearchRecord, boolean, boolean, int)`​ と同等の非同期要求。 特定の条件に一致するすべてのレコードを非同期に検索します。

この操作の性質上、ページングはサポートされていません。つまり、返されるのは結果の最初のページだけです。条件を指定しない場合、特定のタイプのレコードがすべて取得されます。非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間のすべての使用可能なジョブは連続して処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

#### [](#パラメーター-19)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Search Record</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検索種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Criteria (条件)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SearchRecord - 項目のない抽象クラス</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検索を構成する属性を定義する SearchRecord のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Body Fields Only (本文項目のみ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトは <code>true</code>​ で、レコードの本文項目の情報のみが返されるます。この場合、大幅にパフォーマンスが向上します。関連付けられているリストまたはサブリストの項目は返されません。この項目が <code>false</code>​ に設定されている場合は、レコードに関連付けられたすべての項目が返されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Return Search Columns (検索列を返す)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトは <code>true</code>​ で、検索列のみが検索内で返されることを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ページごとの結果の最大量。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-11)次の設定の場合

- [設定](#config)

#### [](#スロー-11)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncUpdateList)Async Update List

`<netsuite:async-update-list>`​

`RecordOperations#updateList(NetSuiteSoapConfig, NetSuiteSoapConnection, String, List)`​ と同等の非同期要求。

非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間で使用可能なすべてのジョブが連続処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-20)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Attributes (レコード属性)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新されるレコードの属性を含む Map&lt;String,Object&gt; のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-12)次の設定の場合

- [設定](#config)

#### [](#スロー-12)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#asyncUpsertList)Async Upsert List

`<netsuite:async-upsert-list>`​

`RecordOperations#upsertList(NetSuiteSoapConfig, NetSuiteSoapConnection, String, List)`​ と同等の非同期要求。

非同期要求では、クライアントアプリケーションから SuiteTalk Platform に要求が送信されます。要求はそこで処理キューに入れられて、他の要求と一緒に非同期処理されます。

各ポーリング期間で使用可能なすべてのジョブが連続処理されます。使用可能なジョブに適用される待機期間はありません。ジョブが開始されたら、Web サービス応答でジョブ ID が返されます。これで、クライアントアプリケーションでジョブ ID を参照し、要求の状況と結果を確認できます。

注意: 非同期要求の JobID は 30 日間有効です。

#### [](#パラメーター-21)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Attributes (レコード属性)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>挿入または更新されるレコードの属性を含む Map&lt;String,Object&gt; のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-13)次の設定の場合

- [設定](#config)

#### [](#スロー-13)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#attachRecord)Attach Record

`<netsuite:attach-record>`​

ソースレコードまたは連絡先レコード (添付ファイル) を別の宛先レコードに添付します。すべてのレコードタイプがソース、宛先、連絡先としてサポートされているわけではありません。

#### [](#パラメーター-22)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source (取得元)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination (宛先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Contact (連絡先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role (ロール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-14)次の設定の場合

- [設定](#config)

#### [](#スロー-14)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#changeEmail)Change Email

`<netsuite:change-email>`​

アカウントのメールアドレスを変更するために使用します。

#### [](#パラメーター-23)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>New Email (新規メール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新規メールの値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Current Credentials (現在のログイン情報)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のユーザーパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Just This Account (このアカウントのみ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のアカウントのメールのみを更新します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#RecordRef">Record Ref (レコード参照)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-15)次の設定の場合

- [設定](#config)

#### [](#スロー-15)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#changePassword)Change Password

`<netsuite:change-password>`​

アカウントのパスワードを変更するために使用します。

#### [](#パラメーター-24)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>New Password (新しいパスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいパスワードの値。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Current Credentials (現在のログイン情報)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のユーザーパスワード。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#RecordRef">Record Ref (レコード参照)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-16)次の設定の場合

- [設定](#config)

#### [](#スロー-16)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#checkAsyncStatus)Check Async Status

`<netsuite:check-async-status>`​

この操作で特定の非同期ジョブの処理が終了したかどうかを確認します。

#### [](#パラメーター-25)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Job id (ジョブ ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>確認するジョブの ID。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#AsyncStatusResult">Async Status Result (非同期状況の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-17)次の設定の場合

- [設定](#config)

#### [](#スロー-17)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#delete)Delete

`<netsuite:delete>`​

レコードを削除します。すべてのレコードを削除できるわけではありません。

#### [](#パラメーター-26)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Ref (基本参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRefType">Base Ref Type (基本参照種別)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>BaseRefType のインスタンス。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-18)次の設定の場合

- [設定](#config)

#### [](#スロー-18)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#deleteList)Delete List

`<netsuite:delete-list>`​

システムから 1 つ以上のレコードを削除するために使用します。

#### [](#パラメーター-27)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Base Ref Types (削除される基本参照種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRefType">Base Ref Type (基本参照種別)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードとその属性。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-19)次の設定の場合

- [設定](#config)

#### [](#スロー-19)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#deleteRecord)Delete Record

`<netsuite:delete-record>`​

レコードを削除します。すべてのレコードを削除できるわけではありません。

#### [](#パラメーター-28)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Ref (レコード参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-20)次の設定の場合

- [設定](#config)

#### [](#スロー-20)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#deleteRecordsList)Delete Records List

`<netsuite:delete-records-list>`​

システムから 1 つ以上のレコードを削除するために使用します。

#### [](#パラメーター-29)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Record Refs (削除されるレコード参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除する RecordRef のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-21)次の設定の場合

- [設定](#config)

#### [](#スロー-21)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#detachRecord)Detach Record

`<netsuite:detach-record>`​

ソースレコード (添付ファイル) を宛先レコードから添付解除します。

#### [](#パラメーター-30)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Source (取得元)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination (宛先)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-22)次の設定の場合

- [設定](#config)

#### [](#スロー-22)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#get)Get

`<netsuite:get>`​

レコードを識別する一意の ID を指定してレコードを取得するために使用します。

#### [](#パラメーター-31)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Ref (基本参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRefType">Base Ref Type (基本参照種別)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>BaseRefType のインスタンス。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-23)次の設定の場合

- [設定](#config)

#### [](#スロー-23)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getAsyncResult)Get Async Result

`<netsuite:get-async-result>`​

この操作はジョブの処理が終了した場合にその結果を返します。

#### [](#パラメーター-32)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Job id (ジョブ ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ジョブの ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Index (ページインデックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非同期結果のページ数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">AsyncResult - 独自の属性を持たない抽象クラス。</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-24)次の設定の場合

- [設定](#config)

#### [](#スロー-24)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getBudgetExchangeRates)Get Budget Exchange Rates

`<netsuite:get-budget-exchange-rates>`​

\[Budget Exchange Rate (予算換算レート)\] テーブルに関連するすべてのデータを取得および絞り込むために使用します。このテーブルは、予算編成で使用するための親会社と子会社間の換算レートを管理します。

#### [](#パラメーター-33)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Period (期間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存の期間を参照します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>From Subsidiary (次の関連会社から)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受け取り側の子会社を参照します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>To Subsidiary (次の関連会社へ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元の子会社を参照します。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#BudgetExchangeRate">Budget Exchange Rate (予算換算レート)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-25)次の設定の場合

- [設定](#config)

#### [](#スロー-25)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getCurrentRate)Get Current Rate

`<netsuite:get-current-rate>`​

特定の日付に基づいて 2 つの通貨間の換算レートを取得するために使用します。

#### [](#パラメーター-34)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Rate Filter (レート検索条件)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#CurrencyRateFilter">Currency Rate Filter (通貨レート検索条件)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この検索条件を使用して、返された通貨換算レートを絞り込みます。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#CurrencyRate">Currency Rate (通貨レート)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-26)次の設定の場合

- [設定](#config)

#### [](#スロー-26)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getCustomRecord)Get Custom Record

`<netsuite:get-custom-record>`​

レコードを識別する一意の ID を指定してカスタムレコードを取得するために使用します。

#### [](#パラメーター-35)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するレコードの internalId。これと externalId のいずれかを選択できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するレコードの externalId。これと internalId のいずれかを選択できます。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-27)次の設定の場合

- [設定](#config)

#### [](#スロー-27)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getCustomizationIds)Get Customization Ids

`<netsuite:get-customization-ids>`​

特定のカスタマイズ種別で使用できるカスタマイズの ID を返します。

#### [](#パラメーター-36)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>CRM_CUSTOM_FIELD​</p>
</li>
<li>
<p>CUSTOM_LIST​</p>
</li>
<li>
<p>CUSTOM_RECORD_TYPE​</p>
</li>
<li>
<p>CUSTOM_SEGMENT​</p>
</li>
<li>
<p>CUSTOM_TRANSACTION_TYPE​</p>
</li>
<li>
<p>ENTITY_CUSTOM_FIELD​</p>
</li>
<li>
<p>ITEM_CUSTOM_FIELD​</p>
</li>
<li>
<p>ITEM_NUMBER_CUSTOM_FIELD​</p>
</li>
<li>
<p>ITEM_OPTION_CUSTOM_FIELD​</p>
</li>
<li>
<p>OTHER_CUSTOM_FIELD​</p>
</li>
<li>
<p>TRANSACTION_BODY_CUSTOM_FIELD​</p>
</li>
<li>
<p>TRANSACTION_COLUMN_CUSTOM_FIELD</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Include Inactives (無効を含む)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>無効なカスタマイズも返すかどうか。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#CustomizationRef">Customization Ref (カスタマイズ参照)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-28)次の設定の場合

- [設定](#config)

#### [](#スロー-28)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getDataCenterUrls)Get Data Center URLs

`<netsuite:get-data-center-urls>`​

アカウントに適した NetSuite データセンター URL を取得するために使用します。

#### [](#パラメーター-37)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account Id (アカウント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アカウント ID。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-29)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#DataCenterUrls">Data Center URLs (データセンター URL)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-29)次の設定の場合

- [設定](#config)

#### [](#スロー-29)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getDeletedRecords)Get Deleted Records

`<netsuite:get-deleted-records>`​

特定のレコードタイプと日付期間の削除済みレコードのリストを返します。

#### [](#パラメーター-38)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。値については「<a href="#TypeRecTypeEnums">レコードタイプと型列挙値</a>​」を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得の対象となる削除済みレコードのタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Index (ページインデックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するページ数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Date (削除日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#SearchDateField">Search Date Field (検索日項目)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>定義済みの検索日付値、または選択した期間と検索日付演算子を合わせたものを定義できる SearchDateField。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-30)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#GetDeletedResult">Get Deleted Result</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-30)次の設定の場合

- [設定](#config)

#### [](#スロー-30)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getItemAvailability)Get Item Availability

`<netsuite:get-item-availability>`​

特定の品目レコード参照の在庫状況を返します。マルチロケーション在庫機能が有効になっている場合、このプロセッサーはすべてのロケーションの結果を返します。品目の在庫がないロケーションは、結果にロケーションの ID と名前のみが表示されます。

#### [](#パラメーター-39)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RecordRef のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>If Modified Since (更新基準日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能。これ以降に更新されたかどうかの日付。設定されている場合、指定された日付に記録された使用可能な数量が変更された項目のみが返されます。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-31)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#ItemAvailability">Item Availability (在庫状況)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-31)次の設定の場合

- [設定](#config)

#### [](#スロー-31)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getList)Get List

`<netsuite:get-list>`​

この操作は、BaseRef オブジェクトのリストで参照されるすべてのオブジェクトのリストを取得するために使用します。

#### [](#パラメーター-40)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>References (参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRef">Base Ref (基本参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>BaseRef 子クラスのリスト。子クラスのリストについては、「BaseRef」を参照してください。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-32)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Record">Record (レコード)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-32)次の設定の場合

- [設定](#config)

#### [](#スロー-32)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getPostingTransactionSummary)Get Posting Transaction Summary

`<netsuite:get-posting-transaction-summary>`​

Account (勘定科目) で実際のデータの概要を取得するために使用します。この操作では、Account (勘定科目) で総勘定元帳に転記された実際のデータの概要を取得できます。使用可能な検索条件や項目を使用して、試算表、貸借対照表、損益計算書など、財務諸表の作成を実行したときに出力されるものと同様のレポートを生成できます。

#### [](#パラメーター-41)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>項目</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PostingTransactionSummaryField">Posting Transaction Summary Field (転記トランザクション概要の項目)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>データをグループ化する方法を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>絞り込み</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PostingTransactionSummaryFilter">Posting Transaction Summary Filter (転記トランザクション概要の検索条件)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>絞り込み条件を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Index (ページインデックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>返されるページを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-33)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#GetPostingTransactionSummaryResult">Get Posting Transaction Summary Result (転記トランザクション概要取得の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-33)次の設定の場合

- [設定](#config)

#### [](#スロー-33)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getRecord)Get Record

`<netsuite:get-record>`​

レコードを識別する一意の ID を指定してレコードを取得するために使用します。

#### [](#パラメーター-42)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するレコードの internalId。これと externalId のいずれかを選択できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するレコードの externalId。これと internalId のいずれかを選択できます。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-34)出力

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

### [](#次の設定の場合-34)次の設定の場合

- [設定](#config)

#### [](#スロー-34)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getRecords)Get Records

`<netsuite:get-records>`​

この操作は、指定したタイプのすべてのレコードのリストを取得するために使用します。getAll 操作をサポートするレコードは、GetAllRecordType にリストされます。

#### [](#パラメーター-43)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>BUDGET_CATEGORY​</p>
</li>
<li>
<p>CAMPAIGN_AUDIENCE​</p>
</li>
<li>
<p>CAMPAIGN_CATEGORY​</p>
</li>
<li>
<p>CAMPAIGN_CHANNEL​</p>
</li>
<li>
<p>CAMPAIGN_FAMILY​</p>
</li>
<li>
<p>CAMPAIGN_OFFER​</p>
</li>
<li>
<p>CAMPAIGN_SEARCH_ENGINE​</p>
</li>
<li>
<p>CAMPAIGN_SUBSCRIPTION​</p>
</li>
<li>
<p>CAMPAIGN_VERTICAL​</p>
</li>
<li>
<p>CURRENCY</p>
</li>
<li>
<p>LEAD_SOURCE​</p>
</li>
<li>
<p>STATE</p>
</li>
<li>
<p>SUPPORT_CASE_ISSUE​</p>
</li>
<li>
<p>SUPPORT_CASE_ORIGIN​</p>
</li>
<li>
<p>SUPPORT_CASE_PRIORITY​</p>
</li>
<li>
<p>SUPPORT_CASE_STATUS​</p>
</li>
<li>
<p>SUPPORT_CASE_TYPE​</p>
</li>
<li>
<p>TAX_ACCT</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象レコードタイプ。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-35)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#GetAllResult">Get All Result (すべての結果の取得)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-35)次の設定の場合

- [設定](#config)

#### [](#スロー-35)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getSavedSearch)Get Saved Search

`<netsuite:get-saved-search>`​

特定のレコードタイプの保存された検索のリストを取得します。

#### [](#パラメーター-44)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ACCOUNT</p>
</li>
<li>
<p>ACCOUNTING_PERIOD​</p>
</li>
<li>
<p>ACCOUNTING_TRANSACTION​</p>
</li>
<li>
<p>BILLING_ACCOUNT​</p>
</li>
<li>
<p>BILLING_SCHEDULE​</p>
</li>
<li>
<p>BIN</p>
</li>
<li>
<p>BOM</p>
</li>
<li>
<p>BOM_REVISION​</p>
</li>
<li>
<p>BUDGET</p>
</li>
<li>
<p>CALENDAR_EVENT​</p>
</li>
<li>
<p>CAMPAIGN</p>
</li>
<li>
<p>CHARGE</p>
</li>
<li>
<p>CLASSIFICATION</p>
</li>
<li>
<p>CONTACT</p>
</li>
<li>
<p>CONTACT_CATEGORY​</p>
</li>
<li>
<p>CONTACT_ROLE​</p>
</li>
<li>
<p>COST_CATEGORY​</p>
</li>
<li>
<p>CONSOLIDATED_EXCHANGE_RATE​</p>
</li>
<li>
<p>COUPON_CODE​</p>
</li>
<li>
<p>CURRENCY_RATE​</p>
</li>
<li>
<p>CUSTOMER</p>
</li>
<li>
<p>CUSTOMER_CATEGORY​</p>
</li>
<li>
<p>CUSTOMER_MESSAGE​</p>
</li>
<li>
<p>CUSTOMER_STATUS​</p>
</li>
<li>
<p>CUSTOMER_SUBSIDIARY_RELATIONSHIP​</p>
</li>
<li>
<p>CUSTOM_LIST​</p>
</li>
<li>
<p>CUSTOM_RECORD​</p>
</li>
<li>
<p>DEPARTMENT</p>
</li>
<li>
<p>EMPLOYEE</p>
</li>
<li>
<p>ENTITY_GROUP​</p>
</li>
<li>
<p>EXPENSE_CATEGORY​</p>
</li>
<li>
<p>FAIR_VALUE_PRICE​</p>
</li>
<li>
<p>FILE</p>
</li>
<li>
<p>FOLDER</p>
</li>
<li>
<p>GIFT_CERTIFICATE​</p>
</li>
<li>
<p>GLOBAL_ACCOUNT_MAPPING​</p>
</li>
<li>
<p>HCM_JOB​</p>
</li>
<li>
<p>INBOUND_SHIPMENT​</p>
</li>
<li>
<p>INVENTORY_NUMBER​</p>
</li>
<li>
<p>ITEM</p>
</li>
<li>
<p>ITEM_ACCOUNT_MAPPING​</p>
</li>
<li>
<p>ITEM_DEMAND_PLAN​</p>
</li>
<li>
<p>ITEM_REVISION​</p>
</li>
<li>
<p>ITEM_SUPPLY_PLAN​</p>
</li>
<li>
<p>ISSUE</p>
</li>
<li>
<p>JOB</p>
</li>
<li>
<p>JOB_STATUS​</p>
</li>
<li>
<p>JOB_TYPE​</p>
</li>
<li>
<p>LOCATION</p>
</li>
<li>
<p>MANUFACTURING_COST_TEMPLATE​</p>
</li>
<li>
<p>MANUFACTURING_OPERATION_TASK​</p>
</li>
<li>
<p>MANUFACTURING_ROUTING​</p>
</li>
<li>
<p>MERCHANDISE_HIERARCHY_NODE​</p>
</li>
<li>
<p>MESSAGE</p>
</li>
<li>
<p>NEXUS</p>
</li>
<li>
<p>NOTE</p>
</li>
<li>
<p>NOTE_TYPE​</p>
</li>
<li>
<p>OPPORTUNITY</p>
</li>
<li>
<p>OTHER_NAME_CATEGORY​</p>
</li>
<li>
<p>PARTNER</p>
</li>
<li>
<p>PARTNER_CATEGORY​</p>
</li>
<li>
<p>PAYCHECK</p>
</li>
<li>
<p>PAYMENT_METHOD​</p>
</li>
<li>
<p>PAYROLL_ITEM​</p>
</li>
<li>
<p>PHONE_CALL​</p>
</li>
<li>
<p>PRICE_LEVEL​</p>
</li>
<li>
<p>PRICING_GROUP​</p>
</li>
<li>
<p>PROJECT_TASK​</p>
</li>
<li>
<p>PROMOTION_CODE​</p>
</li>
<li>
<p>RESOURCE_ALLOCATION​</p>
</li>
<li>
<p>REV_REC_SCHEDULE​</p>
</li>
<li>
<p>REV_REC_TEMPLATE​</p>
</li>
<li>
<p>SALES_ROLE​</p>
</li>
<li>
<p>SALES_TAX_ITEM​</p>
</li>
<li>
<p>SOLUTION</p>
</li>
<li>
<p>SITE_CATEGORY​</p>
</li>
<li>
<p>SUBSIDIARY</p>
</li>
<li>
<p>SUPPORT_CASE​</p>
</li>
<li>
<p>TASK</p>
</li>
<li>
<p>TAX_GROUP​</p>
</li>
<li>
<p>TAX_TYPE​</p>
</li>
<li>
<p>TERM</p>
</li>
<li>
<p>TIME_BILL​</p>
</li>
<li>
<p>TIME_SHEET​</p>
</li>
<li>
<p>TOPIC</p>
</li>
<li>
<p>TRANSACTION</p>
</li>
<li>
<p>UNITS_TYPE​</p>
</li>
<li>
<p>USAGE</p>
</li>
<li>
<p>VENDOR</p>
</li>
<li>
<p>VENDOR_CATEGORY​</p>
</li>
<li>
<p>VENDOR_SUBSIDIARY_RELATIONSHIP​</p>
</li>
<li>
<p>WIN_LOSS_REASON</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象レコードタイプ。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-36)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#RecordRef">Record Ref (レコード参照)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-36)次の設定の場合

- [設定](#config)

#### [](#スロー-36)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getSelectValue)Get Select Value

`<netsuite:get-select-value>`​

参照されるレコードタイプがまだ Web サービス API で公開されていないか、ログインしているロールにレコードタイプのインスタンスへのアクセス権がない場合に、特定の recordRef 項目の有効値を取得するために使用します。

#### [](#パラメーター-45)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page (ページ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択値が複数ページにわたる場合は、この引数を使用して応答で返すページを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Field Descriptor (項目記述子)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#GetSelectValueFieldDescription">Get Select Value Field Description (選択値取得の項目の説明)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択値を含む項目のすべての特性を指定するために使用します。たとえば、項目と返してもらいたい値に応じて、レコードタイプ、サブリスト、項目の名前または内部 ID を指定します。絞り込み条件を指定して、応答で返す選択オプションを調整することもできます。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-37)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#GetSelectValueResult">Get Select Value Result (選択値取得の結果)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-37)次の設定の場合

- [設定](#config)

#### [](#スロー-37)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#getServerTime)Get Server Time

`<netsuite:get-server-time>`​

サーバーの時刻を返します。

#### [](#パラメーター-46)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-38)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-38)次の設定の場合

- [設定](#config)

#### [](#スロー-38)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#initialize)Initialize

`<netsuite:initialize>`​

NetSuite UI 内で空のテキストボックスに事前入力されるのと同じように、トランザクション品目の項目に関連レコードの値を入力します。

#### [](#パラメーター-47)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record To Initialize (初期化するレコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeRecord">Initialize Record (レコードの初期化)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>InitializeRecord のインスタンス。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-39)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Record">Record (レコード)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-39)次の設定の場合

- [設定](#config)

#### [](#スロー-39)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#initializeList)Initialize List

`<netsuite:initialize-list>`​

トランザクション品目の項目に関連レコードの値を事前入力して、UI ワークフローをエミュレートするために使用します。

#### [](#パラメーター-48)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initialize Records (レコードの初期化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeRecord">Initialize Record (レコードの初期化)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>初期化する InitializeRecord のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-40)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Record">Record (レコード)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-40)次の設定の場合

- [設定](#config)

#### [](#スロー-40)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#mapSso)Map SSO

`<netsuite:map-sso>`​

外部アプリケーションのログイン情報と NetSuite のログイン情報のマッピングを自動化するために使用します。

この操作は、NetSuite へのログインではなく、マッピングを提供します。

この操作には、シングルサインオントークンを使用してログインする機能はなく、インバウンドシングルサインオン機能によるパートナーのプロビジョニングや、公開/非公開キーの交換はサポートされません。

この操作を使用するということは、アカウントにインバウンドシングルサインオンがすでにセットアップされており、関連付けられたパートナー ID とトークンを生成するために必要な暗号化キーへのアクセス権があることを意味します。

#### [](#パラメーター-49)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ログイン情報</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#SsoCredentials">SSO Credentials (SSO ログイン情報)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マップする SsoCredentials。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-41)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#RecordRef">Record Ref (レコード参照)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-41)次の設定の場合

- [設定](#config)

#### [](#スロー-41)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#search)Search

`<netsuite:search>`​

Search 操作は、条件セットに基づいて特定のレコードタイプの検索を実行するために使用します。このプロセッサーは、ページングメカニズムで拡張されました。検索には、Basic (基本)、Advanced (高度)、または Join (結合) があります。すべての使用可能な検索については、「SearchRecord」を参照してください。

#### [](#パラメーター-50)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key (キー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検索種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Search Record</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SearchRecord - 項目のない抽象クラス</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検索を構成する属性を定義する SearchRecord のインスタンス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Body Fields Only (本文項目のみ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトは <code>true</code>​ で、レコードの本文項目の情報のみが返されるます。この場合、大幅にパフォーマンスが向上します。関連付けられているリストまたはサブリストの項目は返されません。この項目が <code>false</code>​ に設定されている場合は、レコードに関連付けられたすべての項目が返されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Return Search Columns (検索列を返す)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトは <code>true</code>​ で、検索列のみが検索内で返されることを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ページ分割された結果を返す場合のページサイズ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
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
<p>反復可能なストリームを使用するように設定します。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-42)出力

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

### [](#次の設定の場合-42)次の設定の場合

- [設定](#config)

#### [](#スロー-42)スロー

- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:TRIGGER
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:CONNECTIVITY
- NETSUITE:UNKNOWN
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​CANT\_CREATE\_RECORD

### [](#updateInviteeStatus)Update Invitee Status

`<netsuite:update-invitee-status>`​

特定のイベントの新しい招待状況を設定します。

#### [](#パラメーター-51)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Event Id (イベント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象イベント ID。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ACCEPTED</p>
</li>
<li>
<p>DECLINED</p>
</li>
<li>
<p>NO_RESPONSE​</p>
</li>
<li>
<p>TENTATIVE</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定する新しい状況値。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-43)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-43)次の設定の場合

- [設定](#config)

#### [](#スロー-43)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#updateInviteeStatusList)Update Invitee Status List

`<netsuite:update-invitee-status-list>`​

特定のイベントの複数の新しい招待状況を設定します。

#### [](#パラメーター-52)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Invitee Statuses (招待者の状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#UpdateInviteeStatusReference">Update Invitee Status Reference (招待者状況更新の参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UpdateInviteeStatusReference 項目のリスト。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-44)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-44)次の設定の場合

- [設定](#config)

#### [](#スロー-44)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#updateList)Update List

`<netsuite:update-list>`​

各レコードで更新される項目に新しい値を指定して、システムにある 1 つ以上の既存レコードを更新するために使用します。更新されるレコードは、指定した一意の識別子で識別されます。

#### [](#パラメーター-53)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新するレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Records (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードとその属性。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-45)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-45)次の設定の場合

- [設定](#config)

#### [](#スロー-45)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#updateRecord)Update Record

`<netsuite:update-record>`​

既存のレコードを更新します。属性は、項目に対応する POJO か、それを表すマップのいずれかになります。

#### [](#パラメーター-54)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新する対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>属性</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードの属性。内部 ID または外部 ID 属性を含む。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-46)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-46)次の設定の場合

- [設定](#config)

#### [](#スロー-46)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#updateRecordsList)Update Records List

`<netsuite:update-records-list>`​

レコードのリストを指定して、システムにある 1 つ以上の既存レコードを更新するために使用します。更新されるレコードは、指定した一意の識別子で識別されます。この操作では、任意の種別のレコードのバッチを 1 回のコールで追加できます。

この操作は、データマッピングまたは DataSense では使用できません。

#### [](#パラメーター-55)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Records (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Record">Record (レコード)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードとその属性。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-47)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-47)次の設定の場合

- [設定](#config)

#### [](#スロー-47)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#upsertList)Upsert List

`<netsuite:upsert-list>`​

NetSuite でレコードタイプの 1 つ以上のインスタンスを追加または更新します。

この操作は、addList 操作と updateList 操作の両方に類似していますが、upsert は NetSuite にレコードが存在するかどうかを最初に判断せずに実行できます。

レコードは外部 ID とレコードタイプで識別されます。外部 ID が一致する指定したタイプのレコードがシステムに存在する場合、そのレコードが更新されます。存在しない場合は新しいレコードが作成されます。この操作には外部 ID が必須なので、`upsertList`​ は外部 ID 項目をサポートするレコードのみでサポートされます。また、この操作は内部 ID 値を渡すことを禁止します。

#### [](#パラメーター-56)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新/挿入する対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Records (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of Object (オブジェクトの配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新/挿入するレコードタイプ。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-48)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​ の配列</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-48)次の設定の場合

- [設定](#config)

#### [](#スロー-48)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#upsertRecord)Upsert Record

`<netsuite:upsert-record>`​

NetSuite でレコードの新しいインスタンスを追加するか、インスタンスを更新します。

upsert 操作は、add 操作と update 操作の両方に類似していますが、upsert は NetSuite にレコードが存在するかどうかを最初に判断せずに実行できます。レコードは外部 ID とレコードタイプで識別されます。外部 ID が一致する指定したタイプのレコードがシステムに存在する場合、そのレコードが更新されます。存在しない場合は新しいレコードが作成されます。この操作には外部 ID が必須なので、upsert は外部 ID 項目をサポートするレコードのみでサポートされます。また、この操作は内部 ID 値を渡すことを禁止します。

#### [](#パラメーター-57)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新する対象レコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>属性</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコード属性。</p>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-49)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#WriteResponse">Write Response (書き込み応答)</a>​</p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-49)次の設定の場合

- [設定](#config)

#### [](#スロー-49)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#callRestletDelete)Call RESTlet (DELETE)

`<netsuite:call-restlet-delete>`​

#### [](#パラメーター-58)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Script (スクリプト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>デプロイ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>データ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

### [](#次の設定の場合-50)次の設定の場合

- [REST Config (REST 設定)](#rest-config)

#### [](#スロー-50)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#callRestletGet)Call RESTlet (GET)

`<netsuite:call-restlet-get>`​

#### [](#パラメーター-59)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Script (スクリプト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>デプロイ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>データ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-50)出力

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

### [](#次の設定の場合-51)次の設定の場合

- [REST Config (REST 設定)](#rest-config)

#### [](#スロー-51)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#callRestletPost)Call RESTlet (POST)

`<netsuite:call-restlet-post>`​

#### [](#パラメーター-60)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Script (スクリプト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>デプロイ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>データ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-51)出力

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

### [](#次の設定の場合-52)次の設定の場合

- [REST Config (REST 設定)](#rest-config)

#### [](#スロー-52)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

### [](#callRestletPut)Call RESTlet (PUT)

`<netsuite:call-restlet-put>`​

#### [](#パラメーター-61)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Script (スクリプト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>デプロイ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>データ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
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
<p>操作の出力に対して評価される式。この式の結果が対象変数に保存されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><code>#[payload]</code></strong></p></td>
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

#### [](#出力-52)出力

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

### [](#次の設定の場合-53)次の設定の場合

- [REST Config (REST 設定)](#rest-config)

#### [](#スロー-53)スロー

- NETSUITE:​CANT\_CREATE\_RECORD​
- NETSUITE:​CANT\_READ\_FILE​
- NETSUITE:CONNECTIVITY
- NETSUITE:​DISPOSE\_ERROR​
- NETSUITE:​ERROR\_FAULT​
- NETSUITE:​INVALID\_CONTENT\_TYPE​
- NETSUITE:​INVALID\_HASH\_ALGORITHM​
- NETSUITE:​MAPPING\_ERROR​
- NETSUITE:​MAX\_VALUES\_EXCEEDED​
- NETSUITE:​PARSING\_ERROR​
- NETSUITE:​RETRY\_EXHAUSTED​
- NETSUITE:​SOAP\_FAULT​
- NETSUITE:TRIGGER
- NETSUITE:UNKNOWN

## [](#入力元)入力元

### [](#deleted-object-trigger)On Deleted Object

`<netsuite:deleted-object-trigger>`​

#### [](#パラメーター-62)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コールごとに取得されるレコードの数。この項目は、同期操作の場合は 5 ～ 1000、非同期操作の場合は 5 ～ 2000 にする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Since (以降)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>日付を YYYY-MM-DD hh:mm:ss 形式 (例: 2019/10/23 16:30:40) で指定します。この項目が空の場合、この操作は選択されたオブジェクトを Mule アプリケーションが開始した時刻から取得します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Type (オブジェクト種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除時に取得されるレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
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
<p>同じメッセージの再配信を処理するためのポリシー。</p>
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

#### [](#出力-53)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Any の配列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Any (いずれか)</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-54)次の設定の場合

- [設定](#config)

### [](#modified-object-trigger)On Modified Object

`<netsuite:modified-object-trigger>`​

#### [](#パラメーター-63)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コールごとに取得されるレコードの数。この項目は、同期操作の場合は 5 ～ 1000、非同期操作の場合は 5 ～ 2000 にする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Since (以降)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>日付を YYYY-MM-DD hh:mm:ss 形式 (例: 2019-10-23 16:30:40) で指定します。この項目が空の場合、この操作は選択されたオブジェクトを Mule アプリケーションが開始した時刻から取得します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Type (オブジェクト種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>変更時に取得されるレコードタイプ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x</p>
</div></div></td>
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
<p>同じメッセージの再配信を処理するためのポリシー。</p>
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

#### [](#出力-54)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Any の配列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Any (いずれか)</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-55)次の設定の場合

- [設定](#config)

### [](#new-object-trigger)On New Object

`<netsuite:new-object-trigger>`​

#### [](#パラメーター-64)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 5%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コールごとに取得されるレコードの数。この項目は、同期操作の場合は 5 ～ 1000、非同期操作の場合は 5 ～ 2000 にする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Since (以降)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>日付を <code>YYYY-MM-DD hh:mm:ss</code>​ 形式 (例: 2019-10-23 16:30:40) で指定します。この項目が空の場合、この操作は選択されたオブジェクトを Mule アプリケーションが開始した時刻から取得します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Type (オブジェクト種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成時に取得されるレコードタイプ。</p>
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
<p>クラスターでの実行時、このソースをプライマリノード上でのみ実行する必要があるかどうか。</p>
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
<p>同じメッセージの再配信を処理するためのポリシー。</p>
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

#### [](#出力-55)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Any の配列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Any (いずれか)</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-56)次の設定の場合

- [設定](#config)

## [](#型)型

### [](#Tls)TLS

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Trust Store (信頼ストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#TrustStore">信頼ストア</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Store (キーストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#KeyStore">Key Store (キーストア)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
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
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#TrustStore)信頼ストア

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
<p>トラストストアの場所 (可能な場合、現在のクラスパスとファイルシステムを基準として解決されます)。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するストアの型。</p>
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
<p>トラストストアで使用するアルゴリズム。</p>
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
<p>true の場合、証明書の検証が実行されず、攻撃に対して接続が脆弱になります。各自の責任で使用してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#KeyStore)Key Store (キーストア)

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
<p>キーストアの場所 (可能な場合、現在のクラスパスとファイルシステムを基準として解決されます)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するストアの型。</p>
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
<p>キーストアに多数の非公開キーがある場合、この属性は、使用する鍵の別名を示します。定義しない場合、デフォルトでファイル内の最初の鍵が使用されます。</p>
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
<p>キーストアで使用するアルゴリズム。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#standard-revocation-check)Standard Revocation Check (標準の取り消し確認)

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
<p>証明書チェーンの最後の要素のみを確認します。</p>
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
<p>最初に OCSP ではなく CRL を試みます。</p>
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
<p>第 2 の確認方法 (以前に選択されていない方法) を使用しません。</p>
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
<p>取り消しサーバーに到達できない場合や取り消しサーバーが混雑している場合に検証エラーを回避します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#custom-ocsp-responder)Custom OCSP Responder (カスタム OCSP レスポンダー)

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
<p>(トラストストアに含まれている) OCSP 応答の署名証明書の別名 (存在する場合)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#crl-file)CRL File (CRL ファイル)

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

### [](#Reconnection)Reconnection (再接続)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fails Deployment (デプロイに失敗)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイが失敗します。</p>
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
<p>使用する再接続戦略。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#reconnect)Reconnect (再接続)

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
<p>再接続する頻度 (ミリ秒)。</p>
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
<p>再接続の試行回数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#reconnect-forever)Reconnect Forever (繰り返し再接続)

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
<p>再接続する頻度 (ミリ秒)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PoolingProfile)Pooling Profile (プーリングプロファイル)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Active (最大アクティブ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>一度にセッションから借りることができる Mule コンポーネントの数を制御します。負の値に設定した場合、同時にアクティブにできるコンポーネントの数に制限はありません。maxActive を超えた場合、プールは枯渇したと呼ばれます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Idle (最大アイドル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プール内で同時にアイドル状態のままにできる Mule コンポーネントの最大数。負の値に設定した場合、同時にアイドルにできる Mule コンポーネントの数に制限はありません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Wait (最大待機)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プールが枯渇し、exhaustedAction が WHEN_EXHAUSTED_WAIT​ に設定されている場合に、プールされたコンポーネントが使用可能になるまで待機する時間 (ミリ秒) を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Min Eviction Millis (最小除去時間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトが除去対象となるまでにオブジェクトをプール内でアイドル状態のままにできる最小時間を決定します。正の値以外の場合、アイドル時間のみによってオブジェクトがプールから削除されることはありません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Eviction Check Interval Millis (除去確認間隔)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトエビクターの実行間隔 (ミリ秒) を指定します。正の値以外の場合、オブジェクトエビクターは実行されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Exhausted Action (枯渇アクション)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>WHEN_EXHAUSTED_GROW​</p>
</li>
<li>
<p>WHEN_EXHAUSTED_WAIT​</p>
</li>
<li>
<p>WHEN_EXHAUSTED_FAIL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule コンポーネントプールが枯渇した場合のプールの動作を指定します。使用可能な値は次のいずれかです。WHEN_EXHAUSTED_FAIL​: NoSuchElementException をスローします。WHEN_EXHAUSTED_WAIT​: 新規またはアイドルオブジェクトが使用可能になるまで、Object.wait(long) を呼び出してブロックします。WHEN_EXHAUSTED_GROW​: 新しい Mule インスタンスを作成して返します。基本的に maxActive の意味がなくなります。正の maxWait 値を指定した場合、最大で数ミリ秒ブロックされた後 NoSuchElementException が発生します。maxThreadWait が負数の場合、無期限にブロックされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initialisation Policy (初期化ポリシー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>INITIALISE_NONE​</p>
</li>
<li>
<p>INITIALISE_ONE​</p>
</li>
<li>
<p>INITIALISE_ALL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プール内のコンポーネントの初期化方法を決定します。有効な値: ​INITIALISE_NONE​ (起動時にコンポーネントをプールに読み込まない)、INITIALISE_ONE​ (起動時に 1 つの初期コンポーネントをプールに読み込む)、または INITIALISE_ALL​ (起動時にすべてのコンポーネントをプールに読み込む)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Disabled</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プーリングを無効にする必要があるかどうか</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ExpirationPolicy)Expiration Policy (有効期限ポリシー)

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
<p>有効期限の対象とみなされるまで、動的設定インスタンスがアイドル状態を維持できる最大時間のスカラー時間値</p>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>maxIdleTime 属性の時間単位</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RedeliveryPolicy)Redelivery Policy (再配信ポリシー)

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
<p>正常に処理されずにプロセス失敗メッセージがトリガーされるまでにメッセージを再配信できる最大回数。</p>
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
<p>使用するセキュアハッシュアルゴリズム。設定しない場合、デフォルトの SHA-256 になります。</p>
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
<p>Object Store (オブジェクトストア)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各メッセージの再配信カウンターが保存されるオブジェクトストア。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RecordRef)Record Ref (レコード参照)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。値については「<a href="#TypeRecTypeEnums">レコードタイプと型列挙値</a>​」を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#WriteResponse)Write Response (書き込み応答)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Ref (基本参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRef">Base Ref (基本参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Status">Status (状況)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BaseRef)Base Ref (基本参照)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Status)Status (状況)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Is Success (成功)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status Detail (状況の詳細)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#StatusDetail">Status Detail (状況の詳細)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#StatusDetail)Status Detail (状況の詳細)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>After Submit Failed (送信失敗後)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>コード</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。値については「<a href="#CodeEnumList">コード列挙値</a>​」を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Message (メッセージ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ERROR</p>
</li>
<li>
<p>WARN</p>
</li>
<li>
<p>INFO</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#Record)Record (レコード)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Null Field List (Null 項目リスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#NullField">Null Field (Null 項目)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#NullField)Null Field (Null 項目)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#AsyncStatusResult)Async Status Result (非同期状況の結果)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Est Remaining Duration (予想残り時間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Job id (ジョブ ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Percent Completed (完了パーセント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>FAILED</p>
</li>
<li>
<p>FINISHED_WITH_ERRORS​</p>
</li>
<li>
<p>PENDING</p>
</li>
<li>
<p>PROCESSING</p>
</li>
<li>
<p>FINISHED</p>
</li>
<li>
<p>RETRY</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BaseRefType)Base Ref Type (基本参照種別)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Specific Fields (特定の項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>RECORD_REF​</p>
</li>
<li>
<p>INITIALIZE_AUX_REF​</p>
</li>
<li>
<p>CUSTOMIZATION_REF​</p>
</li>
<li>
<p>INITIALIZE_REF​</p>
</li>
<li>
<p>CUSTOM_RECORD_REF</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#InitializeRecord)Initialize Record (レコードの初期化)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Aux Reference (補助参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeAuxRef">Initialize Aux Ref (補助参照の初期化)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>参照</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeRef">Initialize Ref (参照の初期化)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reference List (参照リスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeRefList">Initialize Ref List (参照リストの初期化)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ASSEMBLY_BUILD​</p>
</li>
<li>
<p>ASSEMBLY_UNBUILD​</p>
</li>
<li>
<p>BIN_WORKSHEET​</p>
</li>
<li>
<p>CASH_REFUND​</p>
</li>
<li>
<p>CASH_SALE​</p>
</li>
<li>
<p>CREDIT_MEMO​</p>
</li>
<li>
<p>CUSTOMER_PAYMENT​</p>
</li>
<li>
<p>CUSTOMER_REFUND​</p>
</li>
<li>
<p>DEPOSIT_APPLICATION​</p>
</li>
<li>
<p>ESTIMATE</p>
</li>
<li>
<p>INVOICE</p>
</li>
<li>
<p>ITEM_FULFILLMENT​</p>
</li>
<li>
<p>ITEM_RECEIPT​</p>
</li>
<li>
<p>INVENTORY_TRANSFER​</p>
</li>
<li>
<p>PURCHASE_ORDER​</p>
</li>
<li>
<p>RETURN_AUTHORIZATION​</p>
</li>
<li>
<p>SALES_ORDER​</p>
</li>
<li>
<p>VENDOR_BILL​</p>
</li>
<li>
<p>VENDOR_CREDIT​</p>
</li>
<li>
<p>VENDOR_RETURN_AUTHORIZATION​</p>
</li>
<li>
<p>VENDOR_PAYMENT​</p>
</li>
<li>
<p>WORK_ORDER​</p>
</li>
<li>
<p>WORK_ORDER_ISSUE​</p>
</li>
<li>
<p>WORK_ORDER_COMPLETION​</p>
</li>
<li>
<p>WORK_ORDER_CLOSE​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#InitializeAuxRef)Initialize Aux Ref (補助参照の初期化)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>SHIPPING_GROUP​</p>
</li>
<li>
<p>AR_ACCOUNT​</p>
</li>
<li>
<p>AP_ACCOUNT​</p>
</li>
<li>
<p>ITEM_FULFILLMENT</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#InitializeRef)Initialize Ref (参照の初期化)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ASSEMBLY_ITEM​</p>
</li>
<li>
<p>ASSEMBLY_BUILD​</p>
</li>
<li>
<p>CASH_SALE​</p>
</li>
<li>
<p>CREDIT_MEMO​</p>
</li>
<li>
<p>CUSTOMER</p>
</li>
<li>
<p>CUSTOMER_DEPOSIT​</p>
</li>
<li>
<p>EMPLOYEE</p>
</li>
<li>
<p>ESTIMATE</p>
</li>
<li>
<p>INTER_COMPANY_TRANSFER_ORDER​</p>
</li>
<li>
<p>INVOICE</p>
</li>
<li>
<p>LOCATION</p>
</li>
<li>
<p>LOT_NUMBERED_ASSEMBLY_ITEM​</p>
</li>
<li>
<p>OPPORTUNITY</p>
</li>
<li>
<p>PURCHASE_ORDER​</p>
</li>
<li>
<p>PURCHASE_REQUISITION​</p>
</li>
<li>
<p>RETURN_AUTHORIZATION​</p>
</li>
<li>
<p>SALES_ORDER​</p>
</li>
<li>
<p>SERIALIZED_ASSEMBLY_ITEM​</p>
</li>
<li>
<p>TRANSFER_ORDER​</p>
</li>
<li>
<p>VENDOR</p>
</li>
<li>
<p>VENDOR_BILL​</p>
</li>
<li>
<p>VENDOR_RETURN_AUTHORIZATION​</p>
</li>
<li>
<p>WORK_ORDER</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#InitializeRefList)Initialize Ref List (参照リストの初期化)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initialize Ref (参照の初期化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#InitializeRef">Initialize Ref (参照の初期化)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BudgetExchangeRate)Budget Exchange Rate (予算換算レート)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Average Rate (平均レート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Current Rate (現在のレート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>From Subsidiary (次の関連会社から)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Historical Rate (履歴レート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Period (期間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>To Subsidiary (次の関連会社へ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#CurrencyRate)Currency Rate (通貨レート)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Currency (基本通貨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Effective Date (発効日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Exchange Rate (換算レート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>From Currency (元の通貨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#CurrencyRateFilter)Currency Rate Filter (通貨レート検索条件)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Currency (基本通貨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Effective Date (発効日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>From Currency (元の通貨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#CustomizationRef)Customization Ref (カスタマイズ参照)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External Id (外部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Script Id (スクリプト ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>型</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。値については「<a href="#TypeRecTypeEnums">レコードタイプと型列挙値</a>​」を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#DataCenterUrls)Data Center URLs (データセンター URL)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Rest Domain (REST ドメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>System Domain (システムドメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Webservices Domain (Web サービスドメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetDeletedResult)Get Deleted Result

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Record List (削除されたレコードリスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#DeletedRecordList">Deleted Record List (削除されたレコードリスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Index (ページインデックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Status">Status (状況)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Pages (合計ページ数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Records (合計レコード数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#DeletedRecordList)Deleted Record List (削除されたレコードリスト)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Record (削除されるレコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#DeletedRecord">Deleted Record</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#DeletedRecord)Deleted Record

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deleted Date (削除日)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRef">Base Ref (基本参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#SearchDateField)Search Date Field (検索日項目)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>演算子</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AFTER</p>
</li>
<li>
<p>BEFORE</p>
</li>
<li>
<p>EMPTY</p>
</li>
<li>
<p>NOT_AFTER​</p>
</li>
<li>
<p>NOT_BEFORE​</p>
</li>
<li>
<p>NOT_EMPTY​</p>
</li>
<li>
<p>NOT_ON​</p>
</li>
<li>
<p>NOT_ON_OR_AFTER​</p>
</li>
<li>
<p>NOT_ON_OR_BEFORE​</p>
</li>
<li>
<p>NOT_WITHIN​</p>
</li>
<li>
<p>ON</p>
</li>
<li>
<p>ON_OR_AFTER​</p>
</li>
<li>
<p>ON_OR_BEFORE​</p>
</li>
<li>
<p>WITHIN</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Predefined Search Value (定義済み検索値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>FISCAL_HALF_BEFORE_LAST​</p>
</li>
<li>
<p>FISCAL_HALF_BEFORE_LAST_TO_DATE​</p>
</li>
<li>
<p>FISCAL_QUARTER_BEFORE_LAST​</p>
</li>
<li>
<p>FISCAL_QUARTER_BEFORE_LAST_TO_DATE​</p>
</li>
<li>
<p>FISCAL_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>FISCAL_YEAR_BEFORE_LAST_TO_DATE​</p>
</li>
<li>
<p>FIVE_DAYS_AGO​</p>
</li>
<li>
<p>FIVE_DAYS_FROM_NOW​</p>
</li>
<li>
<p>FOUR_DAYS_AGO​</p>
</li>
<li>
<p>FOUR_DAYS_FROM_NOW​</p>
</li>
<li>
<p>FOUR_WEEKS_STARTING_THIS_WEEK​</p>
</li>
<li>
<p>LAST_BUSINESS_WEEK​</p>
</li>
<li>
<p>LAST_FISCAL_HALF​</p>
</li>
<li>
<p>LAST_FISCAL_HALF_ONE_FISCAL_YEAR_AGO​</p>
</li>
<li>
<p>LAST_FISCAL_HALF_TO_DATE​</p>
</li>
<li>
<p>LAST_FISCAL_QUARTER​</p>
</li>
<li>
<p>LAST_FISCAL_QUARTER_ONE_FISCAL_YEAR_AGO​</p>
</li>
<li>
<p>LAST_FISCAL_QUARTER_TO_DATE​</p>
</li>
<li>
<p>LAST_FISCAL_QUARTER_TWO_FISCAL_YEARS_AGO​</p>
</li>
<li>
<p>LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>LAST_FISCAL_YEAR_TO_DATE​</p>
</li>
<li>
<p>LAST_MONTH​</p>
</li>
<li>
<p>LAST_MONTH_ONE_FISCAL_QUARTER_AGO​</p>
</li>
<li>
<p>LAST_MONTH_ONE_FISCAL_YEAR_AGO​</p>
</li>
<li>
<p>LAST_MONTH_TO_DATE​</p>
</li>
<li>
<p>LAST_MONTH_TWO_FISCAL_QUARTERS_AGO​</p>
</li>
<li>
<p>LAST_MONTH_TWO_FISCAL_YEARS_AGO​</p>
</li>
<li>
<p>LAST_ROLLING_HALF​</p>
</li>
<li>
<p>LAST_ROLLING_QUARTER​</p>
</li>
<li>
<p>LAST_ROLLING_YEAR​</p>
</li>
<li>
<p>LAST_WEEK​</p>
</li>
<li>
<p>LAST_WEEK_TO_DATE​</p>
</li>
<li>
<p>MONTH_AFTER_NEXT​</p>
</li>
<li>
<p>MONTH_AFTER_NEXT_TO_DATE​</p>
</li>
<li>
<p>MONTH_BEFORE_LAST​</p>
</li>
<li>
<p>MONTH_BEFORE_LAST_TO_DATE​</p>
</li>
<li>
<p>NEXT_BUSINESS_WEEK​</p>
</li>
<li>
<p>NEXT_FISCAL_HALF​</p>
</li>
<li>
<p>NEXT_FISCAL_QUARTER​</p>
</li>
<li>
<p>NEXT_FISCAL_YEAR​</p>
</li>
<li>
<p>NEXT_FOUR_WEEKS​</p>
</li>
<li>
<p>NEXT_MONTH​</p>
</li>
<li>
<p>NEXT_ONE_HALF​</p>
</li>
<li>
<p>NEXT_ONE_MONTH​</p>
</li>
<li>
<p>NEXT_ONE_QUARTER​</p>
</li>
<li>
<p>NEXT_ONE_WEEK​</p>
</li>
<li>
<p>NEXT_ONE_YEAR​</p>
</li>
<li>
<p>NEXT_WEEK​</p>
</li>
<li>
<p>NINETY_DAYS_AGO​</p>
</li>
<li>
<p>NINETY_DAYS_FROM_NOW​</p>
</li>
<li>
<p>ONE_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>PREVIOUS_FISCAL_QUARTERS_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>PREVIOUS_FISCAL_QUARTERS_THIS_FISCAL_YEAR​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_LAST_FISCAL_HALF​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_LAST_FISCAL_QUARTER​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_SAME_FISCAL_HALF_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_SAME_FISCAL_QUARTER_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_THIS_FISCAL_HALF​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_THIS_FISCAL_QUARTER​</p>
</li>
<li>
<p>PREVIOUS_MONTHS_THIS_FISCAL_YEAR​</p>
</li>
<li>
<p>PREVIOUS_ONE_DAY​</p>
</li>
<li>
<p>PREVIOUS_ONE_HALF​</p>
</li>
<li>
<p>PREVIOUS_ONE_MONTH​</p>
</li>
<li>
<p>PREVIOUS_ONE_QUARTER​</p>
</li>
<li>
<p>PREVIOUS_ONE_WEEK​</p>
</li>
<li>
<p>PREVIOUS_ONE_YEAR​</p>
</li>
<li>
<p>PREVIOUS_ROLLING_HALF​</p>
</li>
<li>
<p>PREVIOUS_ROLLING_QUARTER​</p>
</li>
<li>
<p>PREVIOUS_ROLLING_YEAR​</p>
</li>
<li>
<p>SAME_DAY_FISCAL_QUARTER_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_DAY_FISCAL_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_DAY_LAST_FISCAL_QUARTER​</p>
</li>
<li>
<p>SAME_DAY_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>SAME_DAY_LAST_MONTH​</p>
</li>
<li>
<p>SAME_DAY_LAST_WEEK​</p>
</li>
<li>
<p>SAME_DAY_MONTH_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_DAY_WEEK_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_FISCAL_HALF_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>SAME_FISCAL_HALF_LAST_FISCAL_YEAR_TO_DATE​</p>
</li>
<li>
<p>SAME_FISCAL_QUARTER_FISCAL_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_FISCAL_QUARTER_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>SAME_FISCAL_QUARTER_LAST_FISCAL_YEAR_TO_DATE​</p>
</li>
<li>
<p>SAME_MONTH_FISCAL_QUARTER_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_MONTH_FISCAL_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_MONTH_LAST_FISCAL_QUARTER​</p>
</li>
<li>
<p>SAME_MONTH_LAST_FISCAL_QUARTER_TO_DATE​</p>
</li>
<li>
<p>SAME_MONTH_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>SAME_MONTH_LAST_FISCAL_YEAR_TO_DATE​</p>
</li>
<li>
<p>SAME_WEEK_FISCAL_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>SAME_WEEK_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>SIXTY_DAYS_AGO​</p>
</li>
<li>
<p>SIXTY_DAYS_FROM_NOW​</p>
</li>
<li>
<p>START_OF_FISCAL_HALF_BEFORE_LAST​</p>
</li>
<li>
<p>START_OF_FISCAL_QUARTER_BEFORE_LAST​</p>
</li>
<li>
<p>START_OF_FISCAL_YEAR_BEFORE_LAST​</p>
</li>
<li>
<p>START_OF_LAST_BUSINESS_WEEK​</p>
</li>
<li>
<p>START_OF_LAST_FISCAL_HALF​</p>
</li>
<li>
<p>START_OF_LAST_FISCAL_HALF_ONE_FISCAL_YEAR_AGO​</p>
</li>
<li>
<p>START_OF_LAST_FISCAL_QUARTER​</p>
</li>
<li>
<p>START_OF_LAST_FISCAL_QUARTER_ONE_FISCAL_YEAR_AGO​</p>
</li>
<li>
<p>START_OF_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>START_OF_LAST_MONTH​</p>
</li>
<li>
<p>START_OF_LAST_MONTH_ONE_FISCAL_QUARTER_AGO​</p>
</li>
<li>
<p>START_OF_LAST_MONTH_ONE_FISCAL_YEAR_AGO​</p>
</li>
<li>
<p>START_OF_LAST_ROLLING_HALF​</p>
</li>
<li>
<p>START_OF_LAST_ROLLING_QUARTER​</p>
</li>
<li>
<p>START_OF_LAST_ROLLING_YEAR​</p>
</li>
<li>
<p>START_OF_LAST_WEEK​</p>
</li>
<li>
<p>START_OF_MONTH_BEFORE_LAST​</p>
</li>
<li>
<p>START_OF_NEXT_BUSINESS_WEEK​</p>
</li>
<li>
<p>START_OF_NEXT_FISCAL_HALF​</p>
</li>
<li>
<p>START_OF_NEXT_FISCAL_QUARTER​</p>
</li>
<li>
<p>START_OF_NEXT_FISCAL_YEAR​</p>
</li>
<li>
<p>START_OF_NEXT_MONTH​</p>
</li>
<li>
<p>START_OF_NEXT_WEEK​</p>
</li>
<li>
<p>START_OF_PREVIOUS_ROLLING_HALF​</p>
</li>
<li>
<p>START_OF_PREVIOUS_ROLLING_QUARTER​</p>
</li>
<li>
<p>START_OF_PREVIOUS_ROLLING_YEAR​</p>
</li>
<li>
<p>START_OF_SAME_FISCAL_HALF_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>START_OF_SAME_FISCAL_QUARTER_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>START_OF_SAME_MONTH_LAST_FISCAL_QUARTER​</p>
</li>
<li>
<p>START_OF_SAME_MONTH_LAST_FISCAL_YEAR​</p>
</li>
<li>
<p>START_OF_THIS_BUSINESS_WEEK​</p>
</li>
<li>
<p>START_OF_THIS_FISCAL_HALF​</p>
</li>
<li>
<p>START_OF_THIS_FISCAL_QUARTER​</p>
</li>
<li>
<p>START_OF_THIS_FISCAL_YEAR​</p>
</li>
<li>
<p>START_OF_THIS_MONTH​</p>
</li>
<li>
<p>START_OF_THIS_WEEK​</p>
</li>
<li>
<p>START_OF_THIS_YEAR​</p>
</li>
<li>
<p>START_OF_WEEK_BEFORE_LAST​</p>
</li>
<li>
<p>TEN_DAYS_AGO​</p>
</li>
<li>
<p>TEN_DAYS_FROM_NOW​</p>
</li>
<li>
<p>THIRTY_DAYS_AGO​</p>
</li>
<li>
<p>THIRTY_DAYS_FROM_NOW​</p>
</li>
<li>
<p>THIS_BUSINESS_WEEK​</p>
</li>
<li>
<p>THIS_FISCAL_HALF​</p>
</li>
<li>
<p>THIS_FISCAL_HALF_TO_DATE​</p>
</li>
<li>
<p>THIS_FISCAL_QUARTER​</p>
</li>
<li>
<p>THIS_FISCAL_QUARTER_TO_DATE​</p>
</li>
<li>
<p>THIS_FISCAL_YEAR​</p>
</li>
<li>
<p>THIS_FISCAL_YEAR_TO_DATE​</p>
</li>
<li>
<p>THIS_MONTH​</p>
</li>
<li>
<p>THIS_MONTH_TO_DATE​</p>
</li>
<li>
<p>THIS_ROLLING_HALF​</p>
</li>
<li>
<p>THIS_ROLLING_QUARTER​</p>
</li>
<li>
<p>THIS_ROLLING_YEAR​</p>
</li>
<li>
<p>THIS_WEEK​</p>
</li>
<li>
<p>THIS_WEEK_TO_DATE​</p>
</li>
<li>
<p>THIS_YEAR​</p>
</li>
<li>
<p>THREE_DAYS_AGO​</p>
</li>
<li>
<p>THREE_DAYS_FROM_NOW​</p>
</li>
<li>
<p>THREE_FISCAL_QUARTERS_AGO​</p>
</li>
<li>
<p>THREE_FISCAL_QUARTERS_AGO_TO_DATE​</p>
</li>
<li>
<p>THREE_FISCAL_YEARS_AGO​</p>
</li>
<li>
<p>THREE_FISCAL_YEARS_AGO_TO_DATE​</p>
</li>
<li>
<p>THREE_MONTHS_AGO​</p>
</li>
<li>
<p>THREE_MONTHS_AGO_TO_DATE​</p>
</li>
<li>
<p>TODAY</p>
</li>
<li>
<p>TOMORROW</p>
</li>
<li>
<p>TWO_DAYS_AGO​</p>
</li>
<li>
<p>TWO_DAYS_FROM_NOW​</p>
</li>
<li>
<p>WEEK_AFTER_NEXT​</p>
</li>
<li>
<p>WEEK_AFTER_NEXT_TO_DATE​</p>
</li>
<li>
<p>WEEK_BEFORE_LAST​</p>
</li>
<li>
<p>WEEK_BEFORE_LAST_TO_DATE​</p>
</li>
<li>
<p>YESTERDAY</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Search Value (検索値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Search Value2 (検索値 2)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ItemAvailability)Item Availability (在庫状況)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Item (項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Last Qty Available Change (使用可能数量の最終変更日時)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DateTime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Location Id (場所 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>On Hand Value Mli (在庫値 Mli)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Preferred Stock Level (望ましい在庫レベル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Quantity Available (在庫数量)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Quantity Back Ordered (入荷待ち数量)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Quantity Committed (確約数量)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Quantity On Hand (在庫数量)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Quantity On Order (注文数量)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reorder Point (再注文点)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetPostingTransactionSummaryResult)Get Posting Transaction Summary Result (転記トランザクション概要取得の結果)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Operation Id (操作 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Index (ページインデックス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Page Size (ページサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Posting Transaction Summary List (転記トランザクション概要リスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PostingTransactionSummaryList">Posting Transaction Summary List (転記トランザクション概要リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Status">Status (状況)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Pages (合計ページ数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Records (合計レコード数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PostingTransactionSummaryList)Posting Transaction Summary List (転記トランザクション概要リスト)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Posting Transaction Summary (転記トランザクション概要)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#PostingTransactionSummary">Posting Transaction Summary (転記トランザクション概要)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PostingTransactionSummary)Posting Transaction Summary (転記トランザクション概要)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Amount (数量)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Book (ブック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Clazz</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Department (部署)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Entity (エンティティ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Item (項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>場所</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Parent Item (親項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Period (期間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Subsidiary (子会社)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PostingTransactionSummaryField)Posting Transaction Summary Field (転記トランザクション概要の項目)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Book (ブック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Clazz</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Department (部署)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Entity (エンティティ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Item (項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>場所</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Parent Item (親項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Period (期間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Subsidiary (子会社)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#PostingTransactionSummaryFilter)Posting Transaction Summary Filter (転記トランザクション概要の検索条件)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Book (ブック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Clazz</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Department (部署)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Entity (エンティティ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Item (項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>場所</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Parent Item (親項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Period (期間)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Subsidiary (子会社)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRefList">Record Ref List (レコード参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RecordRefList)Record Ref List (レコード参照リスト)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Ref (レコード参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetAllResult)Get All Result (すべての結果の取得)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record List (レコードリスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordList">Record List (レコードリスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Status">Status (状況)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Records (合計レコード数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#RecordList)Record List (レコードリスト)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record (レコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Record">Record (レコード)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetSelectValueResult)Get Select Value Result (選択値取得の結果)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Ref List (基本参照リスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRefList">Base Ref List (基本参照リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Status (状況)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#Status">Status (状況)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Pages (合計ページ数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Total Records (合計レコード数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#BaseRefList)Base Ref List (基本参照リスト)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Ref (基本参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#BaseRef">Base Ref (基本参照)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetSelectValueFieldDescription)Get Select Value Field Description (選択値取得の項目の説明)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom Form (カスタムフォーム)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom Record Type (カスタムレコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom Transaction Type (カスタムトランザクション種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>項目</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>検索条件</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#GetSelectValueFilter">Get Select Value Filter (選択値取得の検索条件)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Filter By Value List (検索条件値リスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#GetSelectFilterByFieldValueList">Get Select Filter By Field Value List (選択値取得の検索条件項目値リスト)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Record Type (レコードタイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。値については「<a href="#TypeRecTypeEnums">レコードタイプと型列挙値</a>​」を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sublist (サブリスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetSelectValueFilter)Get Select Value Filter (選択値取得の検索条件)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Filter Values (検索条件値)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>演算子</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>CONTAINS</p>
</li>
<li>
<p>IS</p>
</li>
<li>
<p>STARTS_WITH</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetSelectFilterByFieldValueList)Get Select Filter By Field Value List (選択値取得の検索条件項目値リスト)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Filter By (検索条件)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#GetSelectFilterByFieldValue">Get Select Filter By Field Value (選択値取得の検索条件項目値)</a>​ の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#GetSelectFilterByFieldValue)Get Select Filter By Field Value (選択値取得の検索条件項目値)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>項目</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Internal Id (内部 ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Sublist (サブリスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#SsoCredentials)SSO Credentials (SSO ログイン情報)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authentication Token (認証トークン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>メール</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Partner Id (パートナー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role (ロール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-in-memory-iterable)Repeatable In Memory Iterable (反復可能なメモリ内イテラブル)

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
<p>ストリームを使用し、ランダムアクセスを提供するために初期状態でメモリ内に保持が許容されるインスタンスの量。ストリームのデータ量がこのバッファサイズを超える場合は、bufferSizeIncrement 属性に従って、maxInMemorySize を上限としてバッファが拡張されます。デフォルト値は 100 インスタンスです。</p>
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
<p>バッファサイズが初期サイズを超えた場合に、どれだけ拡張するか。値を 0 以下に設定すると、バッファが拡張されません。つまり、バッファがフルになると、STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。デフォルト値は 100 インスタンスです。</p>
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
<p>使用するメモリの最大量。これを超えると、STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。0 以下の値は無制限を意味します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-file-store-iterable)Repeatable File Store Iterable (反復可能なファイルストアイテラブル)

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
<p>メモリ内に保持されるインスタンスの最大数。これ以上の量が必要な場合、コンテンツはディスク上にバッファされます。</p>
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
<p>maxInMemorySize で表される単位</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#UpdateInviteeStatusReference)Update Invitee Status Reference (招待者状況更新の参照)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Event Id (イベント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#RecordRef">Record Ref (レコード参照)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>応答コード</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ACCEPTED</p>
</li>
<li>
<p>DECLINED</p>
</li>
<li>
<p>NO_RESPONSE​</p>
</li>
<li>
<p>TENTATIVE</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#CodeEnumList)コード列挙値

Enumeration (列挙)。次のいずれかになります。

- ABORT\_SEARCH\_EXCEEDED\_MAX\_TIME​
- ABORT\_UPLOAD\_VIRUS\_DETECTED​
- ACCESS\_DENIED​
- ACCT\_DISABLED​
- ACCT\_MERGE\_DUP​
- ACCT\_NAME\_REQD​
- ACCT\_NEEDS\_CAMPAIGN\_PROVISION​
- ACCT\_NOT\_CREATED​
- ACCT\_NUM\_REQD​
- ACCT\_NUMS\_REQD\_OR\_DONT\_MATCH​
- ACCT\_PERIOD\_SETUP\_REQD​
- ACCT\_PRDS\_BEING\_ADDED​
- ACCT\_REQD​
- ACCT\_TEMP\_DISABLED​
- ACCT\_TEMP\_UNAVAILABLE​
- ACCTNG\_PRD\_REQD​
- ACH\_NOT\_AVAILBL​
- ACH\_SETUP\_REQD​
- ACTIVE\_AP\_ACCT\_REQD​
- ACTIVE\_ROLE\_REQD​
- ACTIVE\_TRANS\_EXIST​
- ADDITIONAL\_AUTHENTICATION\_REQUIRED​\_2\_FA
- ADDITIONAL\_AUTHENTICATION\_REQUIRED\_SQ​
- ADDRESS\_LINE​\_1\_REQD
- ADMIN\_ACCESS\_REQ​
- ADMIN\_ACCESS\_REQD​
- ADMIN\_ONLY\_ACCESS​
- ADMIN\_USER\_REQD​
- ADMISSIBILITY\_PACKG\_TYP\_REQD​
- ALL\_DATA\_DELETE\_REQD​
- ALL\_MTRX\_SUBITMES\_OPTNS\_REQD​
- ALREADY\_IN\_INVT​
- AMORTZN\_INVALID\_DATE\_RANGE​
- AMORTZN\_TMPLT\_DATA\_MISSING​
- AMT\_DISALLWD​
- AMT\_EXCEEDS\_APPROVAL\_LIMIT​
- ANSWER\_REQD​
- APPROVAL\_PERMS\_REQD​
- AREA\_CODE\_REQD​
- ASSIGNEE\_REQD​
- AT\_LEAST\_ONE\_FILE\_REQD​
- AT\_LEAST\_ONE\_PACKAGE\_REQD​
- AT\_LEAST\_ONE\_RETURN\_FLD\_REQD​
- AT\_LEAST\_ONE\_SUB\_REQD​
- ATTACH\_SIZE\_EXCEEDED​
- ATTACHMNT\_CONTAINS\_VIRUS​
- AUDIT\_W​\_2\_1099
- AUTO\_NUM\_UPDATE\_DISALLWD​
- AVS\_ERROR​
- BALANCE\_EXCEEDS\_CREDIT\_LIMIT​
- BANK\_ACCT\_REQD​
- BASE\_CRNCY\_REQD​
- BILL\_PAY\_STATUS\_UNAVAILABLE​
- BILL\_PMTS\_MADE\_FROM\_ACCT\_ONLY​
- BILLABLES\_DISALLWD​
- BILLING\_ISSUES​
- BILLING\_SCHDUL\_INVALID\_RECURR​
- BILLPAY\_APPROVAL\_UNAVAILBL​
- BILLPAY\_REGSTRTN\_REQD​
- BILLPAY\_SRVC\_UNAVAILBL​
- BIN\_DSNT\_CONTAIN\_ENOUGH\_ITEM​
- BIN\_ITEM\_UNAVAILBL​
- BIN\_SETUP\_REQD​
- BIN\_UNDEFND​
- BUNDLE\_IS\_DEPRECATED​
- CALENDAR\_PREFS\_REQD​
- CAMPAGIN\_ALREADY\_EXECUTED​
- CAMPAIGN\_IN\_USE​
- CAMPAIGN\_SET\_UP\_REQD​
- CANNOT\_RESET\_PASSWORD​
- CANT\_APPLY\_PMT​
- CANT\_AUTO\_CREATE\_ADJSTMNT​
- CANT\_CALC\_FEDEX\_RATES​
- CANT\_CANCEL\_APPRVD\_RETRN\_AUTH​
- CANT\_CANCEL\_BILL\_PMT​
- CANT\_CHANGE\_COMMSSN​
- CANT\_CHANGE\_CONTACT\_RESTRICTN​
- CANT\_CHANGE\_CRMRECORDTYPELINKS​
- CANT\_CHANGE\_EVENT\_PRIMARY\_TYP​
- CANT\_CHANGE\_IP\_ADDRESS​
- CANT\_CHANGE\_LEAD\_SOURCE\_CAT​
- CANT\_CHANGE\_PSWD​
- CANT\_CHANGE\_REV\_REC\_TMPLT​
- CANT\_CHANGE\_SUB​
- CANT\_CHANGE\_TASK\_LINK​
- CANT\_CHANGE\_UNITS\_TYP​
- CANT\_CHANGE\_VSOE\_ALLOCTN​
- CANT\_CHG\_POSTED\_BILL\_VRNC​
- CANT\_COMPLETE\_FULFILL​
- CANT\_CONNECT\_TO\_STORE​
- CANT\_CONVERT\_CLASS\_DEPT​
- CANT\_CONVERT\_CLASS\_LOC​
- CANT\_CONVERT\_INVT\_ITEM​
- CANT\_CREAT\_SHIP\_LABEL​
- CANT\_CREATE\_FILES​
- CANT\_CREATE\_NON\_UNIQUE\_RCRD​
- CANT\_CREATE\_PO​
- CANT\_CREATE\_SHIP\_LABEL​
- CANT\_CREATE\_WORK\_ORD​
- CANT\_DEL\_DEFAULT\_CALENDAR​
- CANT\_DEL\_DEFAULT\_SHIP\_METHOD​
- CANT\_DEL\_REALIZED\_GAINLOSS​
- CANT\_DEL\_TRANS\_RVRSL​
- CANT\_DELETE\_ACCT​
- CANT\_DELETE\_ACCT\_PRD​
- CANT\_DELETE\_ALLOCTN​
- CANT\_DELETE\_BIN​
- CANT\_DELETE\_CATEGORY​
- CANT\_DELETE\_CC\_PROCESSOR​
- CANT\_DELETE\_CELL​
- CANT\_DELETE\_CHILD\_RCRD\_FOUND​
- CANT\_DELETE\_CHILD\_RCRDS\_EXIST​
- CANT\_DELETE\_CLASS​
- CANT\_DELETE\_COLOR\_THEME​
- CANT\_DELETE\_COMMSSN\_SCHDUL​
- CANT\_DELETE\_COMPANY​
- CANT\_DELETE\_COMPANY\_TYP​
- CANT\_DELETE\_CONTACT\_HAS\_CHILD​
- CANT\_DELETE\_CSTM\_FIELD​
- CANT\_DELETE\_CSTM\_FORM​
- CANT\_DELETE\_CSTM\_ITEM\_FIELD​
- CANT\_DELETE\_CSTM\_LAYOUT​
- CANT\_DELETE\_CSTM\_LIST​
- CANT\_DELETE\_CSTM\_RCRD​
- CANT\_DELETE\_CSTM\_RCRD\_ENTRY​
- CANT\_DELETE\_CUST​
- CANT\_DELETE\_CUSTOMER​
- CANT\_DELETE\_DEFAULT\_FLDR​
- CANT\_DELETE\_DEFAULT\_PRIORITY​
- CANT\_DELETE\_DEFAULT\_SALES\_REP​
- CANT\_DELETE\_DEFAULT\_STATUS​
- CANT\_DELETE\_DEFAULT\_VALUE​
- CANT\_DELETE\_DEFAULT\_WEBSITE​
- CANT\_DELETE\_EMPL​
- CANT\_DELETE\_ENTITY​
- CANT\_DELETE\_FIN\_STATMNT\_LAYOUT​
- CANT\_DELETE\_FLDR​
- CANT\_DELETE\_HAS\_CHILD\_ITEM​
- CANT\_DELETE\_INFO\_ITEM​
- CANT\_DELETE\_ITEM​
- CANT\_DELETE\_ITEM\_LAYOUT​
- CANT\_DELETE\_ITEM\_TMPLT​
- CANT\_DELETE\_JOB\_RESOURCE\_ROLE​
- CANT\_DELETE\_LEGACY\_CATEGORY​
- CANT\_DELETE\_LINE​
- CANT\_DELETE\_MEDIA\_ITEM​
- CANT\_DELETE\_MEMRZD\_TRANS​
- CANT\_DELETE\_OR\_CHANGE\_ACCT​
- CANT\_DELETE\_PLAN\_ASSGNMNT​
- CANT\_DELETE\_PRESNTN\_CAT​
- CANT\_DELETE\_RCRD​
- CANT\_DELETE\_RCRDS​
- CANT\_DELETE\_SITE\_TAG​
- CANT\_DELETE\_SITE\_THEME​
- CANT\_DELETE\_SOLUTN​
- CANT\_DELETE\_STATUS\_TYPE​
- CANT\_DELETE\_SUBTAB​
- CANT\_DELETE\_SYSTEM\_NOTE​
- CANT\_DELETE\_TMPLT\_RCRD​
- CANT\_DELETE\_TRAN\_LINE​
- CANT\_DELETE\_TRAN\_LINES​
- CANT\_DELETE\_TRANS​
- CANT\_DELETE\_UPDATE\_ACCT​
- CANT\_DELETE\_VENDOR​
- CANT\_DIVIDE\_BY\_ZERO​
- CANT\_DOWNLOAD\_EXPIRED\_FILE​
- CANT\_EDIT\_CUST\_LIST​
- CANT\_EDIT\_CUST\_PMT​
- CANT\_EDIT\_DPLYMNT\_IN\_PROGRESS​
- CANT\_EDIT\_FOLDER​
- CANT\_EDIT\_OLD\_CASE​
- CANT\_EDIT\_STANDARD\_OBJ​
- CANT\_EDIT\_TAGATA​
- CANT\_EDIT\_TRAN​
- CANT\_ESTABLISH\_LINK​
- CANT\_FIND\_BUG​
- CANT\_FIND\_MAIL\_MERGE\_ID​
- CANT\_FIND\_RCRD​
- CANT\_FIND\_SAVED\_IMPORT​
- CANT\_FIND\_SOURCE\_AMORTZN\_ACCT​
- CANT\_FIND\_UPS\_REG\_FOR\_LOC​
- CANT\_FULFILL\_ITEM​
- CANT\_INACTIVATE\_COMMSSN\_PLAN​
- CANT\_INACTIVE\_DEFAULT\_SYNC\_CAT​
- CANT\_INACTIVE\_DEFAULT\_TMPLT​
- CANT\_LOAD\_SAVED\_SEARCH\_PARAM​
- CANT\_LOGIN\_WITH\_OAUTH​
- CANT\_LOOKUP\_FLD​
- CANT\_MAKE\_CONTACT\_PRIVATE​
- CANT\_MARK\_SHIPPED​
- CANT\_MERGE\_EMPLS​
- CANT\_MODIFY\_APPRVD\_TIME​
- CANT\_MODIFY\_FULFILL\_STATUS​
- CANT\_MODIFY\_ISSUE\_STATUS​
- CANT\_MODIFY\_LOCKED\_FLD​
- CANT\_MODIFY\_PARENT​
- CANT\_MODIFY\_REV\_REC​
- CANT\_MODIFY\_SUB​
- CANT\_MODIFY\_TAGATA​
- CANT\_MODIFY\_TEGATA​
- CANT\_MODIFY\_VOID\_TRANS​
- CANT\_MOVE\_REALIZED\_GAINLOSS​
- CANT\_PAY\_TAGATA​
- CANT\_PRINT\_EMPTY​
- CANT\_PROCESS\_IMG​
- CANT\_RCEIV\_BEFORE\_FULFILL​
- CANT\_RCEIV\_ITEM​
- CANT\_RECEIVE\_TAGATA​
- CANT\_REJECT\_ORDER​
- CANT\_REMOV\_ALL\_FULFILMNT\_LINKS​
- CANT\_REMOV\_ITEM\_SUB​
- CANT\_REMOVE\_ACH\_PAY\_METHOD​
- CANT\_REMOVE\_APPROVAL​
- CANT\_REMOVE\_DOMAIN​
- CANT\_REMOVE\_SCHDUL​
- CANT\_REMOVE\_SUB​
- CANT\_RESUBMIT\_FAILED\_DPLYMNT​
- CANT\_RETURN\_FLD​
- CANT\_RETURN\_USED\_GIFT\_CERT​
- CANT\_REV\_REC\_BODY\_AND\_LINE​
- CANT\_REVERSE\_AUTH​
- CANT\_SCHDUL\_RECUR\_EVENT​
- CANT\_SEND\_EMAIL​
- CANT\_SET\_CLOSE\_DATE​
- CANT\_SET\_INTERNALID​
- CANT\_SET\_STATUS​
- CANT\_SWITCH\_ROLES\_FROM\_LOGIN​
- CANT\_SWITCH\_SHIP\_METHOD​
- CANT\_UPDATE\_ACCTNG\_PRDS​
- CANT\_UPDATE\_AMT​
- CANT\_UPDATE\_DYNAMIC\_GROUP​
- CANT\_UPDATE\_FLDR​
- CANT\_UPDATE\_LINKED\_TRANS\_LINES​
- CANT\_UPDATE\_PRODUCT\_FEED​
- CANT\_UPDATE\_RECRD\_HAS\_CHANGED​
- CANT\_UPDATE\_RECUR\_EVENT​
- CANT\_UPDATE\_STATUS\_TYPE​
- CANT\_UPDATE\_THIS\_WEBSITE\_CATEGORY​
- CANT\_VERIFY\_CARD​
- CANT\_VOID\_TRANS​
- CARD\_EXPIRED​
- CARD\_ID\_REQD​
- CASE\_ALREADY\_ASSIGNED​
- CASE\_DSNT\_EXIST​
- CASE\_NOT\_GROUP\_MEMBER​
- CASH\_SALE\_EDIT\_DISALLWD​
- CC\_ACCT\_REQD​
- CC\_ALREADY\_SAVED​
- CC\_EMAIL\_ADDRESS\_REQD​
- CC\_NUM\_REQD​
- CC\_PROCESSOR\_ERROR​
- CC\_PROCESSOR\_NOT\_FOUND​
- CC\_SECURITY\_CODE\_REQD​
- CERT\_AUTH\_EXPD​
- CERT\_EXPD​
- CERT\_UNAVAILABLE​
- CHANGE\_PMT\_DATE\_AND\_REAPPROVE​
- CHAR\_ERROR​
- CHECKOUT\_EMAIL\_REQD​
- CITY\_REQD​
- CLASS\_ALREADY\_EXISTS​
- CLASS\_OR\_DEPT\_OR\_CUST\_REQD​
- CLEAR\_AUTOCALC​
- CLOSE\_PREVIOUSE\_PERIOD​
- CLOSED\_TRAN\_PRD​
- COGS\_ERROR​
- COMMSSN\_ALREADY\_CALCLTD​
- COMMSSN\_FEATURE\_DISABLED​
- COMMSSN\_PAYROLL\_ITEM\_REQD​
- COMP\_DELETED\_OR\_MERGED​
- COMPANION\_PROP\_REQD​
- COMPANY\_FLD\_REQD​
- CONCUR\_BILLPAY\_JOB\_DISALLWD​
- CONCUR\_BULK\_JOB\_DISALLWD​
- CONCUR\_MASS\_UPDATE\_DISALLWD​
- CONCUR\_SEARCH\_DISALLWD​
- CONSLD\_PRNT\_AND\_CHILD\_DISALLWD​
- CONTACT\_ALREADY\_EXISTS​
- CONTACT\_NOT\_GROUP\_MEMBR​
- COOKIES\_DISABLED​
- COUNTRY\_STATE\_MISMATCH​
- CREATEDFROM\_REQD​
- CREDITS\_DISALLWD​
- CRNCY\_MISMATCH\_BASE\_CRNCY​
- CRNCY\_NOT\_UPDATED​
- CRNCY\_RCRD\_DELETED​
- CRNCY\_REQD​
- CSC\_SETUP\_REQD​
- CSTM\_FIELD\_KEY\_REQD​
- CSTM\_FIELD\_VALUE\_REQD​
- CUST\_ARLEADY\_HAS\_ACCT​
- CUST\_CNTR\_USER\_ACCESS\_ONLY​
- CUST\_LEAD\_NOT\_GROUP\_MEMBR​
- CYBERSOURCE\_ERROR​
- CYCLE\_IN\_PROJECT\_PLAN​
- DASHBOARD\_LOCKED​
- DATA\_MUST\_BE\_UNIQUE​
- DATA\_REQD​
- DATA\_RETRIEVAL\_ERROR​
- DATE\_EXPECTED​
- DATE\_PARAM\_REQD​
- DATE\_PRD\_MISMATCH​
- DEFAULT\_CUR\_REQD​
- DEFAULT\_EXPENSE\_ACCT\_REQD​
- DEFAULT\_ISSUE\_OWNER\_REQD​
- DEFAULT\_LIAB\_ACCT\_REQD​
- DEFAULT\_TYPE\_DELETE\_DISALLWD​
- DEFERRAL\_ACCT\_REQD​
- DEFERRED\_REV\_REC\_ACCT\_REQD​
- DEPT\_IN\_USE​
- DFRNT\_SWAP\_PRICE\_LEVELS\_REQD​
- DISALLWD\_IP\_ADDRESS​
- DISCOUNT\_ACCT\_SETUP\_REQD​
- DISCOUNT\_DISALLWD​
- DISCOUNT\_DISALLWD\_VSOE​
- DISCOUNT\_EXCEED\_TOTAL​
- DISTRIB\_REQD\_ONE\_DAY\_BFORE​
- DOMAIN\_IN\_USE​
- DOMAIN\_WEBSITE\_REQD​
- DROP\_SHIP\_ERROR​
- DROP\_SHIP\_OR\_SPECIAL\_ORD\_ALLWD​
- DUE\_DATE\_BFORE\_START\_DATE​
- DUE\_DATE\_REQD​
- DUP\_ACCT\_NAME​
- DUP\_ACCT\_NOT\_ALLWD​
- DUP\_ACCT\_NUM​
- DUP\_ACCT\_ON\_TRANS​
- DUP\_BIN​
- DUP\_BUNDLE\_IN\_ACCT​
- DUP\_CATEGORY​
- DUP\_CATEGORY\_NAME​
- DUP\_COLOR\_THEME​
- DUP\_CSTM\_FIELD​
- DUP\_CSTM\_LAYOUT​
- DUP\_CSTM\_LIST​
- DUP\_CSTM\_RCRD​
- DUP\_CSTM\_RCRD\_ENTRY​
- DUP\_CSTM\_TAB​
- DUP\_EMPL\_EMAIL​
- DUP\_EMPL\_ENTITY\_NAME​
- DUP\_EMPL\_TMPLT​
- DUP\_ENTITY​
- DUP\_ENTITY\_EMAIL​
- DUP\_ENTITY\_NAME​
- DUP\_FEDEX\_ACCT\_NUM​
- DUP\_FINANCL\_STATMNT\_LAYOUT​
- DUP\_INFO\_ITEM​
- DUP\_ISSUE\_NAME\_OR\_NUM​
- DUP\_ITEM​
- DUP\_ITEM\_LAYOUT​
- DUP\_ITEM\_NAME​
- DUP\_ITEM\_OPTION​
- DUP\_ITEM\_TMPLT​
- DUP\_MATRIX\_OPTN\_ABBRV​
- DUP\_MEMRZD\_TRANS​
- DUP\_NAME​
- DUP\_PAYROLL\_ITEM​
- DUP\_PRESNTN\_CAT​
- DUP\_RCRD​
- DUP\_RCRD\_LINK​
- DUP\_SHIPPING\_ITEM​
- DUP\_SHORT\_NAME​
- DUP\_SITE\_THEME​
- DUP\_SOURCE\_ACCT​
- DUP\_TAX\_CODE​
- DUP\_TRACKING\_NUM​
- DUP\_TRANS​
- DUP\_UPS\_ACCT\_NUM​
- DUP\_VENDOR\_EMAIL​
- DUP\_VENDOR\_NAME​
- DUPLICATE\_INVENTORY\_NUM​
- DUPLICATE\_KEYS​
- DUPLICATE\_METHOD\_NAME​
- DUPLICATE\_NAME\_FOR\_PRD​
- DUPLICATE\_NAME\_FOR\_ROLE​
- DUPLICATE\_RELATIONSHIP​
- EARNING\_ITEM\_REQD​
- EDITION\_DSNT\_SUPRT\_WORLDPAY​
- EIN\_OR\_TIN\_REQD​
- EMAIL\_ADDRS\_REQD​
- EMAIL\_ADDRS\_REQD\_TO\_NOTIFY​
- EMAIL\_REQ\_HANDLER\_ERROR​
- EMAIL\_REQD​
- EMAIL\_REQD\_ACCT\_PROVISION​
- EMPL\_IN\_USE​
- ERROR\_DELETE\_CARD\_DATA​
- ERROR\_IN\_TERRITORY\_ASSGNMNT​
- ERROR\_PRCSSNG\_TRANS​
- ERROR\_REFUND\_TRANS​
- ERROR\_REVERSE\_AUTH​
- ERROR\_SENDING\_TRAN\_EMAIL​
- ERROR\_VOID\_TRANS​
- EVENT\_ID\_NOT\_FOUND​
- EXCEEDED\_MAX\_ALLWD\_LOC​
- EXCEEDED\_MAX\_CONCUR\_RQST​
- EXCEEDED\_MAX\_EMAILS​
- EXCEEDED\_MAX\_FEATURED\_ITEMS​
- EXCEEDED\_MAX\_FIELD\_LENGTH​
- EXCEEDED\_MAX\_MATRIX\_OPTNS​
- EXCEEDED\_MAX\_PDF\_ELEMENTS​
- EXCEEDED\_MAX\_PDF\_EXPORT\_COL​
- EXCEEDED\_MAX\_PIN\_RETRIES​
- EXCEEDED\_MAX\_RCRD​
- EXCEEDED\_MAX\_REPORT\_COL​
- EXCEEDED\_MAX\_REPORT\_ROWS​
- EXCEEDED\_MAX\_REPORT\_SIZE​
- EXCEEDED\_MAX\_SESSIONS​
- EXCEEDED\_MAX\_SHIP\_PACKAGE​
- EXCEEDED\_MAX\_TIME​
- EXCEEDED\_MAX\_TRANS\_LINES​
- EXCEEDED\_MAX\_USERS\_ALLWD​
- EXCEEDED\_PER\_TRANS\_MAX​
- EXCEEDED\_RQST\_SIZE\_LIMIT​
- EXCEEDS\_ALLWD\_LICENSES​
- EXPENSE\_ENTRY\_DISALLWD​
- EXPIRED\_SEARCH\_CRITERIA​
- EXT\_CAT\_LINK\_SETUP\_REQD​
- EXTERNALID\_NOT\_SUPPORTED​
- EXTERNALID\_REQD​
- FAILED\_FEDEX\_LABEL\_VOID​
- FAILED\_FORM\_VALIDATION​
- FAILED\_UPS\_LABEL\_VOID​
- FAX\_NUM\_REQD​
- FAX\_SETUP\_REQD​
- FEATURE\_DISABLED​
- FEATURE\_UNAVAILABLE​
- FED\_ID\_REQD​
- FED\_WITHHOLDING\_REQD​
- FEDEX\_ACCT\_REQD​
- FEDEX\_CANT\_INTEGRATE\_FULFILL​
- FEDEX\_DROPOFF\_TYP\_REQD​
- FEDEX\_INVALID\_ACCT\_NUM​
- FEDEX\_ITEM\_CONTENTS\_REQD​
- FEDEX\_METER\_NOT\_RETRIEVED​
- FEDEX\_METER\_REQD​
- FEDEX\_ONE\_PACKG\_ALLWD​
- FEDEX\_ORIGIN\_COUNTRY\_US\_REQD​
- FEDEX\_RATING\_SRVC\_UNAVAILBL​
- FEDEX\_REG\_NOT\_FOUND​
- FEDEX\_SHIP\_SRVC\_REQD​
- FEDEX\_SHIP\_SRVC\_UNAVAILBL​
- FEDEX\_UNSUPRTD\_ORIGIN\_COUNTRY​
- FEDEX\_USD\_EXCHANGE\_RATE\_REQD​
- FEDEX\_USER\_ERROR​
- FEDEX\_VOID\_ERROR​
- FIELD\_CALL\_DATE\_REQD​
- FIELD\_DEFN\_REQD​
- FIELD\_NOT\_SETTABLE\_ON\_ADD​
- FIELD\_PARAM\_REQD​
- FIELD\_REQD​
- FILE\_ALREADY\_EXISTS​
- FILE\_DISALLWD\_IN\_ROOT\_FLDR​
- FILE\_MISSING​
- FILE\_NOT\_DOWNLOADABLE​
- FILE\_NOT\_FOUND​
- FILE\_REQD​
- FILE\_UPLOAD\_IN\_PROGRESS​
- FILTER\_BY\_AMT\_REQD​
- FINANCE\_CHARGE\_SET\_PREFS​
- FINANCE\_CHARGE\_SETUP\_REQD​
- FIRST\_LAST\_NAMES\_REQD​
- FIRST\_QTY\_BUCKET\_MUST\_BE\_ZERO​
- FLD\_CANNOT\_BE\_EMPTY​
- FLD\_VALUE\_REQD​
- FLD\_VALUE\_TOO\_LARGE​
- FOLDER\_ALREADY\_EXISTS​
- FORM\_RESUBMISSION\_REQD​
- FORM\_SETUP\_REQD​
- FORM\_UNAVAILBL\_ONLINE​
- FORMULA\_ERROR​
- FRIENDLY\_NAME\_REQD​
- FULFILL\_REQD\_FIELDS\_MISSING​
- FULFILL\_REQD\_PARAMS\_MISSING​
- FULL\_DISTRIB\_REQD​
- FULL\_USERS\_REQD\_TO\_INTEGRATE​
- FX\_RATE\_REQD\_FEDEX\_RATE​
- FX\_TRANS\_DISALLWD​
- GETALL\_RCRD\_TYPE\_REQD​
- GIFT\_CERT\_AMT\_EXCEED\_AVAILBL​
- GIFT\_CERT\_AUTH\_ALREADY\_EXISTS​
- GIFT\_CERT\_CAN\_BE\_USED\_ONCE​
- GIFT\_CERT\_CODE\_REQD​
- GIFT\_CERT\_IN\_USE​
- GIFT\_CERT\_INVALID\_NUM​
- GROUP\_DSNT\_EXIST​
- GROUP\_REQD​
- GROUP\_TYPE\_REQD​
- GRTR\_QTY\_PRICE\_LEVEL\_REQD​
- IGNORE
- ILLEGAL\_PERIOD\_STRUCTURE​
- INACTIVE\_CC\_PROFILE​
- INACTIVE\_RCRD\_FOR\_ROLE​
- INAVLID\_FILE\_TYP​
- INAVLID\_ITEM\_TYP​
- INAVLID\_PRICING\_MTRX​
- INCOMPATIBLE\_ACCT\_CHANGE​
- INCOMPLETE\_BILLING\_ADDR​
- INCOMPLETE\_FILE\_UPLOAD​
- INCRCT\_ORD\_INFO​
- INFINITE\_LOOP\_DETECTED​
- INITIALIZE\_ARG\_REQD​
- INITIALIZE\_AUXREF\_REQD​
- INSTALL\_SCRIPT\_ERROR​
- INSUFCNT\_NUM\_PRDS\_FOR\_REV\_REC​
- INSUFCNT\_OPEN\_PRDS\_FOR\_REV\_REC​
- INSUFFICIENT\_CHARS\_IN\_SEARCH​
- INSUFFICIENT\_FLD\_PERMISSION​
- INSUFFICIENT\_FUND​
- INSUFFICIENT\_PERMISSION​
- INTEGER\_REQD\_FOR\_QTY​
- INTL\_FEDEX\_ONE\_PACKG\_ALLWD​
- INTL\_SHIP\_EXCEED\_MAX\_ITEM​
- INVALID\_ABN​
- INVALID\_ACCT​
- INVALID\_ACCT\_NUM\_CSTM\_FIELD​
- INVALID\_ACCT\_PRD​
- INVALID\_ACCT\_TYP​
- INVALID\_ACTION​
- INVALID\_ADDRESS\_OR\_SHIPPER\_NO​
- INVALID\_ADJUSTMENT\_ACCT​
- INVALID\_AES\_FTSR\_EXEMPTN\_NUM​
- INVALID\_ALGORITHM​
- INVALID\_ALLOCTN\_METHOD​
- INVALID\_AMORTZN\_ACCT​
- INVALID\_AMT​
- INVALID\_APP\_ID​
- INVALID\_ASSIGN\_STATUS\_COMBO​
- INVALID\_AUTH\_CODE​
- INVALID\_AUTOAPPLY\_VALUE​
- INVALID\_AVS\_ADDR​
- INVALID\_AVS\_ZIP​
- INVALID\_BALANCE\_RANGE​
- INVALID\_BILLING\_SCHDUL​
- INVALID\_BILLING\_SCHDUL\_DATE​
- INVALID\_BILLING\_SCHDUL\_ENTRY​
- INVALID\_BIN\_NUM​
- INVALID\_BOM\_QTY​
- INVALID\_BOOLEAN\_VALUE​
- INVALID\_BUG\_NUM​
- INVALID\_CAMPAIGN\_CHANNEL​
- INVALID\_CAMPAIGN\_GROUP\_SIZE​
- INVALID\_CAMPAIGN\_STATUS​
- INVALID\_CARD​
- INVALID\_CARD\_ID​
- INVALID\_CARD\_NUM​
- INVALID\_CARD\_TYP​
- INVALID\_CASE\_FORM​
- INVALID\_CC\_EMAIL\_ADDRESS​
- INVALID\_CC\_NUM​
- INVALID\_CERT​
- INVALID\_CERT\_AUTH​
- INVALID\_CERTIFICATE\_TYPE​
- INVALID\_CHANGE\_LIST​
- INVALID\_CHARS\_IN\_EMAIL​
- INVALID\_CHARS\_IN\_NAME​
- INVALID\_CHARS\_IN\_PARAM\_FIELD​
- INVALID\_CHARS\_IN\_URL​
- INVALID\_CHECKOUT\_EMAIL​
- INVALID\_CITY​
- INVALID\_COLUMN\_NAME​
- INVALID\_COLUMN\_VALUE​
- INVALID\_CONTENT\_TYPE​
- INVALID\_COSTING\_METHOD​
- INVALID\_CRNCY\_EXCH\_RATE​
- INVALID\_CRYPT\_KEY​
- INVALID\_CSTM\_FIELD\_DATA\_TYP​
- INVALID\_CSTM\_FIELD\_RCRD\_TYP​
- INVALID\_CSTM\_FIELD\_REF​
- INVALID\_CSTM\_FORM​
- INVALID\_CSTM\_RCRD\_KEY​
- INVALID\_CSTM\_RCRD\_QUERY​
- INVALID\_CSTM\_RCRD\_TYP\_KEY​
- INVALID\_CSTM\_RCRD\_TYPE\_KEY​
- INVALID\_CUR​
- INVALID\_CURR\_CODE​
- INVALID\_CURRENCY\_CODE​
- INVALID\_CURRENCY\_TYP​
- INVALID\_CUSTOMER\_RCRD​
- INVALID\_DATA​
- INVALID\_DATE​
- INVALID\_DATE\_FORMAT​
- INVALID\_DATE\_RANGE​
- INVALID\_DATE\_TIME​
- INVALID\_DEAL\_RANGE​
- INVALID\_DELETE\_REF​
- INVALID\_DESTINATION\_FLDR​
- INVALID\_DESTNTN\_COUNTRY​
- INVALID\_DESTNTN\_POST\_CODE​
- INVALID\_DESTNTN\_STATE​
- INVALID\_DETACH\_RECORD\_TYP​
- INVALID\_DISCOUNT\_MARKUP​
- INVALID\_DOMAIN\_KEY​
- INVALID\_DOMAIN\_NAME​
- INVALID\_DUP\_ISSUE\_REF​
- INVALID\_EMAIL​
- INVALID\_EMAIL\_ADDR​
- INVALID\_END\_DATE​
- INVALID\_END\_TIME​
- INVALID\_ENTITY\_INTERNALID​
- INVALID\_ENTITY\_STATUS​
- INVALID\_EVENT\_TIME​
- INVALID\_EXP\_DATE​
- INVALID\_EXPNS\_ACCT\_SUB​
- INVALID\_EXPRESSION​
- INVALID\_FAX\_NUM​
- INVALID\_FAX\_PHONE\_FORMAT​
- INVALID\_FIELD\_FOR\_RCRD\_TYP​
- INVALID\_FIELD\_NAME\_FOR\_NULL​
- INVALID\_FILE​
- INVALID\_FILE\_ENCODING​
- INVALID\_FILE\_TYP​
- INVALID\_FLD​
- INVALID\_FLD\_RANGE​
- INVALID\_FLD\_TYP​
- INVALID\_FLD\_VALUE​
- INVALID\_FLDR\_SIZE​
- INVALID\_FORMAT\_IN\_PARAM\_FIELD​
- INVALID\_FORMULA​
- INVALID\_FORMULA\_FIELD​
- INVALID\_FROM\_DATE​
- INVALID\_FROM\_TIME​
- INVALID\_FULFILMNT\_ITEM​
- INVALID\_FX\_BASE\_CURRENCY​
- INVALID\_FX\_RATE​
- INVALID\_GET\_REF​
- INVALID\_GIFT\_CERT​
- INVALID\_GIFT\_CERT\_AMT​
- INVALID\_GIFT\_CERT\_CODE​
- INVALID\_GROUP\_TYP​
- INVALID\_GROUP\_TYPE​
- INVALID\_GRP​
- INVALID\_ID​
- INVALID\_INITIALIZE\_ARG​
- INVALID\_INITIALIZE\_AUXREF​
- INVALID\_INITIALIZE\_REF​
- INVALID\_INSURED\_VALUE​
- INVALID\_INTERNALID​
- INVALID\_INV\_DATE​
- INVALID\_INVENTORY\_NUM​
- INVALID\_IP\_ADDRESS\_RULE​
- INVALID\_ISSUE\_BUILD\_VERSION​
- INVALID\_ISSUE\_PRIORITY​
- INVALID\_ISSUE\_PRODUCT​
- INVALID\_ISSUE\_STATUS​
- INVALID\_ITEM\_OPTION​
- INVALID\_ITEM\_OPTIONS​
- INVALID\_ITEM\_SUBTYP​
- INVALID\_ITEM\_TYP​
- INVALID\_ITEM\_WEIGHT​
- INVALID\_JOB\_ID​
- INVALID\_KEY\_OR\_REF​
- INVALID\_KEY\_PASSWORD\_REQD​
- INVALID\_LINE\_ID​
- INVALID\_LINK\_SUM​
- INVALID\_LIST\_ID​
- INVALID\_LIST\_KEY​
- INVALID\_LOC​
- INVALID\_LOC\_SUB\_RESTRICTN​
- INVALID\_LOGIN​
- INVALID\_LOGIN\_ATTEMPT​
- INVALID\_LOGIN\_CREDENTIALS​
- INVALID\_LOGIN\_IP​
- INVALID\_LOT\_NUM\_FORMAT​
- INVALID\_MARKUP\_DISCOUNT​
- INVALID\_MCC​
- INVALID\_MEMBER\_HIERARCHY​
- INVALID\_MEMRZD\_TRANS​
- INVALID\_MERCHANT\_KEY​
- INVALID\_MERCHANT\_NAME​
- INVALID\_NAME​
- INVALID\_NUM​
- INVALID\_NUMBER​
- INVALID\_OBJ​
- INVALID\_ONLINE\_FORM​
- INVALID\_ONLINE\_FORM\_URL​
- INVALID\_OPENID\_DOMAIN​
- INVALID\_OPERATION​
- INVALID\_ORD\_STATUS​
- INVALID\_ORIGIN\_COUNTRY​
- INVALID\_ORIGIN\_POSTCODE​
- INVALID\_ORIGIN\_STATE​
- INVALID\_PAGE\_INDEX​
- INVALID\_PAGE\_PARAM​
- INVALID\_PAGER\_NUM​
- INVALID\_PARAM​
- INVALID\_PARENT​
- INVALID\_PARTNER\_CODE​
- INVALID\_PARTNER\_ID​
- INVALID\_PASSWORD​
- INVALID\_PAYCHECK\_DATE​
- INVALID\_PERIOD​
- INVALID\_PHONE​
- INVALID\_PHONE\_FAX\_PAGER\_NUM​
- INVALID\_PHONE\_NUM​
- INVALID\_PHONE\_NUMBER​
- INVALID\_PICKUP\_POSTAL\_CODE​
- INVALID\_PIN​
- INVALID\_PIN\_DEBIT\_TRANS\_TYP​
- INVALID\_PORTLET\_TYP​
- INVALID\_POST​
- INVALID\_PRESENTATION\_TYP​
- INVALID\_PROBABILITY\_RANGE​
- INVALID\_PROFILE\_ID​
- INVALID\_PROJ\_BILLING\_TYP​
- INVALID\_PSWD​
- INVALID\_PSWD\_HINT​
- INVALID\_PSWD\_ILLEGAL\_CHAR​
- INVALID\_PURCHASE\_TAX\_CODE​
- INVALID\_QTY​
- INVALID\_QUANTITY​
- INVALID\_QUESTION​
- INVALID\_RCRD​
- INVALID\_RCRD\_CONVERSION​
- INVALID\_RCRD\_HEADER​
- INVALID\_RCRD\_ID​
- INVALID\_RCRD\_INITIALIZE​
- INVALID\_RCRD\_OBJ​
- INVALID\_RCRD\_REF​
- INVALID\_RCRD\_TRANSFRM​
- INVALID\_RCRD\_TYPE​
- INVALID\_RECIPIENT​
- INVALID\_RECR\_REF​
- INVALID\_RECUR\_DATE\_RANGE​
- INVALID\_RECUR\_DESC\_REQD​
- INVALID\_RECUR\_DOW​
- INVALID\_RECUR\_DOWIM​
- INVALID\_RECUR\_DOWMASK​
- INVALID\_RECUR\_FREQUENCY​
- INVALID\_RECUR\_PATTERN​
- INVALID\_RECUR\_PERIOD​
- INVALID\_RECUR\_TIME\_ZONE\_REQD​
- INVALID\_REF\_CANT\_INITIALIZE​
- INVALID\_REF\_KEY​
- INVALID\_REFFERER\_EMAIL​
- INVALID\_REFUND\_AMT​
- INVALID\_REPORT​
- INVALID\_REPORT\_ID​
- INVALID\_REPORT\_ROW​
- INVALID\_REQUEST​
- INVALID\_RESOURCE\_TIME​
- INVALID\_RESULT\_SUMMARY\_FUNC​
- INVALID\_RETURN\_DATA\_FORMAT​
- INVALID\_RETURN\_DATA\_OBJECT​
- INVALID\_REV\_REC\_DATE\_RANGE​
- INVALID\_ROLE​
- INVALID\_ROLE\_FOR\_EVENT​
- INVALID\_RQST\_CONTACTS\_EXIST​
- INVALID\_RQST\_PARENT\_REQD​
- INVALID\_RQST\_SBCUST\_JOBS\_EXIST​
- INVALID\_SAVED\_SRCH​
- INVALID\_SAVEDSEARCH​
- INVALID\_SCHDUL\_AMT​
- INVALID\_SCHDUL\_FORMAT​
- INVALID\_SCRIPT\_ID​
- INVALID\_SEARCH​
- INVALID\_SEARCH\_CRITERIA​
- INVALID\_SEARCH\_FIELD\_KEY​
- INVALID\_SEARCH\_FIELD\_NAME​
- INVALID\_SEARCH\_FIELD\_OBJ​
- INVALID\_SEARCH\_JOIN\_ID​
- INVALID\_SEARCH\_MORE​
- INVALID\_SEARCH\_OPERATOR​
- INVALID\_SEARCH\_PAGE\_INDEX​
- INVALID\_SEARCH\_PAGE\_SIZE​
- INVALID\_SEARCH\_PREF​
- INVALID\_SEARCH\_SELECT\_OBJ​
- INVALID\_SEARCH\_TYPE​
- INVALID\_SEARCH\_VALUE​
- INVALID\_SECONDARY\_EMAIL​
- INVALID\_SECPAY\_CREDENTIALS​
- INVALID\_SERIAL\_NUM​
- INVALID\_SERIAL\_OR\_LOT\_NUMBER​
- INVALID\_SERVICE\_CODE​
- INVALID\_SESSION​
- INVALID\_SHIP\_DATE​
- INVALID\_SHIP\_FROM\_STATE​
- INVALID\_SHIP\_GRP​
- INVALID\_SHIP\_SRVC​
- INVALID\_SHIP\_TO\_SATE​
- INVALID\_SHIPPER\_STATE​
- INVALID\_SIGNATURE​
- INVALID\_SIGNATURE\_TAG​
- INVALID\_SITE\_CSTM\_FILE​
- INVALID\_SOAP\_HEADER​
- INVALID\_SRCH​
- INVALID\_SRCH\_CRITERIA​
- INVALID\_SRCH\_CSTM\_FLD​
- INVALID\_SRCH\_FUNCTN​
- INVALID\_SRCH\_SORT​
- INVALID\_SRCH\_SUMMARY\_TYP​
- INVALID\_SRCH\_TYP​
- INVALID\_SRVC\_ITEM\_SUB​
- INVALID\_SSO​
- INVALID\_SSS\_DEBUG\_SESSION​
- INVALID\_STATE​
- INVALID\_STATUS​
- INVALID\_SUB​
- INVALID\_SUBLIST\_DESC​
- INVALID\_SUBSCRIPTION\_STATUS​
- INVALID\_SUMMARY\_SRCH​
- INVALID\_SUPERVISOR​
- INVALID\_TASK\_ID​
- INVALID\_TAX\_AMT​
- INVALID\_TAX\_CODE​
- INVALID\_TAX\_CODE\_FOR\_SUB​
- INVALID\_TAX\_CODES​
- INVALID\_TAX\_PMT​
- INVALID\_TAX\_VALUE​
- INVALID\_TIME\_FORMAT​
- INVALID\_TO\_DATE​
- INVALID\_TRACKING\_NUM​
- INVALID\_TRAN\_ITEM\_LINE​
- INVALID\_TRANS​
- INVALID\_TRANS\_AMT​
- INVALID\_TRANS\_COMPNT​
- INVALID\_TRANS\_ID​
- INVALID\_TRANS\_SUB\_ACCT​
- INVALID\_TRANS\_SUB\_ACCT\_FOR\_PAYROLL\_ITEM​
- INVALID\_TRANS\_SUB\_CLASS​
- INVALID\_TRANS\_SUB\_DEPT​
- INVALID\_TRANS\_SUB\_ENTITY​
- INVALID\_TRANS\_SUB\_ITEM​
- INVALID\_TRANS\_SUB\_LOC​
- INVALID\_TRANS\_TYP​
- INVALID\_TRANSACTIO\_DATE​
- INVALID\_TRANSACTION\_DATE​
- INVALID\_TRIAL\_TYP​
- INVALID\_TYP​
- INVALID\_UNIT\_TYP​
- INVALID\_UNSUPRTD\_RCRD\_TYP​
- INVALID\_UPS\_ACCT​
- INVALID\_UPS\_PACKG\_WEIGHT​
- INVALID\_UPS\_VALUES​
- INVALID\_URL​
- INVALID\_URL\_PARAM​
- INVALID\_VALUE​
- INVALID\_VAT\_AMOUNT​
- INVALID\_VSOE\_ALLOCTN​
- INVALID\_WEBSITE\_SECTION​
- INVALID\_WO​
- INVALID\_WO\_ITEM​
- INVALID\_WS\_VERSION​
- INVALID\_YEAR​
- INVALID\_YEAR\_FORMAT​
- INVALID\_ZIP\_CODE​
- INVALID\_ZIP\_FILE​
- INVALID\_ZIP\_POST\_CODE​
- INVENTORY\_NUM\_DISALLWD​
- INVESTIGATE
- INVLAID\_BOOLEAN\_VALUE​
- IP\_REQUEST​
- ISSUE\_ASSIGNEE\_DISALLWD​
- ISSUE\_PRODUCT\_VERSION\_MISMATCH​
- ISSUE\_VERSION\_BUILD\_MISMATCH​
- ITEM\_ACCT\_REQD​
- ITEM\_COUNT\_MISMATCH​
- ITEM\_IS\_UNAVAILABLE​
- ITEM\_NAME\_MUST\_BE\_UNIQUE​
- ITEM\_NOT\_UNIQUE​
- ITEM\_PARAM\_REQD\_IN\_URL​
- ITEM\_QTY\_AMT\_MISMATCH​
- ITEM\_TYP\_REQS\_UNIT​
- JE\_AMOUNTS\_MUST\_BALANCE​
- JE\_LINE\_MISSING\_REQD\_DATA​
- JE\_MAX\_ONE\_LINE​
- JE\_REV\_REC\_IN\_PROGRESS​
- JE\_UNEXPECTED\_ERROR​
- JOB\_NOT\_COMPLETE​
- JS\_EXCEPTION​
- KEY\_REQD​
- KPI\_SETUP\_REQD​
- LABEL\_REQD​
- LANGUAGE\_SETUP\_REQD​
- LINK\_LINES\_TO\_ONE\_ORD​
- LINKED\_ACCT\_DONT\_MATCH​
- LINKED\_ENTITIES\_DONT\_MATCH​
- LINKED\_ITEMS\_DONT\_MATCH​
- LIST\_ID\_REQD​
- LIST\_KEY\_REQD​
- LOCATION\_REQD​
- LOCATIONS\_IN\_USE​
- LOCATIONS\_SETUP\_REQD​
- LOCKED\_DASHBOARD​
- LOGIN\_DISABLED​
- LOGIN\_DISABLED\_PARTNER\_CTR​
- LOGIN\_EMAIL\_REQD​
- LOGIN\_NAME\_AND\_PSWD\_REQD​
- LOGIN\_REQD​
- LOST\_UPSELL\_CRITERIA​
- MACHN\_LIST\_KEY\_NAMES\_REQD​
- MANDATORY\_PRD\_TYPE\_REQD​
- MASS\_UPDATE\_CRITERIA\_LOST​
- MATCHING\_CUR\_SUB\_REQD​
- MATCHING\_SERIAL\_NUM\_REQD​
- MATRIX\_INFO\_TEMP\_LOST​
- MATRIX\_SUBITEM\_NAME\_TOO\_LONG​
- MAX\_16\_LINES\_ALLWD\_PER\_BILLPAY​
- MAX\_200\_LINES\_ALLWD\_ON\_TRANS​
- MAX\_BARCODE\_PRINT\_EXCEEDED​
- MAX\_BULK\_MERGE\_RCRDS\_EXCEEDED​
- MAX\_EMAILS\_EXCEEDED​
- MAX\_RCRDS\_EXCEEDED​
- MAX\_VALUES\_EXCEEDED​
- MEDIA\_FILE\_INVALID\_JSCRIPT​
- MEDIA\_NOT\_FOUND​
- MEDIA\_NOT\_INITIALIZED​
- MEMORIZED\_TRANS\_ERROR​
- MERGE\_OPERATION\_DISALLWD​
- MERGE\_RCRD\_REQD​
- METAVANTE\_ERROR​
- METAVANTE\_SECRET\_ANSWER\_REQD​
- METAVANTE\_SECRET\_QESTION\_REQD​
- METAVANTE\_SETUP\_REQD​
- METAVANTE\_TEMP\_UNAVAILBL​
- METHOD\_NAME\_CANNOT\_BE\_EMPTY​
- MISMATCH\_EVENT\_ISSUE\_STATUS​
- MISMATCH\_ISSUE\_PRODUCT\_VERSION​
- MISMATCH\_SALES\_CONTRIBUTION​
- MISMATCHED\_CURRENCY​
- MISMATCHED\_QTY\_PRICING​
- MISMATCHED\_SEARCH\_PARENTHESIS​
- MISSING\_ACCT\_PRD​
- MISSING\_CRNCY\_EXCH\_RATE​
- MISSING\_ENUM​
- MISSING\_REQD\_FLD​
- MISSNG\_ACCT\_PRD​
- MISSNG\_REV\_REC\_RCRD​
- MISSNG\_SO\_REV\_REC\_PARAMS​
- MISSNG\_SO\_START\_END\_DATES​
- MLI\_REQD​
- MSNG\_FIELD\_OWRTE\_MUST\_BE\_TRUE​
- MST\_UPDATE\_ITEMS\_THEN\_RATES​
- MULTI\_ACCT\_CANT\_CHANGE\_PSWD​
- MULTI\_LOC\_INVT\_ERROR​
- MULTI\_PRIMARY\_PARTNER\_DISALLWD​
- MULTI\_SHIP\_ROUTES\_REQD​
- MULTISELECT\_TYPE\_REQD​
- MUST\_DEFINE\_BASE\_UNIT​
- MUST\_RESUBMIT\_RCRD​
- NAME\_ALREADY\_IN\_USE​
- NAME\_REQD​
- NAME\_TYPE\_FLDR\_FIELDS\_REQD​
- NARROW\_KEYWORD\_SEARCH​
- NEED\_BILL\_VARIANCE\_ACCT​
- NEGATIVE\_PAYMENT\_DISALLWD​
- NEITHER\_ARGUMENT\_DEFINED​
- NEW\_CONNECTION\_DISALLWD​
- NEXUS\_REQD​
- NO\_DATA\_FOUND​
- NO\_EXPENSES\_FOR\_PRD​
- NO\_ITEMS\_TO\_PRINT​
- NO\_MASS\_UPDATES\_RUNNING​
- NO\_MTRX\_ITEMS\_TO\_UPDATE​
- NO\_ORD\_SHPMNT​
- NO\_RCRD\_FOR\_USER​
- NO\_RCRDS\_MATCH​
- NO\_SCHDUL\_APPLIED​
- NO\_UPSERT​
- NON\_ADMIN\_CANNOT\_INITIATE\_LINK​
- NONMATCHING\_EMAILS​
- NONUNIQUE\_INDEX\_VALUE​
- NONZERO\_AMT\_REQD​
- NONZERO\_QTY\_REQD​
- NONZERO\_WEIGHT\_REQD​
- NOT\_AN\_INVITEE​
- NOT\_IN\_INVT​
- NULL\_CHECK\_NUMBER​
- NUM\_ITEMS\_GRTR\_THAN\_QTY​
- NUM\_ITEMS\_NOT\_EQUAL\_TO\_QTY​
- NUM\_REQD\_FOR\_FIRST\_LABEL​
- NUMERIC\_CHECK\_NUM\_REQD​
- NUMERIC\_REF\_NUM\_REQD​
- OI\_FEATURE\_REQD​
- OI\_PERMISSION\_REQD​
- ONE\_ADMIN\_REQD\_PER\_ACCT​
- ONE\_DIRECT\_DEPOSIT\_ACT\_ALLWD​
- ONE\_EMPL\_REQD​
- ONE\_PAY\_ITEM\_PER\_EMPL​
- ONE\_POSITIVE\_VALUE\_REQD​
- ONE\_RCRD\_REQD\_FOR\_MASS\_UPDATE​
- ONE\_ROLE\_REQD​
- ONLINE\_BANK\_FILE\_REQD​
- ONLINE\_BILL\_PAY\_DUP​
- ONLINE\_BILL\_PAY\_SETUP\_REQD​
- ONLINE\_FORM\_DSNT\_EXIST​
- ONLINE\_FORM\_EMPTY​
- ONLINE\_FORM\_ID\_REQD​
- ONLINE\_FORM\_USER\_ACCESS\_ONLY​
- ONLINE\_ORD\_FEATURE\_DISABLED​
- ONLY\_ONE\_CONTRIB\_ITEM\_REQD​
- ONLY\_ONE\_DEDCT\_ITEM\_REQD​
- ONLY\_ONE\_DISTRIB\_ALLWD​
- ONLY\_ONE\_EARNING\_ITEM\_REQD​
- ONLY\_ONE\_LOT\_NUM\_ALLWD​
- ONLY\_ONE\_PREF\_BIN\_ALLWD​
- ONLY\_ONE\_UNIT\_AS\_BASE\_UNIT​
- ONLY\_ONE\_UPLOAD\_ALLWD​
- ONLY\_ONE\_WITHLD\_ITEM\_REQD​
- OPENID\_DOMAIN\_IN\_USE​
- OPENID\_NOT\_ENABLED​
- OPERATOR\_ARITY\_MISMATCH​
- OPRTN\_UNAVAILBL\_TO\_GATEWAY​
- ORD\_ALREADY\_APPRVD​
- ORDER\_DSNT\_EXIST​
- OTHER\_PMT\_AUTH\_IN\_PROGRESS​
- OVER\_FULFILL\_DISALLWD​
- OVER\_FULFILL\_RECEIV\_DISALLWD​
- OVERAGE\_DISALLWD​
- OVERLAPPING\_PRDS\_DISALLWD​
- OWNER\_REQD​
- PACKAGE\_WEIGHT\_REQD​
- PACKG\_LEVEL\_REF\_DISALLWD​
- PACKG\_VALUE\_TOO\_LARGE​
- PARENT\_CANT\_ITSELF\_BE\_MEMBER​
- PARENT\_MUST\_BE\_MATRIX\_ITEM​
- PARENT\_REQD​
- PARSING\_ERROR​
- PARTIAL\_FULFILL\_RCEIV\_DISALLWD​
- PARTNER\_ACCESS\_DENIED​
- PARTNER\_ACCT\_NOT\_LINKED​
- PARTNER\_CODE\_ALREADY\_USED​
- PAY\_HOLD\_ON\_SO​
- PAYCHECK\_ALREADY\_PAID​
- PAYCHECK\_IN\_USE​
- PAYEE\_REQD\_FOR\_PMT​
- PAYPAL\_FUND\_SOURCE\_REQD​
- PAYPAL\_INVALID\_PMT\_METHOD​
- PAYPAL\_PMT\_NOTIFICATION​
- PAYPAL\_SETUP\_REQD​
- PAYROLL\_COMMITTED​
- PAYROLL\_EXPENSE\_ACCT\_REQD​
- PAYROLL\_FEATURE\_DISABLED​
- PAYROLL\_FEATURE\_UNAVAILABLE​
- PAYROLL\_FUND\_ACCT\_REQD​
- PAYROLL\_IN\_PROCESS​
- PAYROLL\_ITEM\_DELETE\_DISALLWD​
- PAYROLL\_LIABILITY\_ACCT\_REQD​
- PAYROLL\_MAINTENANCE​
- PAYROLL\_SETUP\_REQD​
- PAYROLL\_UPDATE\_REQD​
- PERMISSION\_VIOLATION​
- PHONE\_NUM\_REQD​
- PIN\_DEBIT\_TRANS\_DISALLWD​
- PLAN\_IN\_USE​
- PLAN\_OVERLAP\_DISALLWD​
- PMT\_ALREADY\_APPRVD​
- PMT\_ALREADY\_EXISTS​
- PMT\_ALREADY\_SBMTD​
- PMT\_EDIT\_DISALLWD​
- POSITIVE\_BIN\_QTY\_REQD​
- POSITIVE\_QTY\_REQD​
- POSITIVE\_UNITCOST\_REQD​
- POSTING\_DISCOUNT\_DISALLWD​
- POSTING\_PRD\_SETUP\_REQD​
- PRD\_SETUP\_REQD​
- PRDS\_DISALLWD\_NAMES\_NOT\_UNIQUE​
- PREF\_VENDOR\_COST\_REQD​
- PREF\_VENDOR\_REQD​
- PRIVATE\_RCRD\_ACCESS\_DISALLWD​
- PRIVATE\_STATUS\_CHNG\_DISALLWD​
- PRODUCT\_MODULE\_MISMATCH​
- PSWD\_EXPIRED​
- PSWD\_REQD​
- PWSDS\_DONT\_MATCH​
- QTY\_EXCEEDED\_QTY\_BUCKETS​
- QTY\_REQD​
- RATE\_REQUEST\_SHPMNT\_REQD​
- RATE\_SRVC\_UNAVAILBL​
- RCRD\_DELETED\_SINCE\_RETRIEVED​
- RCRD\_DRFT\_DSNT\_EXIST​
- RCRD\_DRFT\_INVALID\_TTL​
- RCRD\_DSNT\_EXIST​
- RCRD\_EDITED\_SINCE\_RETRIEVED​
- RCRD\_HAS\_BEEN\_CHANGED​
- RCRD\_ID\_NOT\_INT​
- RCRD\_LOCKED\_BY\_WF​
- RCRD\_NOT\_FOUND​
- RCRD\_PREVSLY\_DELETED​
- RCRD\_REF\_RCRD\_TYP\_MISMATCH​
- RCRD\_SUB\_MISMATCH\_WITH\_CLASS​
- RCRD\_TYPE\_REQD​
- RCRD\_UNEDITABLE​
- REACHED\_LIST\_END​
- REACHED\_LIST\_START​
- REC\_TYP\_REQD​
- RECALCING\_PLAN\_SCHDUL​
- RECUR\_EVENT\_DISALLWD​
- RECURSV\_REF\_DISALLWD​
- REPORT\_EXPIRED​
- REQD\_FORM\_TAG\_MISSING​
- REQD\_LOC\_FIELDS\_MISSING​
- REQD\_SUB\_FIELDS\_MISSING​
- REQUEST\_PARAM\_REQD​
- REV\_REC\_DATE\_REQD​
- REV\_REC\_TMPLT\_DATA\_MISSING​
- REV\_REC\_UPDATE\_DISALLWD​
- REVERSAL\_DATE\_WARNING​
- ROLE\_REQD​
- ROLE\_REQUIRED​
- ROUNDING\_ERROR​
- ROUTING\_NUM\_REQD​
- SALES\_DISCOUNT\_ACCT\_REQD​
- SAME\_ACCT\_TYP\_REQD\_FOR\_PARENT​
- SASS\_FILE\_INACCESSIBLE​
- SASS\_FILE\_NON\_EXISTENT​
- SASS\_ILLEGAL\_ARGUMENT​
- SASS\_INPUT\_SIZE\_EXCEEDED\_BY\_FILE​
- SASS\_UNABLE\_TO\_COMPILE​
- SASS\_UNABLE\_TO\_READ\_FILE​
- SAVED\_SRCH\_EMAIL\_ERROR​
- SCHDUL\_EDIT\_DISALLWD​
- SCHEDULED\_REPORT\_ERROR​
- SCP\_HISTORY\_TOO\_MANY\_RESULTS​
- SEARCH\_DATE\_FILTER\_REQD​
- SEARCH\_ERROR​
- SEARCH\_INTEGER\_REQD​
- SEARCH\_TIMED\_OUT​
- SECURE\_TRANS\_REQD\_ON\_CHECKOUT​
- SELECT\_OPTION\_ALREADY\_PRESENT​
- SELECT\_OPTION\_NOT\_FOUND​
- SERIAL\_NUM\_MATCH\_MULTI\_ITEMS​
- SESSION\_TERMD​\_2\_ND\_LOGIN\_DECTD​
- SESSION\_TIMED\_OUT​
- SET\_SHIPPING\_PICKUP\_TYP​
- SETUP\_METER\_REQD​
- SHIP\_ADDR\_REQD​
- SHIP\_MANIFEST\_ALREADY\_PRCSSD​
- SHIP\_MANIFEST\_ERROR​
- SHIP\_SETUP\_REQD​
- SHIP\_TALBE\_UNBALNCD​
- SHIP\_USER\_ERROR​
- SHIPFROM\_ADDRESS\_NOT\_SET​
- SHIPMNT\_INSURANCE\_NOT\_AVAILABLE​
- SIGNATURE\_VERIFICATION\_FAILED​
- SINGLE\_VALUE\_REQD​
- SITE\_DOMAIN\_NAME\_REQD​
- SITE\_TAG\_ALREADY\_EXISTS​
- SITEMAP\_GEN\_ERROR​
- SO\_HAS\_CHILD\_TRANS​
- SO\_LINE\_HAS\_PO​
- SRVC\_UNAVAILBL\_FOR\_LOC​
- SSS\_APP\_SERVER\_RESTART​
- SSS\_AUTHOR\_MUST\_BE\_EMPLOYEE​
- SSS\_CONNECTION\_TIME\_OUT​
- SSS\_DEBUG\_DISALLWD​
- SSS\_DRIP\_EMAIL\_RAN\_OUT\_OF\_COUPON\_CODES​
- SSS\_DUP\_DRIP\_EMAIL​
- SSS\_FILE\_SIZE\_EXCEEDED​
- SSS\_INSTRUCTION\_COUNT\_EXCEEDED​
- SSS\_INVALID\_ACTION\_ID​
- SSS\_INVALID\_ATTACH\_RECORD\_TYPE​
- SSS\_INVALID\_BCC\_EMAIL​
- SSS\_INVALID\_CC\_EMAIL​
- SSS\_INVALID\_CMPGN\_EVENT\_ID​
- SSS\_INVALID\_EMAIL\_TEMPLATE​
- SSS\_INVALID\_FORM\_ELEMENT\_NAME​
- SSS\_INVALID\_GSO\_FLTR\_OPRTOR​
- SSS\_INVALID\_HEADER​
- SSS\_INVALID\_HOST\_CERT​
- SSS\_INVALID\_LIST\_COLUMN\_NAME​
- SSS\_INVALID\_LOCK\_WAIT\_TIME​
- SSS\_INVALID\_LOG\_TYPE​
- SSS\_INVALID\_MACRO\_ID​
- SSS\_INVALID\_PORTLET\_INTERVAL​
- SSS\_INVALID\_READ\_SIZE​
- SSS\_INVALID\_SCRIPTLET\_ID​
- SSS\_INVALID\_SEGMENT\_SEPARATOR​
- SSS\_INVALID\_SRCH\_COL​
- SSS\_INVALID\_SRCH\_COLUMN\_JOIN​
- SSS\_INVALID\_SRCH\_COLUMN\_SUM​
- SSS\_INVALID\_SRCH\_FILTER​
- SSS\_INVALID\_SRCH\_FILTER\_JOIN​
- SSS\_INVALID\_SRCH\_OPERATOR​
- SSS\_INVALID\_SUBLIST\_OPERATION​
- SSS\_INVALID\_SUBMIT\_OPTION​
- SSS\_INVALID\_TYPE\_ARG​
- SSS\_INVALID\_UI\_OBJECT\_TYPE​
- SSS\_INVALID\_URL​
- SSS\_INVALID\_URL\_CATEGORY​
- SSS\_INVALID\_WF\_RCRD\_TYPE​
- SSS\_INVALID\_XML\_SCHEMA\_OR\_DEPENDENCY​
- SSS\_MEMORY\_USAGE\_EXCEEDED​
- SSS\_METHOD\_NOT\_IMPLEMENTED​
- SSS\_MISSING\_REQD\_ARGUMENT​
- SSS\_NO\_SUCH\_RECORD\_ACTION​
- SSS\_PERSISTED\_DATA\_LIMIT\_EXCEEDED​
- SSS\_QUEUE\_LIMIT\_EXCEEDED​
- SSS\_RECORD\_DOES\_NOT\_SATISFY\_CONDITION​
- SSS\_RECORD\_TYPE\_MISMATCH​
- SSS\_REQUEST\_LIMIT\_EXCEEDED​
- SSS\_REQUEST\_TIME\_EXCEEDED​
- SSS\_RETRY\_COUNT\_LIMIT\_EXCEEDED​
- SSS\_SCRIPT\_DESERIALIZATION\_FAILURE​
- SSS\_SCRIPT\_SECURITY\_VIOLATION​
- SSS\_SEARCH\_TIMEOUT​
- SSS\_SSO\_CONFIG\_REQD​
- SSS\_STACK\_FRAME\_DEPTH\_EXCEEDED​
- SSS\_TAG\_CANNOT\_BE\_EMPTY​
- SSS\_TIME\_LIMIT\_EXCEEDED​
- SSS\_TRANS\_IN\_PROGRESS​
- SSS\_TRANSACTION\_REQD​
- SSS\_UNKNOWN\_HOST​
- SSS\_USAGE\_LIMIT\_EXCEEDED​
- SSS\_XML\_DOES\_NOT\_CONFORM\_TO\_SCHEMA​
- SSS\_XML\_DOM\_EXCEPTION​
- START\_DATE\_AFTER\_END\_DATE​
- START\_DATE\_REQD​
- STATE\_ALREADY\_EXISTS​
- STATE\_REQD​
- STATUS\_ASSIGNEE\_REQD​
- STORAGE\_LIMIT\_EXCEEDED​
- STORE\_ALIAS\_UNAVAILABLE​
- STORE\_DOMAIN\_UNAVAILABLE​
- SUB\_MISMATCH​
- SUB\_RESTRICT\_VIEW\_REQD​
- SUBITEM\_REQD​
- SUBSIDIARY\_MISMATCH​
- SUCCESS\_TRANS​
- SUPRT\_CNTR\_LOGIN\_ERROR​
- TAG\_ALREADY\_EXISTS​
- TAG\_SUBSTITUTN\_ERROR​
- TAGATA\_ALREADY\_ENDORSED​
- TAX\_ACCT\_SETUP\_REQD​
- TAX\_CODE\_REQD​
- TAX\_GROUP\_SETUP\_REQD​
- TAX\_PRD\_REQD​
- TAX\_SETUP\_REQD​
- TEMPLATE\_NOT\_FOUND​
- THIRD\_PARTY\_BILLING\_ACCT\_REQD​
- TICKET\_NOT\_LOCATED​
- TIME\_ENTRY\_DISALLWD​
- TIMEOUT\_THE\_RECORD\_DOESNT\_EXIST\_ANYMORE​
- TOPIC\_REQD​
- TRAN\_DATE\_REQD​
- TRAN\_LINE\_FX\_AMT\_REQD​
- TRAN\_LINK\_FX\_AMT\_REQD​
- TRAN\_PERIOD\_CLOSED​
- TRAN\_PRD\_CLOSED​
- TRANS\_ALREADY\_REFUNDED​
- TRANS\_ALREADY\_SETTLED​
- TRANS\_ALREADY\_VOIDED​
- TRANS\_AMTS\_UNBALNCD​
- TRANS\_APPLIED\_AMTS\_UNBALNCD​
- TRANS\_CLASS\_UNBALNCD​
- TRANS\_DEPT\_UNBALNCD​
- TRANS\_DOES\_NOT\_EXIST​
- TRANS\_DSNT\_EXIST​
- TRANS\_EDIT\_DISALLWD​
- TRANS\_FORGN\_CRNCY\_MISMATCH​
- TRANS\_FORGN\_CUR\_UNBALNCD​
- TRANS\_IN\_USE​
- TRANS\_LINE\_AND\_PMT\_UNBALNCD​
- TRANS\_LINES\_UNBALNCD​
- TRANS\_LOC\_UNBALNCD​
- TRANS\_NOT\_CLEANED​
- TRANS\_NOT\_COMPLETED​
- TRANS\_PRCSSNG\_ERROR​
- TRANS\_UNBALNCD​
- TRANSACTION\_DELETED​
- TRANSORD\_SHIP\_REC\_MISMATCH​
- TWO\_FA\_AUTH\_REQD​
- TWO\_FA\_REQD​
- UNABLE\_TO\_PRINT\_CHECKS​
- UNABLE\_TO\_PRINT\_DEPOSITS​
- UNAUTH\_CAMPAIGN\_RSPNS\_RQST​
- UNAUTH\_UNSUBSCRIBE\_RQST​
- UNDEFINED\_ACCTNG\_PRD​
- UNDEFINED\_CSTM\_FIELD​
- UNDEFINED\_TAX\_PRD​
- UNEXPECTED\_ERROR​
- UNEXPECTED\_FAILURE​
- UNEXPECTED\_PROBLEM\_LOADING\_RECORD​
- UNIQUE\_CUST\_EMAIL\_REQD​
- UNIQUE\_CUST\_ID\_REQD​
- UNIQUE\_ENTITY\_NAME\_REQD​
- UNIQUE\_GROUPID\_REQD​
- UNIQUE\_PARTNER\_CODE\_REQD​
- UNIQUE\_QTY\_REQD​
- UNIQUE\_RCRD\_ID\_REQD​
- UNIQUE\_SOLUTION\_CODE\_REQD​
- UNITS\_TYP\_IN\_USE​
- UNKNOWN\_CARRIER​
- UNKNOWN\_RCRD\_TYPE​
- UNKNOWN\_SCRIPT\_TYP​
- UNKNWN\_ALLOCTN\_SCHDUL\_FREQ\_TYP​
- UNKNWN\_EMAIL\_AUTHOR​
- UNKNWN\_EXCHANGE\_RATE​
- UNRECOGNIZED\_METHOD​
- UNSUBSCRIBE\_REQD​
- UNSUPPORTED\_METHOD​
- UNSUPPORTED\_WS\_VERSION​
- UPDATE\_DISALLWD​
- UPDATE\_PRICE\_AMT\_REQD​
- UPGRADE\_WS\_VERSION​
- UPS\_CANT\_INTEGRATE\_FULFILL​
- UPS\_CONFIG\_ERROR​
- UPS\_LICENSE\_AGREEMNT\_REQD​
- UPS\_ONLINE\_RATE\_UNAVAILBL​
- UPS\_ONLINE\_SHIP\_UNAVAILBL​
- UPS\_REG\_NUM\_IN\_USE​
- UPS\_SETUP\_REQD​
- UPS\_USER\_ERROR​
- UPS\_VOID\_ERROR​
- UPS\_XML\_ERROR​
- URL\_ID\_PARAM\_REQD​
- URL\_REQD​
- USER\_CONTEXT\_REQD​
- USER\_DISABLED​
- USER\_ERROR​
- USPS\_ACCT\_NUM\_ALREADY\_EXISTS​
- USPS\_INVALID\_INSURED\_VALUE​
- USPS\_INVALID\_PACKAGING​
- USPS\_INVALID\_PSWD​
- USPS\_LABEL\_VOIDED​
- USPS\_MAX\_ITEM\_EXCEEDED​
- USPS\_ONE\_PACKAGE\_ALLWD​
- USPS\_PASS\_PHRASE\_NOT\_UPDATED​
- USPS\_REFUND\_FAILED​
- USPS\_RETRY​
- USPS\_VALIDATE\_ADDR​
- USPS\_VERIFY\_TRACKING\_NUM​
- USPS\_VOID\_ERROR​
- VALID\_EMAIL\_REQD​
- VALID\_EMAIL\_REQD\_FOR\_LOGIN​
- VALID\_FIRST\_NAME\_REQD​
- VALID\_LAST\_NAME\_REQD​
- VALID\_LINE\_ITEM\_REQD​
- VALID\_PHONE\_NUM\_REQD​
- VALID\_PRD\_REQD​
- VALID\_URL\_REQD​
- VALID\_VERSION\_REQD\_IN\_URL​
- VALID\_WORK\_PHONE\_REQD​
- VALID\_ZIPCODE\_REQD​
- VENDOR\_TYPE\_REQD​
- VERIFY\_DESTNTN\_ZIP\_CODE​
- VERIFY\_PAYROLL\_FUND\_ACCT​
- VERIFY\_ZIP\_CODE\_SETUP​
- VISA\_ERROR​
- VOID\_FAILED​
- VOIDING\_REVERSAL\_DISALLWD​
- VSOE\_CANT\_ADD\_ITEM\_GROUP​
- VSOE\_REV\_REC\_TMPLT\_REQD​
- VSOE\_TOTAL\_ALLOCATION\_ERROR​
- VSOE\_TRAN\_VSOE\_BUNDLE\_ERROR​
- WARNING
- WF\_EXEC\_USAGE\_LIMIT\_EXCEEDED​
- WORK\_DAYS\_REQD​
- WRITE\_OFF\_ACCT\_REQD​
- WS\_CONCUR\_SESSION\_DISALLWD​
- WS\_EXCEEDED\_CONCUR\_USERS\_ALLWD​
- WS\_FEATURE\_REQD​
- WS\_INVALID\_SEARCH\_OPERATN​
- WS\_LOG\_IN\_REQD​
- WS\_PERMISSION\_REQD​
- WS\_REQUEST\_BLOCKED​
- ZIP\_FILE\_CONTAINS\_VIRUS

## [](#TypeRecTypeEnums)レコードタイプと型列挙値

Enumeration (列挙)。次のいずれかになります。

- ACCOUNT
- ACCOUNTING\_PERIOD​
- ADV\_INTER\_COMPANY\_JOURNAL\_ENTRY​
- ASSEMBLY\_BUILD​
- ASSEMBLY\_UNBUILD​
- ASSEMBLY\_ITEM​
- BILLING\_ACCOUNT​
- BILLING\_SCHEDULE​
- BIN
- BIN\_TRANSFER​
- BIN\_WORKSHEET​
- BOM
- BOM\_REVISION​
- BUDGET
- BUDGET\_CATEGORY​
- CALENDAR\_EVENT​
- CAMPAIGN
- CAMPAIGN\_AUDIENCE​
- CAMPAIGN\_CATEGORY​
- CAMPAIGN\_CHANNEL​
- CAMPAIGN\_FAMILY​
- CAMPAIGN\_OFFER​
- CAMPAIGN\_RESPONSE​
- CAMPAIGN\_SEARCH\_ENGINE​
- CAMPAIGN\_SUBSCRIPTION​
- CAMPAIGN\_VERTICAL​
- CASH\_REFUND​
- CASH\_SALE​
- CHECK
- CHARGE
- CLASSIFICATION
- CONSOLIDATED\_EXCHANGE\_RATE​
- CONTACT
- CONTACT\_CATEGORY​
- CONTACT\_ROLE​
- COST\_CATEGORY​
- COUPON\_CODE​
- CREDIT\_MEMO​
- CRM\_CUSTOM\_FIELD​
- CURRENCY
- CURRENCY\_RATE​
- CUSTOM\_LIST​
- CUSTOM\_RECORD​
- CUSTOM\_RECORD\_CUSTOM\_FIELD​
- CUSTOM\_RECORD\_TYPE​
- CUSTOM\_SEGMENT​
- CUSTOM\_TRANSACTION​
- CUSTOM\_TRANSACTION\_TYPE​
- CUSTOMER
- CUSTOMER\_CATEGORY​
- CUSTOMER\_DEPOSIT​
- CUSTOMER\_MESSAGE​
- CUSTOMER\_PAYMENT​
- CUSTOMER\_REFUND​
- CUSTOMER\_STATUS​
- CUSTOMER\_SUBSIDIARY\_RELATIONSHIP​
- DEPOSIT
- DEPOSIT\_APPLICATION​
- DEPARTMENT
- DESCRIPTION\_ITEM​
- DISCOUNT\_ITEM​
- DOWNLOAD\_ITEM​
- EMPLOYEE
- ENTITY\_CUSTOM\_FIELD​
- ENTITY\_GROUP​
- ESTIMATE
- EXPENSE\_CATEGORY​
- EXPENSE\_REPORT​
- FAIR\_VALUE\_PRICE​
- FILE
- FOLDER
- GENERAL\_TOKEN​
- GIFT\_CERTIFICATE​
- GIFT\_CERTIFICATE\_ITEM​
- GLOBAL\_ACCOUNT\_MAPPING​
- HCM\_JOB​
- INBOUND\_SHIPMENT​
- INTER\_COMPANY\_JOURNAL\_ENTRY​
- INTER\_COMPANY\_TRANSFER\_ORDER​
- INVENTORY\_ADJUSTMENT​
- INVENTORY\_COST\_REVALUATION​
- INVENTORY\_ITEM​
- INVENTORY\_NUMBER​
- INVENTORY\_TRANSFER​
- INVOICE
- ITEM\_ACCOUNT\_MAPPING​
- ITEM\_CUSTOM\_FIELD​
- ITEM\_DEMAND\_PLAN​
- ITEM\_FULFILLMENT​
- ITEM\_GROUP​
- ITEM\_NUMBER\_CUSTOM\_FIELD​
- ITEM\_OPTION\_CUSTOM\_FIELD​
- ITEM\_SUPPLY\_PLAN​
- ITEM\_REVISION​
- ISSUE
- JOB
- JOB\_STATUS​
- JOB\_TYPE​
- ITEM\_RECEIPT​
- JOURNAL\_ENTRY​
- KIT\_ITEM​
- LEAD\_SOURCE​
- LOCATION
- LOT\_NUMBERED\_INVENTORY\_ITEM​
- LOT\_NUMBERED\_ASSEMBLY\_ITEM​
- MARKUP\_ITEM​
- MERCHANDISE\_HIERARCHY\_NODE​
- MESSAGE
- MANUFACTURING\_COST\_TEMPLATE​
- MANUFACTURING\_OPERATION\_TASK​
- MANUFACTURING\_ROUTING​
- NEXUS
- NON\_INVENTORY\_PURCHASE\_ITEM​
- NON\_INVENTORY\_RESALE\_ITEM​
- NON\_INVENTORY\_SALE\_ITEM​
- NOTE
- NOTE\_TYPE​
- OPPORTUNITY
- OTHER\_CHARGE\_PURCHASE\_ITEM​
- OTHER\_CHARGE\_RESALE\_ITEM​
- OTHER\_CHARGE\_SALE\_ITEM​
- OTHER\_CUSTOM\_FIELD​
- OTHER\_NAME\_CATEGORY​
- PARTNER
- PARTNER\_CATEGORY​
- PAYCHECK
- PAYCHECK\_JOURNAL​
- PAYMENT\_CARD​
- PAYMENT\_CARD\_TOKEN​
- PAYMENT\_ITEM​
- PAYMENT\_METHOD​
- PAYROLL\_ITEM​
- PERIOD\_END\_JOURNAL​
- PHONE\_CALL​
- PRICE\_LEVEL​
- PRICING\_GROUP​
- PROJECT\_TASK​
- PROMOTION\_CODE​
- PURCHASE\_ORDER​
- PURCHASE\_REQUISITION​
- RESOURCE\_ALLOCATION​
- RETURN\_AUTHORIZATION​
- REV\_REC\_SCHEDULE​
- REV\_REC\_TEMPLATE​
- SALES\_ORDER​
- SALES\_ROLE​
- SALES\_TAX\_ITEM​
- SERIALIZED\_INVENTORY\_ITEM​
- SERIALIZED\_ASSEMBLY\_ITEM​
- SERVICE\_PURCHASE\_ITEM​
- SERVICE\_RESALE\_ITEM​
- SERVICE\_SALE\_ITEM​
- SOLUTION
- SITE\_CATEGORY​
- STATE
- STATISTICAL\_JOURNAL\_ENTRY​
- SUBSIDIARY
- SUBTOTAL\_ITEM​
- SUPPORT\_CASE​
- SUPPORT\_CASE\_ISSUE​
- SUPPORT\_CASE\_ORIGIN​
- SUPPORT\_CASE\_PRIORITY​
- SUPPORT\_CASE\_STATUS​
- SUPPORT\_CASE\_TYPE​
- TASK
- TAX\_ACCT​
- TAX\_GROUP​
- TAX\_TYPE​
- TERM
- TIME\_BILL​
- TIME\_SHEET​
- TOPIC
- TRANSFER\_ORDER​
- TRANSACTION\_BODY\_CUSTOM\_FIELD​
- TRANSACTION\_COLUMN\_CUSTOM\_FIELD​
- UNITS\_TYPE​
- USAGE
- VENDOR
- VENDOR\_CATEGORY​
- VENDOR\_BILL​
- VENDOR\_CREDIT​
- VENDOR\_PAYMENT​
- VENDOR\_RETURN\_AUTHORIZATION​
- VENDOR\_SUBSIDIARY\_RELATIONSHIP​
- WIN\_LOSS\_REASON​
- WORK\_ORDER​
- WORK\_ORDER\_ISSUE​
- WORK\_ORDER\_COMPLETION​
- WORK\_ORDER\_CLOSE

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)