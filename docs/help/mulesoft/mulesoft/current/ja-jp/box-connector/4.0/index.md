---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9ae0a6db847d52aa257e1a73853fb830a99e87852d81e8672d2d5da167f20ae6
title: Box Connector 4.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/box-connector/4.0/index.md
canonical_url: https://docs.mulesoft.com/jp/box-connector/4.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7a63e36f59cd704cb67e5ae85edf70dbd885c25bb79e31d5a87b8d3716c2e84d
description: MuleSoft Documentation Site
products:
  - Box Connector
release: "4.0"
latest: false
---
# Box Connector 4.0

Box は企業向けのオンラインファイル共有およびコンテンツ管理サービスです。Box 用 Anypoint Connector は、Box とサードパーティの CRM、CMS、モバイル、およびソーシャルアプリケーションとの間のデータの同期とプロセスの自動化を提供する RAML ベースのコネクタです。これは RAML ベースのコネクタであるため、REST コールを使用して Box 2.0 API のみとやりとりし、使用可能な API サービスのサブセットのみをサポートします。

## [](#始める前に)始める前に

アプリケーションを作成する前に、Box の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。 Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解しておく必要があります。

Box 2.0 API、Mule、Anypoint Connector の使用、Anypoint Studio、Mule の概念、Mule フローの要素、グローバル要素に精通している必要があります。

このコネクタを使用するには、以下が必要です。

- 開発者アカウントまたは他の有効な Box インスタンス。
- MuleSoft Enterprise ライセンスおよび不可欠なエンタイトルメント。

## [](#対象者)対象者

- 新規ユーザー  
    Mule アプリケーションを作成するには、​[「Anypoint Studio」](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-studio)​を参照してください。

[設定に関するトピック](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-config-topics)​は、Box Connector の理解を広げるのに役立ちます。

[「例」](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-examples)​トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。

- 高度なユーザー  
    [「XML と Maven のサポート」](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-xml-maven)​、​[「追加設定情報」](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-config-topics)​、および​[「例」](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-examples)​トピックを参照してください。

## [](#サポートされている操作)サポートされている操作

以下のリストは、Box Connector でサポートされるカテゴリでグループ化したサポートされる操作を示しています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">カテゴリ</th>
<th class="tableblock halign-left valign-top">サポートされている操作</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コラボレーション</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create collaboration</p>
</li>
<li>
<p>Delete collaboration</p>
</li>
<li>
<p>Get collaboration</p>
</li>
<li>
<p>Get Pending collaborations</p>
</li>
<li>
<p>Update collaboration</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コメント</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create comment</p>
</li>
<li>
<p>Delete comment</p>
</li>
<li>
<p>Get comment</p>
</li>
<li>
<p>Update comment</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Files (ファイル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Copy file</p>
</li>
<li>
<p>ファイルの削除</p>
</li>
<li>
<p>Get file</p>
</li>
<li>
<p>Get file comments</p>
</li>
<li>
<p>Get file content</p>
</li>
<li>
<p>Get file tasks</p>
</li>
<li>
<p>Get file thumbnail</p>
</li>
<li>
<p>Update file info</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルバージョン</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Delete file version</p>
</li>
<li>
<p>Get file versions</p>
</li>
<li>
<p>Promote file version</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フォルダー</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Copy folder</p>
</li>
<li>
<p>Create folder</p>
</li>
<li>
<p>Delete folder (フォルダーの削除)</p>
</li>
<li>
<p>Get folder (フォルダーの取得)</p>
</li>
<li>
<p>Get folder collaborations</p>
</li>
<li>
<p>Get folder items</p>
</li>
<li>
<p>Update folder</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Groups (グループ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create group</p>
</li>
<li>
<p>Create group membership</p>
</li>
<li>
<p>Delete group</p>
</li>
<li>
<p>Delete group membership</p>
</li>
<li>
<p>Get enterprise groups</p>
</li>
<li>
<p>Get group</p>
</li>
<li>
<p>Get group membership</p>
</li>
<li>
<p>Get group memberships</p>
</li>
<li>
<p>Get user group membership</p>
</li>
<li>
<p>Update group membership</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Search</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Search</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">タスク</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create task</p>
</li>
<li>
<p>Create task assignment</p>
</li>
<li>
<p>Delete task</p>
</li>
<li>
<p>Delete task assignment</p>
</li>
<li>
<p>Get task</p>
</li>
<li>
<p>Get task assignment</p>
</li>
<li>
<p>Get task assignments</p>
</li>
<li>
<p>Update task</p>
</li>
<li>
<p>Update task assignment</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ごみ箱</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Delete trashed file</p>
</li>
<li>
<p>Delete trashed folder</p>
</li>
<li>
<p>Get trashed file</p>
</li>
<li>
<p>Get trashed folder</p>
</li>
<li>
<p>Get trashed items</p>
</li>
<li>
<p>Restore trashed file</p>
</li>
<li>
<p>Restore trashed folder</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create user</p>
</li>
<li>
<p>ユーザーの削除</p>
</li>
<li>
<p>Get enterprise users</p>
</li>
<li>
<p>Get user</p>
</li>
<li>
<p>Update user</p>
</li>
<li>
<p>Update user folder</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/box-connector/4.0/box-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の Box Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-box-connector/)
- [Box Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/box-connector-release-notes-mule-4)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)