---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae09335495ee5dabdf608d51fb1444b14544d77b8907ebfe56cf892d24914629
title: Box Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/box-connector/4.0/box-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0fe00e2f13687043c4189c61a052530c50bbdb601c63796f8cc425efc2a5f58
description: MuleSoft Documentation Site
products:
  - Box Connector
release: "4.0"
latest: false
---
# Box Studio 設定

このコネクタを Anypoint Studio で使用するには、まず Exchange からダウンロードしてからアプリケーション用に設定します。

Anypoint Studio でコネクタを設定する

1. プロジェクトにコネクタを追加します。
2. コネクタを設定します。
3. コネクタの入力元を設定します。

## [](#studio-プロジェクトへのコネクタの追加)Studio プロジェクトへのコネクタの追加

Anypoint Studio には、Studio プロジェクトにコネクタを追加する 2 つの方法があります。Studio タスクバーの Exchange ボタンから追加するか、\[Mule Palette (Mule パレット)\] ビューから追加します。

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「Box」を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「Box」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#コネクタの設定)コネクタの設定

Mule アプリケーションで Box Connector を使用するには、アプリケーションで必要とされる数の Box Connector で使用可能なグローバル Box 設定要素を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clientId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントアプリケーションの登録時に認証サーバーにより割り当てられたクライアント識別子。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clientSecret</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントアプリケーションのクライアントシークレット。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>host</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Box がその API を公開しているホスト。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>port</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Box サービスが受信要求をリスンしているポート。デフォルト: 443</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>basePath</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Box サービスのベース URI のベースパス。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>protocol</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Box サービスが従うプロトコル。デフォルト: <code>HTTPS</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>localCallbackPath</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルコールバックパス。デフォルト: /callback</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>localCallbackConfig</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカル認証 URL の設定で使用する HTTP リスナー設定。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>externalCallbackUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアントアプリケーション内で設定されるリダイレクト URL。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>localAuthorizationUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>OAuth2</code>​ ダンスの開始で使用するローカル認証 URL。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>authorizationUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証コードを要求するための認証 URL。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>accessTokenUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクセストークンを要求するためのアクセストークン URL。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#入力元の設定)入力元の設定

Box Connector のコネクタ操作、​**HTTP リスナー**​、​**スケジューラー**​などのコネクタの入力元を設定します。 コネクタの次の操作を Studio キャンバスの ​**\[Source (接続元)\]**​ 領域に配置できます。

**Configuration Name (設定名)**​: Box Connector のグローバル要素の設定名。

**Host (ホスト):**​ Box がその API を公開しているホスト。

**Port (ポート):**​ Box サービスが受信要求をリスンしているポート。

**Base Path (ベースパス):**​ Box サービスのベース URI のベースパス。

**Protocol (プロトコル):**​ Box サービスが従うプロトコル。

**Client Id (クライアント ID):**​ クライアントアプリケーションの登録時に認証サーバーにより割り当てられたクライアント識別子。

**Client Secret (クライアントシークレット):**​ クライアントアプリケーションのクライアントシークレット。

**Local Callback Path (ローカルコールバックパス):**​ ローカルコールバックパス。

**Local Callback Config (ローカルコールバック設定):**​ ローカル認証 URL の設定で使用する HTTP リスナーの設定。

**External Callback Url (外部コールバック URL):**​ クライアントアプリケーション内で設定されるリダイレクト URL。

**Local Authorization Url (ローカル認証 URL):**​ ​`OAuth2`​ ダンスの開始で使用するローカル認証 URL。

**Authorization Url (認証 URL):**​ 認証コードを要求するための認証 URL。

**Access Token Url (アクセストークン URL):**​ アクセストークンを要求するためのアクセストークン URL。

## [](#次のステップ)次のステップ

Studio で使用するコネクタを設定したら、​[「追加設定情報」](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-config-topics)​トピックで詳細な設定手順を参照してください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)