---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1f009b69013e0f3d46aef53303af2b738400094427c7b7b0af8f74e36aeafd2f
title: Anypoint Code Builder を使用した HTTP Connector の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/http-connector/1.10/http-connector-config-acb.md
canonical_url: https://docs.mulesoft.com/jp/http-connector/1.10/http-connector-config-acb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a4bacbfbf652b6068e4a1835876a7173202d592e736911669325cb70d35ab43
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.10"
latest: true
---
# Anypoint Code Builder を使用した HTTP Connector の設定

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#creating-new-integration-project)新しいインテグレーションプロジェクトの作成

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#adding-connector-to-project)インテグレーションプロジェクトへのコネクタの追加

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configuring-http-trigger)フローのトリガーの設定

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configuring-xml)XML でのコネクタの設定

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$acb-xml-maven-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$acb-xml-maven-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$acb-xml-maven-partial.adoc\[\]

## [](#adding-components-to-project)プロジェクトへのコンポーネントの追加

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#add-global-config)グローバル設定の追加

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#コネクタの認証の設定)コネクタの認証の設定

HTTP 用 Anypoint Connector (HTTP Connector) の ​**Request**​ 操作は、Mule クライアントアプリケーションと、次のいずれかの種別の認証が必要なサービスとの接続をサポートします。

- 基本認証
- ダイジェスト認証
- NTLM 認証
- OAuth2 認証コード許可種別認証

### [](#http-xml-auth-setup)HTTP XML 認証のセットアップ

XML エディターで HTTP Connector の認証を設定します。以下は、HTTP Connector の認証の XML 値です。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">認証種別</th>
<th class="tableblock halign-left valign-top">XML 値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本認証</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;http:authentication &gt;
  &lt;http:basic-authentication
  username="UN" password="PW"/&gt;
&lt;/http:authentication&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NTLM Authentication</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;http:authentication &gt;
  &lt;http:ntlm-authentication
  domain="DM" workstation="WS"
  username="UN" password="PW" /&gt;
&lt;/http:authentication&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ダイジェスト認証</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;http:authentication &gt;
  &lt;http:digest-authentication
  username="UN" password="PW"/&gt;
&lt;/http:authentication&gt;</code></pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth 2.0</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;http:listener-config name="HTTP_Listener_Configuration"
                      host="0.0.0.0" port="8081" basePath="/github"/&gt;
&lt;http:request-config name="HTTP_Request_Configuration"
                     protocol="HTTPS" host="api.github.com" port="443"&gt;
    &lt;http:authentication&gt;
        &lt;oauth:authorization-code-grant-type
        externalCallbackUrl="http://myapp.mycompany.com:8082/callback"
        localAuthorizationUrl="http://localhost:8082/login"
        authorizationUrl="https://github.com/login/oauth/authorize"
        clientId="CLIENT_ID"
        clientSecret="CLIENT_SECRET"
        tokenUrl="https://github.com/login/oauth/access_token" /&gt;
    &lt;/http:authentication&gt;
&lt;/http:request-config&gt;</code></pre>
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#configuring-component-attributes)コンポーネント属性の設定

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

### [](#configuring-http-listener)HTTP リスナーの設定

HTTP 用 Anypoint Connector (HTTP Connector) の ​**Listener**​ コンポーネントでは、HTTP サーバーをセットアップして、HTTP 要求を受信したらフローをトリガーすることができます。

UI で HTTP の ​**Listener**​ 属性を設定するには、​[「フローのトリガーの設定」](#configuring-http-trigger)​を参照してください。

### [](#configuring-basic-security-filter)基本セキュリティ検索条件を設定する

**Basic security filter**​ コンポーネントは受信した HTTP 要求を認証します。このコンポーネントはインテグレーションフローの ​**Listener**​ コンポーネントの後で使用します。

1. キャンバスで ​**\[Basic security filter\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Realm (レルム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証レルム。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security Provider (セキュリティプロバイダー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation#basicSecurityFilter" class="xref page">「基本セキュリティ検索条件」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes (属性)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Authorization</code>​ ヘッダーを確認するための HTTP ​<strong>Listener</strong>​ ソースで定義された HTTP 要求属性。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#configure-http-request)HTTP 要求を設定する

HTTP 用 Anypoint Connector (HTTP Connector) の ​**Request**​ 操作を使用すると、デフォルトの ​`GET`​ メソッドを使用して外部 HTTP サービスをコンシュームできます。それ以外の場合は、操作が受け入れるメソッドを選択できます。

Anypoint Code Builder UI で HTTP ​**Request**​ の属性を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Request\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Method (メソッド)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての HTTP メソッドを許可する (デフォルト) 場合は、この属性を定義しないでください。特定のメソッドを制限するには、許可するすべての HTTP メソッドを ​<code>GET, POST</code>​ のようにカンマ区切りリストとして指定してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI Settings URL (URI 設定 URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求の送信先となる URL。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI Settings Path (URI 設定パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求を送信するパス。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request Body (リクエストボディ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求応答メッセージの本文。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request Headers (リクエストヘッダー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">応答メッセージに含めるヘッダー。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求の作成に使用する URI パラメーター。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query Parameters (クエリパラメーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求に含めるクエリパラメーター。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Correlations ID (相関 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求にアウトバウンド相関 ID を含めるかどうかが定義されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>
3. **\[Advanced (詳細)\]**​ タブを選択して、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output MIME type (出力 MIME タイプ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで出力されるペイロードの MIME タイプ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リーダープロパティのキー-値ペアが出力 MIME 属性に追加されます。複数のキーと値のペアが許可されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output encoding (出力エンコード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで出力されるペイロードのエンコード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Streaming Strategy (ストリーミング戦略)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="#configuring-streaming-strategy">XML でのストリーミング戦略の設定</a>​ を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Follow redirects (リダイレクトをフォロー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リダイレクトをフォローするかどうかを示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send body mode (本文送信モード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求に本文を含めるかどうかが指定されます。動作が定義済みの許可する HTTP メソッドによって決定されるように指定するには ​<strong>[Auto (自動)]</strong>​ を選択します (​<code>GET</code>​、​<code>HEAD</code>​、​<code>OPTIONS</code>​ では本文が送信されません)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求がストリーミングを使用して送信されるかどうかが定義されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Response timeout (応答タイムアウト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求要素が HTTP 応答を待機中のフローの実行をブロックする最大時間 (ミリ秒) が指定されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Response validator (応答バリデーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求のデフォルトのエラー処理が設定されます。この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation#SuccessStatusCodeValidator" class="xref page">「Success Status Code Validator (成功状況コードバリデーター)」</a>​および​<a href="https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation#FailureStatusCodeValidator" class="xref page">「Failure Status Code Validator (失敗状況コードバリデーター)」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力が配置される変数の名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力に対して評価される式。この式の出力は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーのマッピング</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在有効ではありません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation#reconnect" class="xref page">「Reconnect (再接続)」</a>​、​<a href="https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation#reconnect" class="xref page">「Reconnect Forever (繰り返し再接続)」</a>​、および​<a href="#configuring-reconnection-strategy">XML での再接続戦略の設定</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#configure-load-static-resource)Load Static Resource の設定

この静的リソースにより、HTTP で使用する静的コンテンツが提供されます。要求パスはリソースの検索に使用されます。

Anypoint Code Builder UI で HTTP ​**Load static resource**​ の属性を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Load static resource\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Resource base path (リソースベースパス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテンツを提供するリソースのベースパス (例えば、​<code>/Users/maxthemule/</code>​ リソース)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default file (デフォルトファイル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ディレクトリが指定されたときに提供するデフォルトファイル。デフォルトは ​<code>index.html</code>​ です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes (属性)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Authorization ヘッダーを確認するための HTTP Listener ソースで定義された HTTP 要求属性。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>
3. **\[Advanced (詳細)\]**​ タブを選択して、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output MIME type (出力 MIME タイプ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで出力されるペイロードの MIME タイプ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リーダープロパティのキー-値ペアが出力 MIME 属性に追加されます。複数のキーと値のペアが許可されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output encoding (出力エンコード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで出力されるペイロードのエンコード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーのマッピング</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在有効ではありません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

## [](#xml-の例)XML の例

### [](#configuring-reconnection-strategy)XML での再接続戦略の設定

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$acb-xml-examples.adoc\[\]

### [](#configuring-streaming-strategy)XML でのストリーミング戦略の設定

ストリーミング戦略を使用して、Mule によるストリームの処理方法を設定できます。

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$acb-xml-examples.adoc\[\]

## [](#testing-http-listener-connection)HTTP リスナー接続のテスト

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#新しい設定-xml-ファイルの作成)新しい設定 XML ファイルの作成

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#関連情報)関連情報

Unresolved include directive in modules/ROOT/pages/http-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\] \* [HTTP Connector リファレンス](https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation) \* [ストリーミング戦略の設定](https://docs.mulesoft.com/mule-runtime/latest/streaming-about)