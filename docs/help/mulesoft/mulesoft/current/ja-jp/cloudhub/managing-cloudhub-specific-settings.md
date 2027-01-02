---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ad55834dd814c8105e8c43c27f848da5894216b8cc035e669324cb5937111fe
title: CloudHub 固有の設定の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/managing-cloudhub-specific-settings.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/managing-cloudhub-specific-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b1bfb12a7835e337a7d05ed380a69f6f650d1004c6f393b2311c31b95584ff68
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# CloudHub 固有の設定の管理

このドキュメントでは、CloudHub にデプロイされたアプリケーションに関する Anypoint Platform の設定について説明します。

これらの設定は、Anypoint Platform の ​[**\[Access Management (アクセス管理)**](https://docs.mulesoft.com/jp/access-management/)\]​ から管理できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">アクセス管理設定を編集するには、アカウントに ​<strong>Cloudhub administrator (Cloudhub 管理者)</strong>​ または ​<strong>Organization Administrator (組織のシステム管理者)</strong>​ のロールが必要です。</td></tr></tbody></table>

## [](#リージョンの管理)リージョンの管理

アカウントでグローバルデプロイメントが有効になっている場合は、デフォルトのリージョンも設定できます。リージョンは、組織のユーザーによってデプロイされたすべてのアプリケーションのデプロイメント画面設定で自動入力され、個々のデプロイメントで必要に応じてアプリケーションレベルで調節できます。

このメニューにアクセスするには、画面上部のユーザー名の横にある歯車アイコンをクリックし、左側のメニューの ​**\[Settings (設定)\]**​ で ​**\[CloudHub\]**​ リンクを選択します。

![GearGeneral](/mulesoft/current/ja-jp/cloudhub/_images/geargeneral.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">現在、アカウントでグローバルデプロイメントが有効になっていない場合に有効にするには、MuleSoft アカウントマネージャーにお問い合わせください。</td></tr></tbody></table>

使用可能なリージョンのリストについては、​[「リージョンサービス」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-networking-guide#regional-services)​を参照してください。

## [](#cloudhub-のサブスクリプション)CloudHub のサブスクリプション

最初に CloudHub にサインアップすると、自動的に無料プラン (サブスクリプションレベル) に追加されます。有料プランにアップグレードするには、MuleSoft アカウントマネージャーにお問い合わせください。

サブスクリプションレベルと使用状況を表示するには画面上部の歯車アイコンをクリックし、​**\[Subscription (サブスクリプション)\]**​ をクリックします。

![\[Subscription (サブスクリプション)\]](_images/subscription.png)

次の ​**\[Subscription (サブスクリプション)\]**​ の例では、本番環境では使用可能な 20 vCore のうち 13.1 vCore を使用しており、Sandbox 環境では使用可能な 20 vCore のうち 2 vCore を使用していることが表示されています。  

![SubscriptionLevel](/mulesoft/current/ja-jp/cloudhub/_images/subscriptionlevel.png)

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ワーカーの数はアプリケーションの数と同じではありません。
ワーカーのサイズ変更についての詳細は、​<a href="https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric" class="xref page">「高可用性」</a>​と​<a href="https://docs.mulesoft.com/jp/cloudhub/cloudhub-architecture#cloudhub-workers" class="xref page">「CloudHub ワーカー」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

vCore 処理使用状況には、実行中のアプリケーションのみが計数されます。 `Stopped`​ アプリケーションは、vCore の可用性をコンシュームしません。

## [](#プランの変更)プランの変更

プランを変更するには、アカウントの担当者またはカスタマーサクセスマネージャーに問い合わせてください。

## [](#関連情報)関連情報

- [環境](https://docs.mulesoft.com/jp/access-management/environments)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)
- [CloudHub のプランと価格設定](http://www.mulesoft.com/cloudhub/pricing)