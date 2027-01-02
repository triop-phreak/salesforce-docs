---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c77a3ce6a3fcc9becfbe13d06924e2565b876416a92234b5bbcc005194612610
title: Oracle PeopleSoft Connector 3.1 リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/peoplesoft-connector/latest/peoplesoft-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/peoplesoft-connector/latest/peoplesoft-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 743380ed8ae3aa2166fcff2fa417f0a3bcb7ef6ebe9726eccf24a4adc0c072cc
description: MuleSoft Documentation Site
products:
  - Oracle PeopleSoft Connector
release: "3.1"
latest: true
---
# Oracle PeopleSoft Connector 3.1 リファレンス

Oracle PeopleSoft 用 Anypoint Connector (PeopleSoft Connector) を使用すると、すべての PeopleSoft モジュールにリアルタイムに接続して、コンポーネントインターフェースと呼ばれる共通のインテグレーションインターフェースを使用してクエリや更新を実行できます。

リリースノート: [Oracle PeopleSoft Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/peoplesoft-connector-release-notes-mule-4)

## [](#デフォルト設定)デフォルト設定

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Name (名前)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定の名前。コネクタはこの名前の設定を参照します。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection (接続)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定に指定できる接続種別。</p>
</div>
<div class="paragraph">
<p>型: Connection (接続)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enable Edit History Items (履歴項目編集の有効化)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: Boolean (ブール)<br>
デフォルト: false<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enable Get History Items (履歴項目取得の有効化)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: Boolean (ブール)<br>
デフォルト: false<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enable Interactive Mode (対話型モードの有効化)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: Boolean (ブール)<br>
デフォルト: false<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>変換用の日付形式。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コネクタで DateTime 値を PeopleSoft 形式に変換するための形式。デフォルトでは、コネクタは ​<code>MM/dd/yyyy K:mm:ssa</code>​ を使用します。​<code>MM</code>​ は月、​<code>dd</code>​ は日、​<code>yyyy</code>​ は暦年、​<code>K</code>​ は時、​<code>mm</code>​ は分、​<code>ss</code>​ は秒、​<code>a</code>​ は AM または PM です。この形式は、Peoplesoft インスタンスによって異なります。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: <code>MM/dd/yyyy K:mm:ssa</code><br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Expiration Policy (有効期限ポリシー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Runtime で期限切れに相当するとみなされます。これは、インスタンスが有効期限の対象となった瞬間にプラットフォームでそのインスタンスが期限切れになるということではありません。必要に応じて、Runtime がインスタンスをパージします。</p>
</div>
<div class="paragraph">
<p>型: ExpirationPolicy<br>
デフォルト: false<br>
必須: いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#接続種別)接続種別

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Application Server (アプリケーションサーバー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Username (ユーザー名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Password (パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Domain Connection Password (ドメイン接続パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Component Interface List (コンポーネントインターフェースリスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: Array of String (文字列の配列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reconnection (再接続)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイメントが失敗します。</p>
</div>
<div class="paragraph">
<p>型: Reconnection (再接続)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#操作)操作

- [Invoke Operation](#invokeoperation)
- [Update User Profile ID Type](#updateuserprofile)

## [](#invokeoperation)Invoke Operation

`<peoplesoft:invoke-operation>`

選択した型に応じて、PeopleSoft 操作を呼び出します。DataSense は、設計時および実行時にシステム内のエンティティの構造を検出し、その構造を使用して、選択された型の操作を実行します。これは、Find (検索)、Get (取得)、Create (作成) などによって異なります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration (設定)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Content (コンテンツ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作で使用するパラメーターを含むマップ。</p>
</div>
<div class="paragraph">
<p>型: Binary (バイナリ)<br>
デフォルト: #[payload]<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Streaming Strategy (ストリーミング戦略)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>反復可能ストリームを使用すべきかどうか、およびその動作を設定します。</p>
</div>
<div class="paragraph">
<p>型: 次のいずれか</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="#repeatable-in-memory-stream">Repeatable In-Memory Stream (反復可能なメモリ内ストリーム)</a>​</p>
</li>
<li>
<p><a href="#repeatable-file-store-stream">Repeatable File Store Stream (反復可能なファイルストアストリーム)</a>​</p>
</li>
<li>
<p>non-repeatable-stream</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>デフォルト: #[payload]<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Component Name (コンポーネント名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Target Variable (対象変数)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力が配置される変数の名前。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Target Value (対象値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力に対して評価する式。その式の結果は対象変数に保存されます。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: #[payload]<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reconnection Strategy (再接続戦略)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続エラーが発生した場合の再試行戦略。</p>
</div>
<div class="paragraph">
<p>型: 次のいずれか</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#invoke-の出力)Invoke の出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#次の設定の場合)次の設定の場合

- デフォルト設定

#### [](#スロー)スロー

- PEOPLESOFT:CONNECTIVITY
- PEOPLESOFT:INVALID\_COMPONENT\_INTERFACE
- PEOPLESOFT:INVALID\_COMPONENT\_INTERFACE\_ID
- PEOPLESOFT:INVALID\_OPERATION\_PARAMETER
- PEOPLESOFT:MAPPING\_EXCEPTION
- PEOPLESOFT:NO\_METADATA
- PEOPLESOFT:REQUEST\_FAILED
- PEOPLESOFT:RETRY\_EXHAUSTED
- PEOPLESOFT:STRING\_TO\_DATE\_PARSE\_ERROR
- PEOPLESOFT:UNKNOWN

## [](#updateuserprofile)Update User Profile ID Type

`<peoplesoft:update-user-profile-id-type>`

USER\_PROFILE​ レコードの ID 種別を変更し、属性に割り当てます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration (設定)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>User Id (ユーザー ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新するレコードの UserID。</p>
</div>
<div class="paragraph">
<p>型: String (文字列)<br>
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Id Types (ID 種別)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>割り当てる新しい ID 種別のリスト。</p>
</div>
<div class="paragraph">
<p>型: Array of IDType (IDType の配列)
デフォルト: なし<br>
必須: はい</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-2)次の設定の場合

- デフォルト設定

### [](#スロー-2)スロー

- PEOPLESOFT:CONNECTIVITY
- PEOPLESOFT:INVALID\_COMPONENT\_INTERFACE
- PEOPLESOFT:INVALID\_COMPONENT\_INTERFACE\_ID
- PEOPLESOFT:INVALID\_OPERATION\_PARAMETER
- PEOPLESOFT:MAPPING\_EXCEPTION
- PEOPLESOFT:NO\_METADATA
- PEOPLESOFT:REQUEST\_FAILED
- PEOPLESOFT:RETRY\_EXHAUSTED
- PEOPLESOFT:STRING\_TO\_DATE\_PARSE\_ERROR
- PEOPLESOFT:UNKNOWN

## [](#型)型

### [](#reconnection-再接続)Reconnection (再接続)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fails Deployment (デプロイメントに失敗)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイメントが失敗します。</p>
</div>
<div class="paragraph">
<p>型: Boolean (ブール)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reconnection Strategy (再接続戦略)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する再接続戦略。</p>
</div>
<div class="paragraph">
<p>型: 次のいずれか</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="#reconnect">Reconnect (再接続)</a>​</p>
</li>
<li>
<p><a href="#reconnect-forever">Reconnect Forever (繰り返し再接続)</a>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>blocking (ブロック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false の場合、再接続戦略が個別の非ブロックスレッドで実行されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>blocking (ブロック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false の場合、再接続戦略が個別の非ブロックスレッドで実行されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ExpirationPolicy)Expiration Policy (有効期限ポリシー)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max Idle Time (最大アイドル時間)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効期限の対象とみなされるまで、動的設定インスタンスがアイドル状態を維持できる最大時間のスカラー時間値。</p>
</div>
<div class="paragraph">
<p>型: Number (数値)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Time Unit (時間単位)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>maxIdleTime 属性の時間単位。</p>
</div>
<div class="paragraph">
<p>可能な値:</p>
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
</div>
<div class="paragraph">
<p>型: Enumeration (列挙)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-in-memory-stream)Repeatable In-Memory Stream (反復可能なメモリ内ストリーム)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Initial Buffer Size (初期バッファサイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリームをコンシュームし、ランダムアクセスを提供するために割り当てられるメモリ量。ストリームに含まれているデータがこのバッファに適合できる量を超えている場合、bufferSizeIncrement 属性に従ってバッファが拡張され、上限は maxInMemorySize となります。</p>
</div>
<div class="paragraph">
<p>型: Number (数値)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Buffer Size Increment (バッファサイズ増分)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バッファサイズが初期サイズを超えた場合に、どれだけ拡張するか。値を 0 以下に設定すると、バッファが拡張されません。つまり、バッファがフルになると、​STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。</p>
</div>
<div class="paragraph">
<p>型: Number (数値)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max Buffer Size (最大バッファサイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するメモリの最大量。これを超えると、​STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。0 以下の値は無制限を意味します。</p>
</div>
<div class="paragraph">
<p>型: Number (数値)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Buffer Unit (バッファ単位)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>maxInMemorySize で表される単位。</p>
</div>
<div class="paragraph">
<p>可能な値:</p>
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
</div>
<div class="paragraph">
<p>型: Enumeration (列挙)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-file-store-stream)Repeatable File Store Stream (反復可能なファイルストアストリーム)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max In Memory Size (最大メモリ内サイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>データをメモリ内に保持するためにストリームで使用する最大メモリを定義します。これを超えると、ディスクへのコンテンツのバッファが開始されます。</p>
</div>
<div class="paragraph">
<p>型: Number (数値)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Buffer Unit (バッファ単位)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>maxInMemorySize で表される単位。</p>
</div>
<div class="paragraph">
<p>可能な値:</p>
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
</div>
<div class="paragraph">
<p>型: Enumeration (列挙)<br>
デフォルト: なし<br>
必須: いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)