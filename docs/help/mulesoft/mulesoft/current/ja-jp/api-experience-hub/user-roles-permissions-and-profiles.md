---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 67f5aeac5510c65ab2da8a22c209f118c366fad613265673b4699db01a03ab3e
title: ユーザーロール、権限、およびプロファイル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/user-roles-permissions-and-profiles.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/user-roles-permissions-and-profiles
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cd79d9aece7f648e1175953b0bcda489bc30830f56db824d70c05b391f858ad5
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# ユーザーロール、権限、およびプロファイル

このトピックでは、Salesforce Experience Cloud および Anypoint Platform の API Experience Hub で使用されるユーザーロール、権限、およびプロファイルに関する情報を提供します。

- Anypoint Platform の場合、さまざまなアクセスレベルを持つユーザーは Anypoint アクセス管理を使用して管理されます。管理者と Exchange 閲覧者の権限を設定できます。詳細は、​[「Managing Permissions in Access Management (\[Access Management (アクセス管理)](https://docs.mulesoft.com/jp/access-management/managing-permissions) での権限の管理)」\]​を参照してください。
- Experience Cloud の場合、リンクプロセスを実行するユーザーにはシステム管理者プロファイルまたは ​AEH\_A​nypoint 権限セットが必要です。

## [](#管理者)管理者

組織のシステム管理者ロールは、ポータルの作成、選定、管理、カスタマイズに必要なすべての権限を持ちます。このロールは、組織内の別のユーザーに「API Experience Hub Administrator (API Experience Hub 管理者)」権限を付与することもできます。この権限により、ユーザーは組織のシステム管理者と同じタスクをすべてポータルで実行できます。

API Experience Hub 管理者チームと API Experience Hub ポータル管理者チームは、接続およびリンクプロセス中にアクセス管理で作成されます。Salesforce 組織が Anypoint 組織に正常に接続されると、AEH 管理者チームが作成されます。AEH 管理者が割り当てられているユーザーは、自動的に AEH 管理者チームに追加されます。

ポータルのスタイリング変更が保存されると、AEH ポータル管理者チームが作成されます。API Experience Hub ポータル管理者チームはアクセス管理で表示されますが、この権限はこのリリースではサポートされません。

管理者が追加できるのは、「Exchange Viewer (Exchange 閲覧者)」権限を持つ API のみです。API がポータルに追加されると、すべての管理者には「Exchange Viewer (Exchange 閲覧者)」権限が自動的に割り当てられます。

API Experience Hub は、Salesforce Experience Cloud と統合されています。管理者は共有ユーザーアカウントを使用して Salesforce エクスペリエンスビルダーにアクセスできます。システム管理者の ID は共有されるため、API Experience Hub は共有アカウントで各管理者のアクションを区別できません。

システム管理者プロファイルには、Salesforce Platform で機能を実行するための特定の権限があります。このプロファイルを持つユーザーは、Salesforce Experience Cloud に接続し、Salesforce 組織を Anypoint 組織にリンクすることにより、API Portal を作成する最初のステップを実行します。このプロセスは、システム管理者プロファイルを持つユーザーのみが実行できます。​AEH\_A​nypoint 権限セットは、リンクプロセスを実行するユーザーに必要な最小限の権限のみを持たせるように作成することもできます。詳細は、[権限の割り当て](https://docs.mulesoft.com/jp/api-experience-hub/assigning-permissions)を参照してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロール/権限/プロファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクション</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce システム管理者</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このプロファイルは、Salesforce リンクプロセスを実行するユーザーに割り当てる必要があります。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Salesforce リンクプロセスの実行</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メイン組織の組織のシステム管理者</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Experience Hub はビジネスグループに依存しません。つまり、ポータルはメイン組織のみに属し、管理者はビジネスグループをまたいでポータルを作成できます。組織のシステム管理者はすべての API Experience Hub 権限を継承するため、プラットフォーム内で実行可能なすべての操作を実行できます。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Salesforce リンクプロセスの実行</p>
</li>
<li>
<p>ポータルの作成</p>
</li>
<li>
<p>ポータルでの API の追加および削除</p>
</li>
<li>
<p>API インスタンスの表示の割り当て</p>
</li>
<li>
<p>ユーザーの管理</p>
</li>
<li>
<p>エクスペリエンスビルダーを使用したポータルのカスタマイズ</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Experience Hub Administrator (API Experience Hub 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">管理者は、API Portal を作成するために必要なすべての組織のシステム管理者権限を継承します。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Salesforce リンクプロセスの実行</p>
</li>
<li>
<p>ポータルの作成</p>
</li>
<li>
<p>ポータルでの API の追加および削除</p>
</li>
<li>
<p>API インスタンスの表示の割り当て</p>
</li>
<li>
<p>Salesforce および新規ポータルへの新規接続の作成</p>
</li>
<li>
<p>ユーザーの管理</p>
</li>
<li>
<p>エクスペリエンスビルダーを使用したポータルのカスタマイズ</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Experience Hub Portal Administrator (API Experience Hub ポータル管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在は、組織内の 1 つの API Portal のみを管理できます</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ポータルでの特定の API の追加および削除</p>
</li>
<li>
<p>API インスタンスの表示の割り当て</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#exchange-権限)Exchange 権限

すべての管理者には、API をポータルにインポートするために「Exchange Viewer (Exchange 閲覧者)」権限が必要です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">権限</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクション</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Viewers (Exchange 閲覧者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この権限は、組織のシステム管理者または Salesforce リンクプロセスを実行する API Experience Hub 管理者に割り当てます。この権限を持つユーザーは、新しいアセットの追加、アセットポータルコンテンツの編集、他のユーザーとのアセットの共有を行うことはできません。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Exchange での API の表示</p>
</li>
<li>
<p>Exchange からポータルへの API のインポート</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#詳細な権限と権限セット)詳細な権限と権限セット

ユーザーに特定のタスクのみの実行を許可するには、次の権限または権限セットを使用します。権限と権限セットの設定についての詳細は、[権限の割り当て](https://docs.mulesoft.com/jp/api-experience-hub/assigning-permissions)を参照してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">権限/権限セット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクション</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Experience Hub Users Approver (API Experience Hub ユーザー承認者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーがユーザーを管理する特定のタスクを実行できるようにする詳細な権限。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ポータルへのユーザーの登録を承認または拒否する</p>
</li>
<li>
<p>ポータルへのユーザーのアクセスを有効または無効にする</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AEH_A​nypoint 権限セット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce ユーザーがリンクプロセスを実行するために必要な最小限の権限を含む権限セット。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>この権限セットを持つユーザーは、Salesforce リンクプロセスを実行できます。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#コンシューマーユーザー)コンシューマーユーザー

API Experience Hub には、次のコンシューマーユーザープロファイルが用意されています。

- ゲスト
- メンバー

これらは、アクセス管理のチーム機能を使用して管理できる特定の権限を持つユーザーのグループです。ゲストユーザーとメンバーユーザーの権限は、組織のポータルへのアクセス方法によって自動的に決定されます。ポータルにログインしないユーザーは匿名ユーザーとなり、このグループに割り当てられる権限と共にゲストユーザープロファイルが割り当てられます。ゲストユーザーは、ポータルの登録プロセスを完了することでメンバーになることができます。ユーザーの登録が承認されると、このユーザーはメンバーユーザープロファイルとその関連付けられた権限を継承します。アクセス管理のチームについての詳細は、​[「チームを使用したユーザーアクセスの管理」](https://docs.mulesoft.com/jp/access-management/teams)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザープロファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクション</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ゲスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このユーザーのプロファイルは匿名であり、API Portal にログインしていません。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>共有されている公開 API を表示する</p>
</li>
<li>
<p>セルフ登録してメンバーになれる</p>
</li>
<li>
<p>API へのアクセス権を要求できない</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メンバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">これは、ポータルにログインできる登録済みユーザーです。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>共有されている公開 API とその他の API を表示する</p>
</li>
<li>
<p>セルフ登録を使用して登録済みであり、メンバーになっている</p>
</li>
<li>
<p>API へのアクセス権を要求する</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [API Experience Hub の使用開始](https://docs.mulesoft.com/jp/api-experience-hub/getting-started-with-api-experience-hub)
- [権限の割り当て](https://docs.mulesoft.com/jp/api-experience-hub/assigning-permissions)
- [Salesforce への接続](https://docs.mulesoft.com/jp/api-experience-hub/connecting-to-salesforce)