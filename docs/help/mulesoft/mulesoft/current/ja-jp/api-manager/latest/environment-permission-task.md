---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8178066a3d51484464a333d966b1a862776f0d0beac61f6b6eb81dbad7e9e4d1
title: 環境にアクセスするための権限の付与
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/environment-permission-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/environment-permission-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3070a53620b310d45ca5351091f2d7fc6fc5f09b1fe0e1f115a75a3c6044cb53
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# 環境にアクセスするための権限の付与

環境内で API Manager 操作に完全にアクセスできるようにするには、ユーザーに API Manager 環境管理者権限が必要です。API Manager 環境管理者ロールは、API Manager のみで実行されるタスクに関連付けられます。API Manager 関連の操作の権限は Anypoint アクセス管理から変更できます。

ロールに関する注意事項を次に示します。

- ある特定のビジネスグループのユーザーに割り当てられたロールおよび権限は、異なるビジネスグループの同じユーザーに割り当てられたロールおよび権限とは無関係です。
- ロールはビジネスグループ固有であるため、ユーザーアイコンの横にあるメニューをクリックして、ロールを管理する適切なビジネスグループ内にいることを確認してください。

次の図は、各権限で有効になるタスクを示しています。

![権限のリレーション](/mulesoft/current/ja-jp/api-manager/latest/_images/apim-permissions-relationships.png)

この図では、環境管理者にすべての機能および権限へのアクセス権があります。 外側の権限が内側の権限に権限を付与します。たとえば、​`「アラートの管理」`​は、「アラートの表示」と「API 設定の表示」に権限を付与します。

API Manager では、次の追加の環境レベル権限がサポートされます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 34.7826%;">
<col style="width: 13.0434%;">
<col style="width: 52.174%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API プロキシのデプロイ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API プロキシをデプロイまたは再デプロイします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager とハイブリッドのアクセス権が必要です。このロールでは、API Manager からのデプロイメントアクセスが有効になりますが、Runtime Manager またはハイブリッドの連動関係のため、デプロイメントの成功は保証できません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートの管理</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートを作成、編集、および削除します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API 設定の管理</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange から API をインポートします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この権限を持つユーザーは、API を別の環境に昇格したり、API の設定を編集したり、API を削除したりすることもできます。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>これは環境ごとの権限です。API の表示を組織内の特定のユーザーに制限することはできません。</p>
</div>
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コントラクトの管理</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コントラクトのデプロイ、拒否、失効を行います。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>また、この権限は層を超えてユーザーに付与されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーの管理</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーの作成、編集、削除、有効化、無効化、並び替えを行います。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートの表示</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートをリストしたり、アラートの設定の概要を表示したりします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API 設定の表示</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API をリストしたり、表示したりします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API をリストしたり、API の設定の概要を表示したり、プロキシをダウンロードしたりします。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>これは環境ごとの権限です。API の表示を組織内の特定のユーザーに制限することはできません。</p>
</div>
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コントラクトの表示</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コントラクトとその設定を表示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SLA 層とそれらの設定をリストすることもできます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーの表示</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーのリストを表示したり、ポリシーの設定を表示したりします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#権限の付与)権限の付与

API Manager から環境権限をロールに付与する手順は、次のとおりです、

1. **\[Access Management (アクセス管理)\]**​ > ​**\[Users (ユーザー)\]**​ > ​**_権限を付与するユーザー_**​ > ​**\[API Manager\]**​ > \[Permissions (権限)\] をクリックします。
2. ユーザーの権限を選択し、​![「青色のプラスアイコン」](/mulesoft/current/ja-jp/api-manager/latest/_images/blue-plus.png)​ をクリックして権限を保存します。

![「Access Management (アクセス管理)」 で権限を設定する方法](/mulesoft/current/ja-jp/api-manager/latest/_images/apim-user-perms.png)

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>次の API Manager 1.x ロールは API Manager 2.x と互換性がありません。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>API Versions Owner (API バージョンオーナー)</p>
</li>
<li>
<p>API Creator (API 作成者)</p>
</li>
<li>
<p>Portals Viewer (ポータル閲覧者)</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

## [](#関連情報)関連情報

- [別の環境への API インスタンスの昇格](https://docs.mulesoft.com/jp/api-manager/latest/promote-api-task)