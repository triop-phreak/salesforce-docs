---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65e39325b478dd13a9849cc34dcf4b4be70b0c428d856b4494a831e3bca79789
title: IMAP Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/imap-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/imap-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 58e49a980facca5d2b76f07977527ec045068dc6cdbbbe28921b5c4cebf16125
description: MuleSoft Documentation Site
products:
  - IMAP Connector
release: 0.3.9
latest: true
---
# IMAP Connector

IMAP Connector は、Mule アプリケーションが IMAP メールサーバーからメールを取得できるようにする IMAP トランスポートチャネルを実装します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">一方向のエクスチェンジパターンの​<strong>インバウンドエンドポイント</strong>​ (メッセージソースとも呼ばれる) としてのみ設定できます。</td></tr></tbody></table>

IMAP は、オンラインモードとオフラインモードの両方をサポートしている点を除き、POP3 と似ていますが、たとえば、IMAP ユーザーは明示的に削除するまでメールメッセージを IMAP サーバーに残すことができます。POP3 と同様に、IMAP ではメールを送信できません。そのため、SMTP アウトバウンドエンドポイントを使用する必要があります。

安全なトランスポートチャネル (TLS または SSL) を確保するために、IMAPS プロトコルを指定できます。

## [](#このコネクタのインストール方法)このコネクタのインストール方法

1. Anypoint Studio で、Studio タスクバーの Exchange アイコンをクリックします。
2. Anypoint Exchange で \[Login (ログイン)\] をクリックします。
3. コネクタを検索して \[Install (インストール)\] をクリックします。
4. 画面の指示に従ってコネクタをインストールします。

Studio の更新がある場合、右下隅にメッセージが表示されます。メッセージをクリックすると、更新をインストールできます。

## [](#設定)設定

IMAP エンドポイント設定は、2 つのフェーズで構成されています。

1. Mule フローを構成するプロセッサーのシーケンスの先頭に IMAP エンドポイントを配置します。フローのメッセージソースとして機能する必要があるため、他の位置に配置することはできません。また、フローで複数のトランスポートチャネルを介してメールを受信できるように、​**Composite Source**​ スコープを使用して POP3 エンドポイントと共に IMAP エンドポイントをラップすることもできます。
2. メッセージフローキャンバスの IMAP エンドポイントアイコンをダブルクリックして開くことができるプロパティエディターで、さまざまなタブの項目の値を入力して IMAP エンドポイントを設定します。

### [](#general-一般-タブ)\[General (一般)\] タブ

![imap connector general tab](/mulesoft/current/ja-jp/imap-connector/latest/_images/imap-connector-general-tab.png)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">メールを取得する IMAP サーバーの完全修飾ドメイン名 (FQDN) または IP アドレスを入力します。デフォルトは ​<strong>localhost</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMAP サーバーに接続するポート番号。IMAP のデフォルトは ​<strong>143</strong>​ で、IMAPS のデフォルトは ​<strong>993</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User (ユーザー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMAP サーバーの認証のユーザー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMAP サーバーの認証のパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connector Configuration (コネクタ設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンリストを使用して、このエンドポイントの以前に作成したコネクタ設定を選択します。このエンドポイント種別のコネクタ設定を作成していない場合、このウィンドウから ​<strong>[Add (追加)]</strong>​ をクリックして作成できます。以前に作成したグローバル要素を変更するには、​<strong>[Edit (編集)]</strong>​ をクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>プロパティ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMAP サーバーのキー、値、値参照を入力します。</p></td>
</tr>
</tbody>
</table>

### [](#advanced-詳細-タブ)\[Advanced (詳細)\] タブ

![IMAP Connector の \[Advanced (詳細)\] タブ](_images/imap-connector-advanced-tab.png)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">メールを取得する IMAP サーバーの URL を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Response Timeout (応答タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントで IMAP サーバーからの応答を待機する時間 (ミリ秒) を指定します。デフォルトは ​<strong>10000</strong>​ ミリ秒です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Encoding (エンコード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンリストから、メッセージデータに使用する文字セット。(UTF-8 など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Disable Transport Transformer (トランスポートトランスフォーマーを無効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントのデフォルトの応答トランスポートを使用​<strong><em>しない</em></strong>​場合は、このチェックボックスをオンにします。</p></td>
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

### [](#reconnection-再接続-タブ)\[Reconnection (再接続)\] タブ

エンドポイントへのアクセスを再試行するための再接続およびカスタムロジックを設定します。

![\[security (セキュリティ)\] タブ](_images/imap-connector-reconnection-tab.png)

### [](#transformers-トランスフォーマー-タブ)\[Transformers (トランスフォーマー)\] タブ

![Studio-imap-trans](/mulesoft/current/ja-jp/imap-connector/latest/_images/imap-connector-transformers-tab.png)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Transformer References (要求トランスフォーマー参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートに送信される前に要求に適用する同期トランスフォーマーのリストを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Response Transformer References (応答トランスフォーマー参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートから返される前に応答に適用する同期トランスフォーマーのリストを入力します。</p></td>
</tr>
</tbody>
</table>

### [](#security-セキュリティ-タブ)\[Security (セキュリティ)\] タブ

![studio-imap-sec](/mulesoft/current/ja-jp/imap-connector/latest/_images/imap-connector-security-tab.png)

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>IMAPS</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMAPS を有効にする場合は、このチェックボックスをオンにします。メッセージは、Secure Socket Layer を介して送信されます。デフォルトでは、[IMAPS] は​<strong>オフ</strong>​になっています。</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- XML エディターを使用した IMAP エンドポイントのプロパティの設定についての詳細は、​[「IMAP Transport Reference (IMAP トランスポートリファレンス)」](#3.9@mule-runtime::imap-transport-reference.adoc)​を参照してください。
- [Exchange の IMAP Connector](https://www.mulesoft.com/exchange/68ef9520-24e9-4cf2-b2f5-620025690913/imaps-connector)