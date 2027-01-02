---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f292e4d40bca200c35a94970ecfacd1d0bb8e4b58cead63c9b452ecdc34efd4c
title: POP3 Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/pop3-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/pop3-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5100c3786672540b08f7647d091c40169ff28418ca87abe793e2ab4ef4c8bb07
description: MuleSoft Documentation Site
products:
  - POP3 Connector
release: 0.3.9
latest: true
---
# POP3 Connector

POP3 Connector では、Mule アプリケーションによる POP3 メールサーバーからのメールの取得を可能にするトランスポートチャネルが実装されています。 このコネクタはインバウンドエンドポイントとして、つまり一方向のエクスチェンジパターンを持つメッセージソースとしてのみ設定できます。

POP3 は IMAP に似ていますが、IMAP がオンラインモードとオフラインモードの両方をサポートしている点のみ異なります。たとえば、IMAP ユーザーは明示的に削除するまでメールメッセージを IMAP サーバーに残すことができます。IMAP と同様、POP3 ではメールを送信できません。そのため、SMTP アウトバウンドエンドポイントを実装する必要があります。

セキュアなトランスポートチャネル (TLS または SSL) では、\[Security (セキュリティ)\] タブで POP3S プロトコルを指定できます。

## [](#このコネクタのインストール方法)このコネクタのインストール方法

1. Anypoint Studio で、Studio タスクバーの Exchange アイコンをクリックします。
2. Anypoint Exchange で \[Login (ログイン)\] をクリックします。
3. コネクタを検索して \[Install (インストール)\] をクリックします。
4. 画面の指示に従ってコネクタをインストールします。

Studio の更新がある場合、右下隅にメッセージが表示されます。メッセージをクリックすると、更新をインストールできます。

## [](#configuration-設定)Configuration (設定)

POP3 エンドポイントの設定は 2 つのフェーズで構成されます。

1. POP3 Connector を、Mule フローを構成するプロセッサーのシーケンスの先頭に配置します。フローのメッセージソースとして機能する必要があるため、他の位置に配置することはできません。(フローで複数のトランスポートチャネルを通じてメールを受信できるように、​**Composite Source**​ スコープを使用して IMAP エンドポイントと一緒に POP3 エンドポイントをラップすることもできます)。
2. プロパティエディターのさまざまなタブの項目の値を指定して POP3 Connector を設定します。プロパティエディターは、\[Message Flow (メッセージフロー)\] キャンバスで POP3 エンドポイントアイコンをダブルクリックして開きます。

**\[POP3\]**​ ペインには次のタブが含まれます。

### [](#general-一般-タブ)\[General (一般)\] タブ

![Pop3General](/mulesoft/current/ja-jp/pop3-connector/latest/_images/pop3general.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Display Name (表示名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトは汎用エンドポイント名です。フローのエンドポイントの特定の役割が反映されるように ​<code>Incoming Email</code>​ などの表示名に変更します。表示名は英数字にする必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host (ホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メールを取得する POP3 サーバーの完全修飾ドメイン名 (FQDN) または IP アドレスを入力します。デフォルトは ​<strong>localhost</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">POP3 サーバーに接続するポート番号。POP3 のデフォルトは ​<strong>110</strong>​、POP3S のデフォルトは ​<strong>995</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User (ユーザー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーでの認証用のユーザー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーでの認証用のパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connector Configuration (コネクタ設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンリストを使用して、このエンドポイント用に以前に設定されたコネクタ設定を選択します。このエンドポイントの種別用のコネクタ設定を作成していない場合、このウィンドウから ​<strong>[Add (追加)]</strong>​ をクリックして作成できます。 以前に作成したグローバル要素を変更するには、​<strong>[Edit (編集)]</strong>​ をクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>プロパティ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能な POP3 サーバープロパティを指定します。</p></td>
</tr>
</tbody>
</table>

### [](#advanced-詳細-タブ)\[Advanced (詳細)\] タブ

![Pop3Advanced](/mulesoft/current/ja-jp/pop3-connector/latest/_images/pop3advanced.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Address (住所)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メールを取得する POP3 サーバーの URL を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Response Timeout (応答タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントが POP3 サーバーからの応答を待機する時間 (ミリ秒) を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding (エンコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンリストから、メッセージデータに使用する文字セット。(UTF-8 など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Disable Transport Transformer (トランスポートトランスフォーマーを無効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントのデフォルトの応答トランスポートを​<em>使用しない</em>​場合、このボックスをオンにします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MIME Type (MIME タイプ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンリストから、このエンドポイントでサポートされる形式の 1 つを選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connector Endpoint (コネクタエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンリストを使用して、以前に設定されたグローバルエンドポイントテンプレートを選択します (存在する場合)。このエンドポイントの種別用のグローバル要素を作成していない場合、​<strong>[Add (追加)]</strong>​ をクリックして、表示されるペインの項目に入力します。以前に作成したグローバル要素を変更するには、​<strong>[Edit (編集)]</strong>​ をクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Enable default events tracking (デフォルトイベント追跡を有効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントのデフォルト​<a href="#3.9@mule-runtime::business-events.adoc" class="xref unresolved">ビジネスイベント</a>​追跡を有効にします。</p></td>
</tr>
</tbody>
</table>

### [](#transformers-トランスフォーマー-タブ)\[Transformers (トランスフォーマー)\] タブ

![Pop3Transformers](/mulesoft/current/ja-jp/pop3-connector/latest/_images/pop3transformers.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Transformers (グローバルトランスフォーマー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートに要求を送信する前に要求に適用する同期トランスフォーマーのリストを入力します。</p></td>
</tr>
</tbody>
</table>

### [](#セキュリティ)セキュリティ

![Pop3Security](/mulesoft/current/ja-jp/pop3-connector/latest/_images/pop3security.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Enable POP3S (POP3S の有効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このボックスをオンにすると、このエンドポイントの POP3S セキュリティが有効になります。デフォルトでは、POP3S は無効になっています。</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- XML エディターを使用して POP3 エンドポイントのプロパティの設定ついての詳細は、​[「POP3 トランスポートリファレンス」](#3.9@mule-runtime::pop3-transport-reference.adoc)​を参照してください。
- [Exchange の POP3 Connector](https://www.mulesoft.com/exchange/68ef9520-24e9-4cf2-b2f5-620025690913/pop3s-connector/)