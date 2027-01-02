---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5faa65ea071af44334ba9435d349ac3fce648b7d34ca46bca9b94dae90d71d36
title: HTTP Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_http_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_http_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3d31d1ccf2f85e946d419ad7581be9e58d3e020775629d183d6aa0637d31b46d
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# HTTP Connector リファレンス

HTTP Connector は、専用のコネクタで現在サポートされていないクラウドアプリケーションを接続します。HTTP Connector を使用して、コンポーザーで現在サポートされていないシステムに接続し、コンポーネントでサポートされていないシステムの機能を拡張します。HTTP Connector for Composer は、 [HTTP](https://www.digitalocean.com/community/tutorials/http-1-1-vs-http-2-what-s-the-difference#http-1-1)​ 1.1 を使用して JSON データを処理します。

## [](#connections)Connections (接続)

システムに接続するには、システムがデータの取得元であるか、データの取得先であるかに関係なく、そのシステムの必要なログイン情報を使用して接続を作成する必要があります。通常、フロー内の異なるシステムに接続し、接続が必要になるたびに各接続を再利用できます。

次の接続情報を入力します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">HTTP 応答タイムアウトは 60 秒で、変更できません。</td></tr></tbody></table>

include:composer::\_partials/connection-name.adoc\[\]

ベース URL

接続で使用するクラウドアプリケーションのデフォルトの場所の URL。

Authorization (認証)

次の認証オプションを使用できます。

- **OAuth 2.0 Client Credentials (OAuth 2.0 クライアントログイン情報)**​  
    OAuth 2.0 クライアントログイン情報では、ユーザー定義パスからアクセストークンが取得されます。次の項目の値を指定します。
    
    - **Base URL (ベース URI)**
    - **Client ID (クライアント ID)**
    - **Client Secret (クライアントシークレット)**
    - **Token URL (トークン URL)**
- **API キー**​  
    API キーは、ユーザーを明示的に定義せずにアプリケーションに接続します。このキーをすべての要求に追加する必要があります。クラウドアプリケーションは、要求元を識別して認証を完了します。次の項目の値を指定します。
    
    - **Base URL (ベース URI)**
    - **Name (名前)**
    - **値**
    - **Sent As (送信形式)**​: 次のいずれかの値を選択します。
        
        - **Header (ヘッダー)**​: 選択した場合、コンポーザーは ​`Name: Value`​ というヘッダーを要求に追加します。
        - **Query Parameter (クエリパラメーター)**​: 選択した場合、コンポーザーは ​`Name=Value`​ というクエリパラメーターを要求に追加します。
- **基本認証**​  
    基本認証メソッドを使用すると、HTTP ユーザーエージェントは HTTP 要求を行うときにユーザー名とパスワードを指定できます。次の項目の値を指定します。
    
    - **Base URL (ベース URI)**
    - **Username (ユーザー名)**
    - **Password (パスワード)**
- **ベアラートークン認証**​ ベアラートークン認証は、​`Bearer`​ という値とトークンが含まれる ​`Authorization`​ というヘッダーを要求ごとに送信する認証プロセスです。次の項目の値を指定します。
    
    - **Base URL (ベース URI)**
    - **Token (トークン)**

### [](#oauth-2-0-を使用したコンポーザーでの対象システムの接続)OAuth 2.0 を使用したコンポーザーでの対象システムの接続

HTTP Connector を使用すると、 [OAuth 2.0 認証コード許可](https://auth0.com/intro-to-iam/what-is-oauth-2/#grant-types-in-oauth-20)​との接続を確立して、認証を有効にすることができます。この認証により、Salesforce、Gmail、Outlook 365 などの他のアプリケーションによってホストされるリソースにアクセスできるようになります。

接続を確立する前に、対象システムで OAuth クライアントを作成する必要があります。OAuth クライアントを作成するプロセスは、各対象システムによって異なります。

次の表に、OAuth クライアントを使用して対象システムに接続する場合の設定例と必須項目の詳細を示します。

#### [](#fortnox)Fortnox

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">異なるフローで同じ​<strong>クライアント ID</strong>​ と​<strong>クライアントシークレット</strong>​を使用するには、同じコンポーザー接続を使用し、1 分あたりに許可される要求数を考慮します。別のコンポーザー接続を使用するには、別の Fortnox 環境を使用します。</td></tr></tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="13"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Fort Nox at admin@1342287</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">これはユーザーである必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.fortnox.se</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>NmE4OTUzY2…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>wMTUtZWV…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>companyinformation</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての使用可能なスコープについては、 <a href="https://developer.fortnox.se/general/authentication" target="_blank" rel="noopener">「OAuth 2.0 Scopes for Fortnox APIs (Fortnox API の OAuth 2.0 スコープ)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://apps.fortnox.se/oauth-v1/auth</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fortnox アカウントで作成されたアプリケーションでコールバック URL を登録する必要があります。Fortnox では、アプリケーションごとに 1 つのコールバック URL しか指定できないため、異なる環境のコールバック URL を指定するには、異なるアプリケーションを作成する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL Query Parameters (認証 URL クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>access_type</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>offline</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://apps.fortnox.se/oauth-v1/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange Headers (トークンエクスチェンジヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>Authorization</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>Basic NmE4OTUzY2MtMTk2Zi00MjZiLTgwMTUtZWVjMjY1OWI1MzAx</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fortnox では、​<code>Basic CREDENTIALS</code>​ 形式の Basic 認証ヘッダーが必要です。CREDENTIALS は、コロンで区切られた​<strong>クライアント ID</strong>​ と​<strong>クライアントシークレット</strong>​の Base64 エンコーディングです。次に例を示します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Client ID (クライアント ID)</strong>​: <code>8VurtMGDTeAI</code>​</p>
</li>
<li>
<p><strong>Client Secret (クライアントシークレット)</strong>​: <code>yFKwme8LEQ</code>​</p>
</li>
<li>
<p><strong>Credentials (ログイン情報)</strong>​: <code>OFZ1cnRNR0RUZUFJOnlGS3dtZThMRVE=</code></p>
</li>
</ul>
</div>
<div class="paragraph">
<p>詳細は、 <a href="https://developer.fortnox.se/general/authentication">「認証」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://apps.fortnox.se/oauth-v1/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh Headers (トークン更新ヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>Authorization</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>Basic NmE4OTUzY2MtMTk2Zi00MjZiLTgwMTUtZWVjMjY1OWI1MzAx</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fortnox では、​<code>Basic CREDENTIALS</code>​ 形式の Basic 認証ヘッダーが必要です。CREDENTIALS は、コロンで区切られた​<strong>クライアント ID</strong>​ と​<strong>クライアントシークレット</strong>​の Base64 エンコーディングです。次に例を示します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Client ID (クライアント ID)</strong>​: <code>8VurtMGDTeAI</code>​</p>
</li>
<li>
<p><strong>Client Secret (クライアントシークレット)</strong>​: <code>yFKwme8LEQ</code>​</p>
</li>
<li>
<p><strong>Credentials (ログイン情報)</strong>​: <code>OFZ1cnRNR0RUZUFJOnlGS3dtZThMRVE=</code></p>
</li>
</ul>
</div>
<div class="paragraph">
<p>詳細は、 <a href="https://developer.fortnox.se/general/authentication">「認証」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/3/companyinformation</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#gmail)Gmail

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="12"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Gmail john.smith@gmail.com connection</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Gmail のメールアドレスを含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://gmail.googleapis.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>181298210352-mt5.apps.googleusercontent.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>YmmkNirf6zDc512u7MvPoJebP…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/gmail.readonly</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての使用可能なスコープについては、 <a href="https://developers.google.com/identity/protocols/oauth2/scopes" target="_blank" rel="noopener">「OAuth 2.0 Scopes for Google APIs (Google API の OAuth 2.0 スコープ)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://accounts.google.com/o/oauth2/v2/auth</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL Query Parameters (認証 URL クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>access_type</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>offline</code>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>パラメーター 2:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>prompt</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>consent</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/gmail/v1/users/me/profile</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は  <a href="https://developers.google.com/gmail/api">Gmail API ドキュメント</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>

#### [](#google-カレンダー)Google カレンダー

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="12"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Calendar at john.smith@gmail.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Gmail のメールアドレスを含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://www.googleapis.com/calendar</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>181298210352-mt5.apps.googleusercontent.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>YmmkNirf6zDc512u7MvPoJebP…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>https://www.googleapis.com/auth/calendar.events</code>​</p>
</li>
<li>
<p><code>https://www.googleapis.com/auth/calendar.readonly</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての使用可能なスコープについては、 <a href="https://developers.google.com/identity/protocols/oauth2/scopes" target="_blank" rel="noopener">「OAuth 2.0 Scopes for Google APIs (Google API の OAuth 2.0 スコープ)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://accounts.google.com/o/oauth2/v2/auth</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL Query Parameters (認証 URL クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>access_type</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>offline</code>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>パラメーター 2:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>prompt</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>consent</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/v3/users/me/settings</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://developers.google.com/calendar/api" target="_blank" rel="noopener">Google カレンダー API</a>​ ドキュメントを参照してください。</p></td>
</tr>
</tbody>
</table>

#### [](#google-スプレッドシート)Google スプレッドシート

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="12"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Google Sheets at john.smith@gmail.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Gmail のメールアドレスを含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://www.googleapis.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>181298210352-mt5.apps.googleusercontent.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>YmmkNirf6zDc512u7MvPoJebP…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>https://www.googleapis.com/auth/spreadsheets</code>​</p>
</li>
<li>
<p><code>https://www.googleapis.com/auth/drive.readonly</code>​</p>
</li>
<li>
<p><code>https://www.googleapis.com/auth/drive.metadata.readonly</code>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://developers.google.com/drive/api/guides/api-specific-auth" target="_blank" rel="noopener">Google Drive の「API 固有の承認および認証情報」</a>​ドキュメントを参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://accounts.google.com/o/oauth2/v2/auth</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL Query Parameters (認証 URL クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>access_type</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>offline</code>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>パラメーター 2:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>prompt</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>consent</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth2.googleapis.com/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/drive/v3/about?fields=user</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://developers.google.com/drive/api/guides/api-specific-auth" target="_blank" rel="noopener">Google Drive の「API 固有の承認および認証情報」</a>​ドキュメントを参照してください。</p></td>
</tr>
</tbody>
</table>

#### [](#hubspot)HubSpot

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Hubspot Composer DEMO org (Hubspot コンポーザーデモ組織)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Hubspot 組織名を含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.hubapi.com/</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>63ddf8b7-c7b0-40f9-804…​</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は  <a href="https://developers.hubspot.com/docs/api/working-with-oauth" target="_blank" rel="noopener">HubSpot ドキュメント</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>2100f863-944c-433c-a…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>settings.users.read</code>​</p>
</li>
<li>
<p><code>crm.lists.read</code>​</p>
</li>
<li>
<p><code>settings.users.teams.read</code>​</p>
</li>
<li>
<p><code>crm.schemas.contacts.read</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://app.hubspot.com/oauth/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.hubapi.com/oauth/v1/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.hubapi.com/oauth/v1/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>contacts/v1/lists/all/contacts/all?count=1</code></p>
</li>
<li>
<p><code>https://api.hubapi.com/application/settings/test/v1/actions/accounts-fetch</code>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://developers.hubspot.com/docs/api/oauth-quickstart-guide" target="_blank" rel="noopener">Hubspot OAuth 2.0</a>​ ドキュメントを参照してください。</p></td>
</tr>
</tbody>
</table>

#### [](#jira)Jira

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="11"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Jira at ocs.citizen.demo@gmail.com (STG)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Gmail のメールアドレスを含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.atlassian.com/ex/jira/077bc6b6-f2ab-4cd6-a694-c469cb2d058d/rest/api/3</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は、​<strong>[Base URL (ベース URL)]</strong>​ 項目の ​<strong>[Tenant ID (テナント ID)]</strong>​ パラメーターである Jira アカウントの​<strong>クラウド ID</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>SgPehF9AZ5ECD63iUJpG2aPO3j9qNvXM</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yf8q-wbEJjeJIhx5iuE-BiydpL1oCj7wVy2gaoYDEMCe4xwWO_Q2vbjyJg6rGmD7L</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>offline_access</code>​</p>
</li>
<li>
<p><code>read:jira-work</code>​</p>
</li>
<li>
<p><code>manage:jira-project</code>​</p>
</li>
<li>
<p><code>read:jira-user</code>​</p>
</li>
<li>
<p><code>write:jira-work</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://auth.atlassian.com/authorize</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira アカウントを作成するときに、コールバック URL を登録する必要があります。  そのため、これらのログイン情報はステージング環境でのみ機能します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL Query Parameters (認証 URL クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>audience</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>api.atlassian.com</code>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>パラメーター 2:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>prompt</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>consent</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://auth.atlassian.com/oauth/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://auth.atlassian.com/oauth/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/myself</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#microsoft-teams)Microsoft Teams

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>My Microsoft Teams (Microsoft Teams 接続)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Teams インスタンス名を含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://graph.microsoft.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1c325c1c-8fd5-419f-85dc-a69cc2f30a21</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>P8M8Q~nAXXckZeqGxR-gE3WJIOsw~rIkjdG8jc7G</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>https://graph.microsoft.com/Mail.Read</code>​</p>
</li>
<li>
<p><code>https://graph.microsoft.com/User.Read</code>​</p>
</li>
<li>
<p><code>offline_access</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/authorize</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テナント ID 値:
<code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/authorize</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/v1.0/me</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#outlook-365)Outlook 365

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>My Outlook 365 connection (Outlook 365 接続)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outlook インスタンス名を含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://graph.microsoft.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1c325c1c-8fd5-419f-85dc-a69cc2f30a21</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>P8M8Q~nAXXckZeqGxR-gE3WJIOsw~rIkjdG8jc7G</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>https://graph.microsoft.com/Mail.Read</code>​</p>
</li>
<li>
<p><code>https://graph.microsoft.com/User.Read</code>​</p>
</li>
<li>
<p><code>offline_access</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.microsoftonline.com/9d7ee99b-dadd-4dfa-9bba-323e2f1f63b3/oauth2/v2.0/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/v1.0/me</code>​</p>
</div>
<div class="paragraph">
<p>または</p>
</div>
<div class="paragraph">
<p><code>/v1.0/me/mailfolders/inbox/messages?$select=subject,from,receivedDateTime&amp;$top=25&amp;$orderby=receivedDateTime%20DESC</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#procore-本番環境)Procore (本番環境)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Procore Demo Org (Procore デモ組織)</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.procore.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>43a4c94b7e225ad7a8d99cb4a0ae0de26efa298…</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>e84ee4db2f944a7b585ca110ac20793b5e6c0…</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.procore.com/oauth/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.procore.com/oauth/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.procore.com/oauth/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.procore.com/oauth/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rest/v1.0/me</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#procore-sandbox-環境)Procore (Sandbox 環境)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Procore Sandbox Demo Org (Procore Sandbox デモ組織)</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://sandbox.procore.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>43a4c94b7e225ad7a8d99cb4a0ae0de26efa298…</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>e84ee4db2f944a7b585ca110ac20793b5e6c0…</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login-sandbox.procore.com/oauth/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login-sandbox.procore.com/oauth/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login-sandbox.procore.com/oauth/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login-sandbox.procore.com/oauth/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rest/v1.0/me</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#quickbooks)QuickBooks

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">QuickBooks はデフォルトで HTML を返すため、要求に ​<code>Accept: application/json</code>​ HTTP ヘッダーを追加します。</td></tr></tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="14"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>My QuickBooks connection (QuickBooks 接続)</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://sandbox-quickbooks.api.intuit.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">QuickBooks アカウントで、レルム ID または会社 ID を確認します。例: <code>4620816365253449610</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ABOCnl9CHHDDpZ0RASkhadwSVBa1…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>qwDPs7K1huLWn2ZfdeVHQgpyYr…​</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>com.intuit.quickbooks.accounting</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スコープについての詳細は、QuickBooks アカウントを確認してください。QuickBooks アカウントを作成すると、使用する必要がある URL に応じて 2 つのスコープが生成されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://appcenter.intuit.com/connect/oauth2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション設定で QuickBooks アカウントにコールバック URL を登録する必要があります。QuickBooks では複数のコールバック URL を登録できるため、すべての環境に対して 1 つのアプリケーションを作成できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth.platform.intuit.com/oauth2/v1/tokens/bearer</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange Headers (トークンエクスチェンジヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​</p>
</li>
<li>
<p><strong>値</strong></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://oauth.platform.intuit.com/oauth2/v1/tokens/bearer</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh Headers (トークン更新ヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​</p>
</li>
<li>
<p><strong>値</strong></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://developer.api.intuit.com/v2/oauth2/tokens/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke Headers (トークン取り消しヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター 1:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​</p>
</li>
<li>
<p><strong>値</strong></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/v3/company/{realmId}/companyinfo/{realmId}</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#salesforce)Salesforce

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="12"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>My Salesforce Acme connection (Salesforce Acme 接続)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce インスタンス名を含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://&lt;instance&gt;.my.salesforce.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>3MVG9kBt168mda_.aAARdkSYhzS6mkIA5bVzvid_ppcSV44vtKUFV3J</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は、​<strong>[Salesforce Connected App Client ID (Salesforce 接続アプリケーションクライアント ID)]</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>620187E2CD2DAEF6725AA404EADDFD8FECB390FA854DB637B95E186</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は、​<strong>[Salesforce Connected App Secret (Salesforce 接続アプリケーションシークレット)]</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>完全な refresh_token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.salesforce.com/services/oauth2/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL Query Parameters (認証 URL クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>prompt</code>​</p>
</li>
<li>
<p><strong>値</strong>​: <code>login consent</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.salesforce.com/services/oauth2/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.salesforce.com/services/oauth2/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.salesforce.com/services/oauth2/revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/services/data/v55.0/</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart_code.htm" target="_blank" rel="noopener">『Salesforce REST API 開発者ガイド』</a>​ドキュメントを参照してください。</p></td>
</tr>
</tbody>
</table>

#### [](#shopify)Shopify

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="9"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Shopify at my.account@example.com (QA)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は  <a href="https://partners.shopify.com/">Shopify パートナープログラム</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://myowndevelopmentstore1.myshopify.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>04bad9ea727686d3a61a47cc23772587</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>668ca7383d2558aa9f4270550a4dff62</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>write_customers</code>​</p>
</li>
<li>
<p><code>write_orders</code>​</p>
</li>
<li>
<p><code>write_products</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorize Header (認証ヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>認証ヘッダー名</strong>​: <code>X-Shopify-Access-Token</code>​</p>
</li>
<li>
<p><strong>Authorization Header Value Prefix (認証ヘッダー値プレフィックス)</strong>​: <code>Bearer Prefix</code>​</p>
</li>
<li>
<p><strong>Authorization Header Custom Value Prefix (認証ヘッダーカスタム値プレフィックス)</strong>​: なし</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://myowndevelopmentstore1.myshopify.com/admin/oauth/access_token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/admin/api/2022-07/shop.json</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#slack)Slack

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="11"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>My Slack inspiration workspace connection (Slack インスピレーションワークスペース接続)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Slack ワークスペース名を含めると、リストから接続を特定するのに役立ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://&lt;my-workspace&gt;.slack.com</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>3806739369586.3819433415633</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>この項目の値は、​<strong>[Slack App Client ID (Slack アプリケーションクライアント ID)]</strong>​ です。</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>d1cc08d9b2bf8573fa10e43f458d51a9</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>この項目の値は、​<strong>[Slack App Secret (Slack アプリケーションシークレット)]</strong>​ です。</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>chat:write</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://slack.com/oauth/v2/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://slack.com/api/oauth.v2.access</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は空白のままにします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://slack.com/api/auth.revoke</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/api/api.test</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#xero)Xero

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Step (ステップ)</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値の例。</th>
<th class="tableblock halign-left valign-top">注記</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="11"><p class="tableblock">HTTP アカウントに接続する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Display Name (接続表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Xero Demo Company (US) connection (Xero デモ会社 (US) 接続)</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization Type (認証種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この項目の値は固定です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base URL (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://api.xero.com/</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1AAE161E43B448C2A17B59</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>aMLNRJr3-oAaFtQOx1B-uf19qT</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scopes (スコープ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>offline_access</code>​</p>
<div class="ulist">
<ul>
<li>
<p><code>openid</code>​</p>
</li>
<li>
<p><code>profile</code>​</p>
</li>
<li>
<p><code>email</code>​</p>
</li>
</ul>
</div>
</li>
<li>
<p><code>accounting.transactions</code>​</p>
</li>
<li>
<p><code>accounting.attachments</code>​</p>
</li>
<li>
<p><code>accounting.reports.read</code>​</p>
</li>
<li>
<p><code>accounting.settings</code>​</p>
</li>
<li>
<p><code>accounting.contacts</code>​</p>
</li>
<li>
<p><code>accounting.journals.read</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://developer.xero.com/documentation/guides/oauth2/scopes" target="_blank" rel="noopener">Xero Developer</a>​ ドキュメントを参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization URL (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://login.xero.com/identity/connect/authorize</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Exchange URL (トークンエクスチェンジ URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://identity.xero.com/connect/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Refresh URL (トークン更新 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://identity.xero.com/connect/token</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Revoke URL (トークン取り消し URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>https://identity.xero.com/connect/revocation</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Token Expired Code (アクセストークン期限切れコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>401</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">HTTP 接続をテスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Method (要求方法)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Get</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path (要求パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/api.xro/2.0/Users</code>​</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>詳細は、Xero ドキュメントを参照してください。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://developer.xero.com/documentation/guides/oauth2/overview/">Xero の OAuth 2.0</a></p>
</li>
<li>
<p><a href="https://developer.xero.com/documentation/guides/oauth2/auth-flow" target="_blank" rel="noopener">Xero の標準認証コードフロー</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Path Headers (要求パスヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>Key (キー)</strong>​: <code>Xero-Tenant-Id</code>​</p>
</li>
<li>
<p><strong>Value (値)</strong>​: <code>4268faf8-82a2-44e2-8ea2-4ec8f6ea3a26</code>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>詳細は、以下を参照してください。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://api-explorer.xero.com/accounting/users/getusers" target="_blank" rel="noopener">Xero ログイン</a></p>
</li>
<li>
<p><a href="https://developer.xero.com/documentation/guides/oauth2/auth-flow" target="_blank" rel="noopener">Xero の標準認証コードフロー</a></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#oauth-2-0-認証コード接続の設定)OAuth 2.0 認証コード接続の設定

HTTP Connector を使用して OAuth 2.0 認証コード接続を作成する場合、接続を確立するための追加情報を提供する必要があります。

OAuth 2.0 接続を確立する手順は、次のとおりです。

1. フローを開くか、新しいフローを作成します。
2. トリガーを選択するか、スケジューラーを使用します。
3. アクションの HTTP 接続をクリックまたは作成します。
4. **\[Connect to your HTTP Account (HTTP アカウントに接続)\]**​ ウィンドウの ​**\[Authorization Type (認証種別)\]**​ 項目で、​**\[OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)\]**​ を選択し、次の項目に値を入力します。
    
    1. **Authorization URL (認証 URL)**​: OAuth 2.0 フローを開始する URL。
    2. **Authorization URL Query Parameters (認証 URL クエリパラメーター)**​: URL の疑問符の後に表示されるキー-値ペア。
        
        OAuth 認証コード許可種別では、認証要求はクエリパラメーターとしてデータを送信します。 コンポーザーはこれらのクエリパラメーターを自動的に処理しますが、追加のパラメーターが役立つ場合があります。たとえば、Google API では、更新トークンを発行するために ​`access_token=offline`​ が必要です。このパラメーターがないと、接続は 1 時間後に期限切れになります。
    3. **Token Exchange URL (トークンエクスチェンジ URL)**​: 認証コードをアクセストークンと交換できる URL。
        
        - 必要に応じて ​**\[Add Headers (ヘッダーを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
            
            - **Key (キー)**
            - **値**
    4. **Token Refresh URL (トークン更新 URL) (省略可能)**​: トークンを更新できる URL。この項目は、アプリケーションが一定期間後にトークンを期限切れとしてマークした場合にのみ適用されます。
        
        - 必要に応じて ​**\[Add Headers (ヘッダーを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
            
            - **Key (キー)**
            - **値**
    5. **Token Revoke URL (トークン取り消し URL) (省略可能)**​: トークンを取り消したり削除したりできる URL。
        
        - 必要に応じて ​**\[Add Headers (ヘッダーを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
            
            - **Key (キー)**
            - **値**
5. **\[Next (次へ)\]**​ をクリックします。  
    OAuth 2.0 認証コード接続が設定されます。これで、接続をテストできます。

### [](#test-the-connection)接続をテストする

接続方法を確立したら、接続をテストできます。他のコネクタはコンポーザーによってバックグラウンドで自動的にテストされますが、HTTP Connector はテストする必要があります。テストで使用するページを決定できます。接続は後で編集できないため、接続のテストは重要です。

接続をテストするには、次の項目の値を入力します。

- **Request Method (要求方法)**
- **Request Path (要求パス)**​: この項目の値はベース URL に対して相対的です。
- **Request Headers (リクエストヘッダー)**
    
    - **Key (キー)**
    - **値**
- **Request Body (リクエストボディ)**​: このオプションは、HTTP メソッドが POST で、要求メッセージの本文である場合に表示されます。

**\[Connect (接続)\]**​ をクリックして接続をテストします。接続が正常に作成されたことを示すメッセージ (応答コード ​`200`​) またはエラーが発生したことを示すメッセージが表示されます。

データを処理するためにトークンをエクスチェンジすることがアプリケーションで求められる場合、ユースケースごとにトークンを作成する必要があります。たとえば、Salesforce Marketing Cloud では、フロー 1 の最初のステップでトークンが生成され、このトークンがフロー 2 の同様のステップで無効になる可能性があるため、これが必要になります。

## [](#http-connector-の項目)HTTP Connector の項目

HTTP Connector に適用される項目は、次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Relative URL (相対 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ベースパスを考慮しない、要求の対象の URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Action (アクション)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求の種別。​<strong>[Request (要求)]</strong>​ と ​<strong>[Paginated Request (ページ分割された要求)]</strong>​ のいずれかを選択する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>HTTP メソッド</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求の HTTP メソッド。次の HTTP メソッドを使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>GET</strong>​: サーバーから情報を取得します。</p>
</li>
<li>
<p><strong>POST</strong>​: サーバーに情報を送信します。</p>
</li>
<li>
<p><strong>PUT</strong>​: サーバーの既存のレコードの情報を更新します。</p>
</li>
<li>
<p><strong>PATCH</strong>​: サーバーの既存のレコードの特定のデータを更新します。</p>
</li>
<li>
<p><strong>DELETE</strong>​: サーバーの既存のレコードの情報を削除します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Path (パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセスするサーバーの特定のリソースを識別します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Header (ヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーやサーバーが HTTP 要求または応答で追加情報を渡すことができるようにします。大文字と小文字を区別しない名前 (キー)、コロン、値の順で構成されます。ヘッダーを追加する場合、​<strong>[Key (キー)]</strong>​ および ​<strong>[Value (値)]</strong>​ 項目の値を入力する必要があります。</p>
<p class="tableblock"><strong>POST</strong>​、​<strong>PUT</strong>​、​<strong>PATCH</strong>​、または ​<strong>DELETE</strong>​ メソッドを指定してリクエストボディを追加する場合は、​<strong>Content-Type: application/json</strong>​ ヘッダーを追加する必要があります。一部の API では ​<strong>Content-Type: application/json</strong>​ ヘッダーで必要な項目名が異なるため、接続された API でこの項目名を確認してください。</p>
<p class="tableblock">ヘッダーが ​<strong>Content-Type: application/json</strong>​ の場合、リクエストボディの一部として有効な JSON ({}、"") が最低限必要です。[] は、リクエストボディのルートではサポートされていません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Query Parameters (クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求に含めるクエリパラメーター。クエリパラメーターを追加する場合、​<strong>[Key (キー)]</strong>​ および ​<strong>[Value (値)]</strong>​ 項目の値を入力する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Example Request (サンプル要求)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON 形式のサンプル要求。この項目の値を入力すると、コンポーザーはサンプルを解析して、その項目を推定します。その後、その項目を使用してデータを入力し、要求の操作を設定できます。コンポーザーによってサンプルから推定された項目を表示するには、​<strong>[Select Additional Fields (追加項目を選択)]</strong>​ をクリックします。この項目で指定されたサンプル JSON 値は、​<strong>[Example Response (サンプル応答)]</strong>​ 項目で指定された値とは異なっている​<em>必要</em>​があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Example Response (サンプル応答)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON 形式のサンプル応答。この項目の値を入力すると、コンポーザーはサンプル JSON ペイロードを解析して、JSON 項目に一致するデータピルを提供します。コンポーザーによってサンプルから推定された項目を表示するには、​<strong>[Select Additional Fields (追加項目を選択)]</strong>​ をクリックします。この項目で指定されたサンプル JSON 値は、​<strong>[Example Request (サンプル要求)]</strong>​ 項目で指定された値とは異なっている​<em>必要</em>​があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Array Path (配列パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON 配列へのパス。​<strong>[Array Path (配列パス)]</strong>​ 項目の値はデフォルトで選択されていますが、ドロップダウンから別の値を選択できます。この値が表示されるのは、​<strong>[Action (アクション)]</strong>​ 項目の値が ​<strong>[Paginated Request (ページ分割された要求)]</strong>​ に設定されている場合のみです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pagination Type (ページネーション種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求のページネーションの種別。次のページネーション種別が使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Link Header (リンクヘッダー)</strong>​: この値を選択する場合は、​<strong>[Link Relation (リンクリレーション)]</strong>​ 項目の値を指定します。</p>
</li>
<li>
<p><strong>Marker (マーカー)</strong>​: この値を選択する場合は、次の項目の値を指定します。<br></p>
<div class="ulist">
<ul>
<li>
<p><strong>Marker Parameter Name (マーカーのパラメーター名)</strong>​</p>
</li>
<li>
<p><strong>Next Marker Expression (次のマーカー式)</strong>​</p>
</li>
</ul>
</div>
</li>
<li>
<p><strong>Next URL (次の URL)</strong>​: この値を選択する場合は、​<strong>[Next URL Expression (次の URL 式)]</strong>​ 項目の値を指定します。</p>
</li>
<li>
<p><strong>Offset (オフセット)</strong>​: この値を選択する場合は、​<strong>[Offset Parameter Name (オフセットのパラメーター名)]</strong>​ 項目の値を指定します。</p>
</li>
<li>
<p><strong>Page Number (ページ番号)</strong>​: この値を選択する場合は、​<strong>[Page Number Parameter Name (ページ番号のパラメーター名)]</strong>​ 項目の値を指定します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Maximum Number of Pages (ページの最大数)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求で API から返されるページの最大数。</p></td>
</tr>
</tbody>
</table>

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

HTTP の要求

**\[Action (アクション)\]**​ 項目で ​**\[Request (要求)\]**​ が選択されている場合、HTTP の要求によって応答ペイロードの項目が返されます。次の項目では、値は必須です。

- **Action (アクション)**
- **HTTP メソッド**
- **Path (パス)**
- **Example Response (サンプル応答)**
- 必要に応じて ​**\[Add Query Parameters (クエリパラメーターを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
    
    - **Key (キー)**
    - **値**
- 必要に応じて ​**\[Add Headers (ヘッダーを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
    
    - **Key (キー)**
    - **値**

HTTP のページ分割された要求

**\[Action (アクション)\]**​ 項目で ​**\[Paginated Request (ページ分割された要求)\]**​ が選択されている場合、ページ分割された HTTP 要求が開始されます。ページ分割された要求により、以降のフローステップが For Each ループで使用できる項目のリストが返されます。コンポーザーでは、自動的にページネーション設定を使用して API からデータがフェッチされます。次の項目では、値は必須です。

- **Action (アクション)**
- **HTTP メソッド**
- **Path (パス)**
- **Example Response (サンプル応答)**
- **Array Path (配列パス)**
- **Pagination Type (ページネーション種別)**
- 必要に応じて ​**\[Add Query Parameters (クエリパラメーターを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
    
    - **Key (キー)**
    - **値**
- 必要に応じて ​**\[Add Headers (ヘッダーを追加)\]**​ をクリックした場合、次の項目の値を入力する必要があります。
    
    - **Key (キー)**
    - **値**

include:composer::\_partials/see-also.adoc\[\]