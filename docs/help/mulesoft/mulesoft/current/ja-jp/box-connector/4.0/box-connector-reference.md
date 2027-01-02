---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08282fa79637e497471ca881c86a3133127ed807bcbaa5ae9771381a6677c155
title: Box Connector リファレンス 4.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/box-connector/4.0/box-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a92c82fb44f86d5da873312827b60b2aa6f91f5743470ffa6d9427455cc178ae
description: MuleSoft Documentation Site
products:
  - Box Connector
release: "4.0"
latest: false
---
# Box Connector リファレンス 4.0

Box 用 Anypoint Connector (Box Connector) では、独自のアプリケーションで使用する安全なコンテンツ管理およびコンテンツ操作機能が Box コンテンツ API に提供されます。このコネクタは RESTful であることを目指しており、Box Web インターフェースからの使い慣れた主なリソースを中心にして整理されています。

リリースノート: [Box Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/box-connector-release-notes-mule-4)

## [](#config)設定

### [](#パラメーター)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">この設定の名前。コネクタはこの名前の設定を参照します。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Connection (接続)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<a href="#config_connection">Connection (接続)</a></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">この設定に指定する接続種別。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">host (ホスト)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API をコンシュームするためのホスト。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">api.box.com</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">port (ポート)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API をコンシュームするためのポート。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">443</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">basePath</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API をコンシュームするためのベースパス。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">/2.0</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">protocol (プロトコル)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API をコンシュームするためのプロトコル。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Response timeout (応答タイムアウト)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">要求要素が HTTP 応答を待機中のフローの実行をブロックする最大時間 (ミリ秒)。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">10000</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">clientId</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">OAuth2 のクライアント ID。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">clientSecret</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">OAuth2 のクライアントシークレット。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">localCallbackPath</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ローカルコールバックエンドポイントを自動生成するためのパス。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">/callback</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">localCallbackConfig</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">コールバックエンドポイントを公開するための HTTP リスナー設定名。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">cloudhub_http</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">externalCallbackUrl</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">OAuth ダンスログイン後のリダイレクト用の URL。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<code>http://my-app.cloudhub.io/callback</code>​</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">localAuthorizationUrl</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">OAuth ダンスを開始するエンドポイントを自動生成するためのローカル URL。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<code>http://localhost:8081/authorize</code>​</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">authorizationUrl</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API をコンシュームするための認証 URL。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<code>https://account.box.com/api/oauth2/authorize</code>​</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">accessTokenUrl</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API をコンシュームするためのトークン URL。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<code>https://api.box.com/oauth2/token</code>​</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Expiration Policy (有効期限ポリシー)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>​<a href="#ExpirationPolicy">Expiration Policy (有効期限ポリシー)</a>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。インスタンスが期限切れとみなされた瞬間にインスタンスが期限切れになるという意味ではありません。必要に応じて、インスタンスがパージされます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#接続種別)接続種別

##### [](#config_connection)Connection (接続)

#### [](#関連操作)関連操作

- [Copy File](#copy-file)​
- [Copy Folder](#copy-folder)​
- [Create Collaboration](#create-collaboration)​
- [Create Comment](#create-comment)​
- [Create Folder](#create-folder)​
- [Create Group](#create-group)​
- [Create Group Membership](#create-group-membership)​
- [Create Task](#create-task)​
- [Create Task Assignment](#create-task-assignment)​
- [Create User](#create-user)​
- [Delete Collaboration](#delete-collaboration)​
- [Delete Comment](#delete-comment)​
- [Delete File](#delete-file)​
- [Delete File Version](#delete-file-version)​
- [Delete Folder](#delete-folder)​
- [Delete Group](#delete-group)​
- [Delete Group Membership](#delete-group-membership)​
- [Delete Task](#delete-task)​
- [Delete Task Assignment](#delete-task-assignment)​
- [Delete Trashed File](#delete-trashed-file)​
- [Delete Trashed Folder](#delete-trashed-folder)​
- [Delete User](#delete-user)​
- [Get Collaboration](#get-collaboration)​
- [Get Comment](#get-comment)​
- [Get Enterprise Groups](#get-enterprise-groups)​
- [Get Enterprise Users](#get-enterprise-users)​
- [Get File](#get-file)​
- [Get File Comments](#get-file-comments)​
- [Get File Content](#get-file-content)​
- [Get File Tasks](#get-file-tasks)​
- [Get File Thumbnail](#get-file-thumbnail)​
- [Get File Versions](#get-file-versions)​
- [Get Folder](#get-folder)​
- [Get Folder Collaborations](#get-folder-collaborations)​
- [Get Folder Items](#get-folder-items)​
- [Get Group](#get-group)​
- [Get Group Membership](#get-group-membership)​
- [Get Group Memberships](#get-group-memberships)​
- [Get Pending Collaborations](#get-pending-collaborations)​
- [Get Task](#get-task)​
- [Get Task Assignment](#get-task-assignment)​
- [Get Task Assignments](#get-task-assignments)​
- [Get Trashed File](#get-trashed-file)​
- [Get Trashed Folder](#get-trashed-folder)​
- [Get Trashed Items](#get-trashed-items)​
- [Get User](#get-user)​
- [Get User Group Membership](#get-user-group-membership)​
- [Promote File Version](#promote-file-version)​
- [Restore Trashed File](#restore-trashed-file)​
- [Restore Trashed Folder](#restore-trashed-folder)​
- [Search](#search)​
- [Update Collaboration](#update-collaboration)​
- [Update Comment](#update-comment)​
- [Update File Info](#update-file-info)​
- [Update Folder](#update-folder)​
- [Update Group Membership](#update-group-membership)​
- [Update Task](#update-task)​
- [Update Task Assignment](#update-task-assignment)​
- [Update User](#update-user)​
- [Update User Folder](#update-user-folder)​

## [](#操作)操作

### [](#copy-file)Copy File

`<box-connector:copy-file>`

#### [](#パラメーター-2)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Copy File Request Data (Copy File 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定)設定。

- [設定](#config)​

#### [](#スロー)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#copy-folder)Copy Folder

`<box-connector:copy-folder>`

#### [](#パラメーター-3)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Copy Folder Request Data (Copy Folder 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-2)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-2)設定。

- [設定](#config)​

#### [](#スロー-2)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-collaboration)Create Collaboration

`<box-connector:create-collaboration>`

#### [](#パラメーター-4)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Collaboration Request Data (Create Collaboration 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力に対して評価される式。その式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-3)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-3)設定。

- [設定](#config)​

#### [](#スロー-3)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-comment)Create Comment

`<box-connector:create-comment>`

#### [](#パラメーター-5)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Comment Request Data (Create Comment 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-4)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-4)設定。

- [設定](#config)​

#### [](#スロー-4)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-folder)Create Folder

`<box-connector:create-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Folder Request Data (Create Folder 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-5)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-5)設定。

- [設定](#config)​

#### [](#スロー-5)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-group)Create Group

`<box-connector:create-group>`

#### [](#パラメーター-7)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Group Request Data (Create Group 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-6)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-6)設定。

- [設定](#config)​

#### [](#スロー-6)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-group-membership)Create Group Membership

`<box-connector:create-group-membership>`

#### [](#パラメーター-8)パラメーター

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Group Membership Request Data (Create Group Membership 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。この式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-7)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-7)設定。

- [設定](#config)​

#### [](#スロー-7)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-task)Create Task

`<box-connector:create-task>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Task Request Data (Create Task 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-8)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-8)設定。

- [設定](#config)​

#### [](#スロー-8)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-task-assignment)Create Task Assignment

`<box-connector:create-task-assignment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create Task Assignment Request Data (Create Task Assignment 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-9)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-9)設定。

- [設定](#config)​

#### [](#スロー-9)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#create-user)Create User

`<box-connector:create-user>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Create User Request Data (Create User 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-10)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-10)設定。

- [設定](#config)​

#### [](#スロー-10)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-collaboration)Delete Collaboration

`<box-connector:delete-collaboration>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Collab Id (コラボレーション ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-11)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-11)設定。

- [設定](#config)​

#### [](#スロー-11)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-comment)Delete Comment

`<box-connector:delete-comment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Comment Id (コメント ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-12)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-12)設定。

- [設定](#config)​

#### [](#スロー-12)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-file)Delete File

`<box-connector:delete-file>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">If Match (一致する場合)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ファイルの etag。これはファイルオブジェクトの「etag」項目に含まれます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-13)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-13)設定。

- [設定](#config)​

#### [](#スロー-13)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-file-version)Delete File Version

`<box-connector:delete-file-version>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Version Id (バージョン ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">If Match (一致する場合)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ファイルの etag。これはファイルオブジェクトの「etag」項目に含まれます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-14)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-14)設定。

- [設定](#config)​

#### [](#スロー-14)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-folder)Delete Folder

`<box-connector:delete-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Recursive (再帰)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">If Match (一致する場合)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">これはフォルダーオブジェクトの「etag」項目に含まれます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-15)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-15)設定。

- [設定](#config)​

#### [](#スロー-15)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-group)Delete Group

`<box-connector:delete-group>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Group Id (グループ ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-16)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-16)設定。

- [設定](#config)​

#### [](#スロー-16)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-group-membership)Delete Group Membership

`<box-connector:delete-group-membership>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Group Membership Id (グループメンバーシップ ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-17)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-17)設定。

- [設定](#config)​

#### [](#スロー-17)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-task)Delete Task

`<box-connector:delete-task>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Id (タスク ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-18)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-18)設定。

- [設定](#config)​

#### [](#スロー-18)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-task-assignment)Delete Task Assignment

`<box-connector:delete-task-assignment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Assignment Id (タスク割り当て ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-19)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-19)設定。

- [設定](#config)​

#### [](#スロー-19)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-trashed-file)Delete Trashed File

`<box-connector:delete-trashed-file>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-20)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-20)設定。

- [設定](#config)​

#### [](#スロー-20)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-trashed-folder)Delete Trashed Folder

`<box-connector:delete-trashed-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-21)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-21)設定。

- [設定](#config)​

#### [](#スロー-21)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#delete-user)Delete User

`<box-connector:delete-user>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Notify (通知)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Force (強制)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">User Id (ユーザー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-22)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-22)設定。

- [設定](#config)​

#### [](#スロー-22)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-collaboration)Get Collaboration

`<box-connector:get-collaboration>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Status (状況)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>pending (待機中)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">「pending」 (待機中) である必要があります。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Collab Id (コラボレーション ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-23)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-23)設定。

- [設定](#config)​

#### [](#スロー-23)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-comment)Get Comment

`<box-connector:get-comment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Comment Id (コメント ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-24)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-24)設定。

- [設定](#config)​

#### [](#スロー-24)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-enterprise-groups)Get Enterprise Groups

`<box-connector:get-enterprise-groups>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ページに返す項目の最大数。デフォルトは 100、最大は 1,000 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置の項目。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-25)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-25)設定。

- [設定](#config)​

#### [](#スロー-25)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-enterprise-users)Get Enterprise Users

`<box-connector:get-enterprise-users>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Filter Term (検索語)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">名前またはログインのいずれかで filter_term で始まるユーザーのみに結果を絞り込むために使用する文字列。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">返すレコードの数。デフォルトは 100、最大は 1,000 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">開始位置のレコード。デフォルトは 0 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">User Type (ユーザー種別)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>all (すべて)</p>
</li>
<li>
<p>external (外部)</p>
</li>
<li>
<p>managed (管理対象)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">検索の対象であるユーザーの種別。有効な値は all (すべて)、external (外部)、managed (管理対象) です。  指定しない場合、デフォルト動作の managed (管理対象) のみになります。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-26)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-26)設定。

- [設定](#config)​

#### [](#スロー-26)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-file)Get File

`<box-connector:get-file>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-27)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-27)設定。

- [設定](#config)​

#### [](#スロー-27)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-file-comments)Get File Comments

`<box-connector:get-file-comments>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-28)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-28)設定。

- [設定](#config)​

#### [](#スロー-28)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-file-content)Get File Content

`<box-connector:get-file-content>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Version (バージョン)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ダウンロードするこのファイルの ID 固有のバージョン。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Range (範囲)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">バイト単位の範囲値。形式は bytes={start_range}-{end_range} である必要があります。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Box Api</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">この項目の共有リンク。形式は shared_link=​SHARED_LINK​ である必要があります。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-29)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>Type (型)</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-29)設定。

- [設定](#config)​

#### [](#スロー-29)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-file-tasks)Get File Tasks

`<box-connector:get-file-tasks>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-30)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-30)設定。

- [設定](#config)​

#### [](#スロー-30)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-file-thumbnail)Get File Thumbnail

`<box-connector:get-file-thumbnail>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Min Height (最小高さ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">サムネイルの最小高さ。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Min Width (最小幅)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">サムネイルの最小幅。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Max Height (最大高さ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">サムネイルの最大高さ。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Max Width (最大幅)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">サムネイルの最大幅。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Extension (拡張子)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">プレビュー形式。例: png、jpg。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-31)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-31)設定。

- [設定](#config)​

#### [](#スロー-31)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-file-versions)Get File Versions

`<box-connector:get-file-versions>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-32)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-32)設定。

- [設定](#config)​

#### [](#スロー-32)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-folder)Get Folder

`<box-connector:get-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-33)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-33)設定。

- [設定](#config)​

#### [](#スロー-33)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-folder-collaborations)Get Folder Collaborations

`<box-connector:get-folder-collaborations>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ページに返す項目の最大数。デフォルトは 100、最大は 1,000 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置の項目。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-34)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-34)設定。

- [設定](#config)​

#### [](#スロー-34)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-folder-items)Get Folder Items

`<box-connector:get-folder-items>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ページに返す項目の最大数。デフォルトは 100、最大は 1,000 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置のオフセット。オフセットの値が 0 の場合、フォルダーリストの先頭から開始されます。注意: 前の応答に非表示の項目がある場合、次のオフセットは、オフセット + 制限 (返されたレコード数ではない) である必要があります。デフォルトは 0 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-35)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-35)設定。

- [設定](#config)​

#### [](#スロー-35)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-group)Get Group

`<box-connector:get-group>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Group Id (グループ ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-36)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-36)設定。

- [設定](#config)​

#### [](#スロー-36)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-group-membership)Get Group Membership

`<box-connector:get-group-membership>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Group Membership Id (グループメンバーシップ ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-37)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-37)設定。

- [設定](#config)​

#### [](#スロー-37)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-group-memberships)Get Group Memberships

`<box-connector:get-group-memberships>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ページに返す項目の最大数。デフォルトは 100、最大は 1,000 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置の項目。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Group Id (グループ ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-38)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-38)設定。

- [設定](#config)​

#### [](#スロー-38)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-pending-collaborations)Get Pending Collaborations

`<box-connector:get-pending-collaborations>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Status (状況)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>pending (待機中)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">「pending」 (待機中) である必要があります。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-39)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-39)設定。

- [設定](#config)​

#### [](#スロー-39)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-task)Get Task

`<box-connector:get-task>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Id (タスク ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-40)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-40)設定。

- [設定](#config)​

#### [](#スロー-40)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-task-assignment)Get Task Assignment

`<box-connector:get-task-assignment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Assignment Id (タスク割り当て ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-41)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-41)設定。

- [設定](#config)​

#### [](#スロー-41)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-task-assignments)Get Task Assignments

`<box-connector:get-task-assignments>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Id (タスク ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-42)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-42)設定。

- [設定](#config)​

#### [](#スロー-42)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-trashed-file)Get Trashed File

`<box-connector:get-trashed-file>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-43)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-43)設定。

- [設定](#config)​

#### [](#スロー-43)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-trashed-folder)Get Trashed Folder

`<box-connector:get-trashed-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-44)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-44)設定。

- [設定](#config)​

#### [](#スロー-44)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-trashed-items)Get Trashed Items

`<box-connector:get-trashed-items>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">返す項目の最大数。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置の項目。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-45)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-45)設定。

- [設定](#config)​

#### [](#スロー-45)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-user)Get User

`<box-connector:get-user>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">User Id (ユーザー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-46)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-46)設定。

- [設定](#config)​

#### [](#スロー-46)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#get-user-group-membership)Get User Group Membership

`<box-connector:get-user-group-membership>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">デフォルトは値 100 です。最大は 1,000 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置の項目。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">User Id (ユーザー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-47)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-47)設定。

- [設定](#config)​

#### [](#スロー-47)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#promote-file-version)Promote File Version

`<box-connector:promote-file-version>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Promote File Version Request Data (Promote File Version 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-48)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-48)設定。

- [設定](#config)​

#### [](#スロー-48)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#restore-trashed-file)Restore Trashed File

`<box-connector:restore-trashed-file>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Restore Trashed File Request Data (Restore Trashed File 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-49)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-49)設定。

- [設定](#config)​

#### [](#スロー-49)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#restore-trashed-folder)Restore Trashed Folder

`<box-connector:restore-trashed-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Restore Trashed Folder Request Data (Restore Trashed Folder 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-50)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-50)設定。

- [設定](#config)​

#### [](#スロー-50)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#search)Search

`<box-connector:search>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Query (クエリ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">検索の対象である文字列。項目名、説明、ファイルのテキストコンテンツ、およびさまざまな項目種別の他の項目と照合できます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Scope (スコープ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">このスコープに検索を制限します。現在のユーザーのみに検索を制限する場合は user_content を、エンタープライズ全体の場合は enterprise_content を指定できます。システム管理者に対して enterprise_content スコープを有効にするには、MuleSoft にお問い合わせください。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Extensions (ファイル拡張子)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">特定のファイル拡張子 (pdf、png、doc など) に検索を制限します。1 つのファイル拡張子またはカンマ区切りの一連のファイル拡張子 (file_extension_1,file_extension_2,…​) が必要です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Created At Range (作成日の範囲)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Date (日付)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">項目が作成された日付。カンマで区切られた RFC3339 タイムスタンプ変数を使用して日付範囲 (from_date,to_date) を指定します (例: 2014-05-15T13:35:01-07:00,2014-05-17T13:35:01-07:00)。from_date, の後のカンマと ,to_date の前のカンマも受け入れられます。それぞれ、現在の日付と既知の最も早い日付が指定されます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Updated At Range (更新日の範囲)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Date (日付)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">項目が最後に更新された日付。カンマで区切られた RFC3339 変数を使用して日付範囲 (from_date,to_date) を指定します (例: 2014-05-15T13:35:01-07:00,2014-05-17T13:35:01-07:00)。from_date, の後のカンマと ,to_date の前のカンマも受け入れられます。それぞれ、現在の日付と既知の最も早い日付が指定されます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Size Range (サイズの範囲)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ファイルサイズの範囲で絞り込みます。カンマで区切られたファイルサイズ (バイト) の範囲 (lower_bound_size,upper_bound_size) を指定します。1MB は 1,000,000 バイトに相当します。lower_bound_size, の後のカンマと ,upper_bound_size の前のカンマもパラメーターとして受け入れられます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Owner User Ids (オーナーユーザー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">項目のオーナーで検索します。1 つの user_id またはカンマ区切りの一連の user_id (user_id_1,user_id_2,…​) が必要です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Ancestor Folder Ids (上位フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">特定の親フォルダーに検索を制限します。1 つの folder_id またはカンマ区切りの一連の folder_id (folder_id_1,folder_id_2,…​) が必要です。親フォルダーの結果には、サブフォルダー内の項目も含まれます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Content Types (コンテンツタイプ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Box で指定された特定のコンテンツタイプに検索を制限します。name、description、file_content、comments、または tags を指定できます。1 つの content_type またはカンマ区切りの一連の content_type (content_type_1,content_type_2,…​) が必要です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Type (種別)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>file</p>
</li>
<li>
<p>folder</p>
</li>
<li>
<p>web_link</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">検索で返す型。file、folder、または web_link を指定できます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Trash Content (ゴミ箱のコンテンツ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ゴミ箱内の検索を許可します。trashed_only または non_trashed_only を指定できます。このパラメーターなしの検索では、デフォルトの non_trashed_only になります。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Mdfilters (メタデータ検索条件)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メタデータオブジェクトの関連付けを持つファイルの特定のメタデータテンプレートを絞り込みます。検索条件は 1 つの JSON オブジェクト内に配置されます。swagger.json の定義セクションの MDFilters オブジェクトを参照してください。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Limit (制限)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">返す検索結果の数。デフォルトは 30、最大は 200 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答の開始位置の検索結果。デフォルトは 0 です。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-51)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-51)設定。

- [設定](#config)​

#### [](#スロー-51)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-collaboration)Update Collaboration

`<box-connector:update-collaboration>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update Collaboration Request Data (Update Collaboration 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Collab Id (コラボレーション ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-52)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-52)設定。

- [設定](#config)​

#### [](#スロー-52)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-comment)Update Comment

`<box-connector:update-comment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update Comment Request Data (Update Comment 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Comment Id (コメント ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-53)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-53)設定。

- [設定](#config)​

#### [](#スロー-53)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-file-info)Update File Info

`<box-connector:update-file-info>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update File Info Request Data (Update File Info 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">File Id (ファイル ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">If Match (一致する場合)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ファイルの etag を「If-Match」ヘッダーとして含めると、競合状態を回避できます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-54)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-54)設定。

- [設定](#config)​

#### [](#スロー-54)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-folder)Update Folder

`<box-connector:update-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update Folder Request Data (Update Folder 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">If Match (一致する場合)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">これはフォルダーオブジェクトの「etag」項目に含まれます。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-55)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-55)設定。

- [設定](#config)​

#### [](#スロー-55)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-group-membership)Update Group Membership

`<box-connector:update-group-membership>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update Group Membership Request Data (Update Group Membership 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Group Membership Id (グループメンバーシップ ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-56)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-56)設定。

- [設定](#config)​

#### [](#スロー-56)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-task)Update Task

`<box-connector:update-task>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update Task Request Data (Update Task 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Id (タスク ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-57)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-57)設定。

- [設定](#config)​

#### [](#スロー-57)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-task-assignment)Update Task Assignment

`<box-connector:update-task-assignment>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update Task Assignment Request Data (Update Task Assignment 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Task Assignment Id (タスク割り当て ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-58)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-58)設定。

- [設定](#config)​

#### [](#スロー-58)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-user)Update User

`<box-connector:update-user>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update User Request Data (Update User 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">User Id (ユーザー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-59)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-59)設定。

- [設定](#config)​

#### [](#スロー-59)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

### [](#update-user-folder)Update User Folder

`<box-connector:update-user-folder>`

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
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">Description</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-center valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Update User Folder Request Data (Update User Folder 要求データ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Notify (通知)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Fields (項目)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">応答に含める属性。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">User Id (ユーザー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Folder Id (フォルダー ID)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">​<strong>x</strong>​&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Request streaming mode (要求ストリーミングモード)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>NEVER</p>
</li>
<li>
<p>ALWAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-center valign-middle"><p class="tableblock">&nbsp;</p></td>
</tr>
</tbody>
</table>

#### [](#出力-60)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">​<strong>型</strong>​</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Any (任意)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#設定-60)設定。

- [設定](#config)​

#### [](#スロー-60)スロー

- BOX-CONNECTOR:TIMEOUT
- BOX-CONNECTOR:RETRY\_EXHAUSTED​
- BOX-CONNECTOR:PARSING
- BOX-CONNECTOR:FORBIDDEN
- BOX-CONNECTOR:NOT\_ACCEPTABLE​
- BOX-CONNECTOR:SERVICE\_UNAVAILABLE​
- BOX-CONNECTOR:METHOD\_NOT\_ALLOWED​
- BOX-CONNECTOR:TOO\_MANY\_REQUESTS​
- BOX-CONNECTOR:UNSUPPORTED\_MEDIA\_TYPE​
- BOX-CONNECTOR:INTERNAL\_SERVER\_ERROR​
- BOX-CONNECTOR:NOT\_FOUND​
- BOX-CONNECTOR:UNAUTHORIZED
- BOX-CONNECTOR:CONNECTIVITY
- BOX-CONNECTOR:BAD\_REQUEST​
- BOX-CONNECTOR:SECURITY

## [](#型)型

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
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Max Idle Time (最大アイドル時間)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">有効期限の対象とみなされるまで、動的設定インスタンスがアイドル状態を維持できる最大時間のスカラー時間値。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Time Unit (時間単位)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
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
<td class="tableblock halign-left valign-middle"><p class="tableblock">maxIdleTime 属性の時間単位</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)