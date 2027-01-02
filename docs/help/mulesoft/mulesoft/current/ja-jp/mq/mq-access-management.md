---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31fc274313c66db87055518c89dab0c86d0d40b99e1a650f8b5054ec02a57f82
title: 環境およびアクセス権限の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/mq-access-management.md
canonical_url: https://docs.mulesoft.com/jp/mq/mq-access-management
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b0be7709714fe6e1402fd2eafb2429e4f8c4f74d72c3b0cf25e330c76a67840d
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# 環境およびアクセス権限の設定

アクセス管理を使用して環境を作成し、組織の Anypoint Platform で Anypoint MQ 機能を管理するユーザーのロールを管理できます。

## [](#環境の作成)環境の作成

自分に Anypoint MQ アクセス権を付与する前に、権限を関連付ける環境を作成します。

1. Anypoint Platform から ​**\[Access Management (アクセス管理)\]**​ を選択します。
2. [「新しい環境の作成方法」](https://docs.mulesoft.com/jp/access-management/environments#to-create-a-new-environment)​の手順を実行します。

## [](#ユーザーへの-anypoint-mq-アクセス権の付与)ユーザーへの Anypoint MQ アクセス権の付与

最初に自分に Anypoint MQ アクセス権を付与してから、組織内の他のユーザーにアクセス権を付与します。

Anypoint MQ で使用するユーザー権限を自分に割り当てます。 これらの権限により、キューとエクスチェンジを作成してクライアントアプリケーションと宛先を作成できます。 同じ情報を使用して、組織内の他のユーザーにユーザー権限を割り当てることができます。

ユーザー権限を割り当てる手順は、次のとおりです。

1. Anypoint Platform から、​**\[Access Management (アクセス管理)\]**​ をクリックします。
2. [「ユーザーへの権限の付与」](https://docs.mulesoft.com/jp/access-management/users#grant-user-permissions)​の手順を実行します。

## [](#チームを使用した権限の割り当て)チームを使用した権限の割り当て

チーム機能を使用して、ユーザーのグループを作成し、そのグループのメンバーに特定の権限を割り当てます。

たとえば、管理権限を持つ管理者チームや、参照権限のみを持つユーザーチームを作成できます。 ロールを作成すると、管理者、開発者、または情報の参照のみ必要で変更は行わないユーザーなど、組織内のユーザーにアクセス権を割り当てることができます。

1. Anypoint Platform から、​**\[Access Management (アクセス管理)\]**​ をクリックします。
2. 「[チームを使用したユーザーアクセスの管理](https://docs.mulesoft.com/jp/access-management/teams)」の手順を実行します。

## [](#anypoint-mq-権限)Anypoint MQ 権限

Anypoint MQ 権限は次のとおりです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>View clients (クライアントの参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各クライアントアプリケーションのクライアントアプリケーション ID とクライアントシークレットを含めすべてのクライアントアプリケーションを参照します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>View destinations (宛先の参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>すべての宛先とその設定 (​<strong>[ID]</strong>​、​<strong>[Type (種別)]</strong>​、​<strong>[Message TTL (メッセージ TTL)]</strong>​、​<strong>[Message Lock Default TTL (メッセージロックのデフォルト TTL)]</strong>​)。</p>
</li>
<li>
<p><strong>キュー待機中</strong>​メッセージを参照します。</p>
</li>
<li>
<p><strong>インフライト</strong>​メッセージの統計情報を参照します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Clear destinations (宛先のクリア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[View destinations (宛先の参照)]</strong>​ と同じ権限。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Manage clients (クライアントの管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[View clients (クライアントの参照)]</strong>​ と同じ権限に加えて、クライアントアプリケーションの作成権限。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Administer destinations (宛先の管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[View destinations (宛先の参照)]</strong>​ および ​<strong>[Clear destinations (宛先のクリア)]</strong>​ と同じ権限に加えて、次の権限。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>新しいキュー、メッセージエクスチェンジ、バインドを作成する。</p>
</li>
<li>
<p>既存のキュー、メッセージエクスチェンジ、バインドを編集する。</p>
</li>
<li>
<p>キューからメッセージをパージする。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Manage destinationss (宛先の管理) (非推奨)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[View destinations (宛先の参照)]</strong>​ および ​<strong>[Clear destinations (宛先のクリア)]</strong>​ と同じ権限に加えて、次の権限。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>新しいキューとメッセージエクスチェンジを作成する。</p>
</li>
<li>
<p>既存のキューとメッセージエクスチェンジの設定を編集する。</p>
</li>
<li>
<p><strong>[Message Sender (メッセージ送信者)]</strong>​ と ​<strong>[Browser (ブラウザー)]</strong>​ ページにアクセスする。</p>
</li>
<li>
<p>メッセージを削除する。</p>
</li>
<li>
<p>キューからメッセージをパージする。</p>
</li>
</ul>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>この権限は非推奨です。
<strong>[Manage (管理)] 権限</strong>​と同じ機能を実行するには、次の権限をユーザーに割り当てます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Administer destinations (宛先の管理)</strong>​</p>
</li>
<li>
<p><strong>Destination subscriber for given environment (特定の環境の宛先のサブスクライバー)</strong>​</p>
</li>
<li>
<p><strong>Destination publisher for given environment (特定の環境の宛先のパブリッシャー)</strong>​</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination subscriber for given environment (特定の環境の宛先のサブスクライバー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>宛先からメッセージをコンシュームします。</p>
</li>
<li>
<p>宛先からメッセージを削除します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Destination publisher for given environment (特定の環境の宛先のパブリッシャー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>宛先にメッセージを送信します。</p>
</li>
<li>
<p>宛先でメッセージ TTL を更新します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read MQ stats (MQ 統計情報の参照)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織と環境の統計情報を参照します。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#環境の切り替え)環境の切り替え

環境を切り替える手順は、次のとおりです。

1. Anypoint Platform から、​**\[MQ\]**​ > ​**\[Design (設計)\]**​ をクリックします。
    
    ![環境ボタン](/mulesoft/current/ja-jp/mq/_images/mq-switch-env.png)
2. **\[Switch Environment (環境の切り替え)\]**​ ボックスで、別の環境に切り替えたりデフォルトの環境を変更したりできます。
    
    - 別の環境に切り替えるには、その環境の名前をクリック (たとえば、以前に Sandbox 環境を作成したことがあれば​**「Sandbox」**​) し、​**\[Switch (切り替え)\]**​ をクリックします。
    - デフォルトの環境を変更するには、​**\[Open your profile to change the default environment (プロファイルを開いてデフォルト環境を変更)\]**​ をクリックし、​**\[Default (デフォルト)\]**​ 環境リストから別の環境を選択します。

## [](#関連情報)関連情報

- [アクセス管理について](https://docs.mulesoft.com/jp/access-management/)