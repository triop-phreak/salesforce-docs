---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae6887064da6114e5eda19af4107756b9a452ad2d703478f1bb513ac34bd2985
title: "Flow Designer からの Mule アプリケーションのデプロイ:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/promote-app-prod-env-design-center.md
canonical_url: https://docs.mulesoft.com/jp/design-center/promote-app-prod-env-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f2ff449225d3289fda9c4b832ebdb4fb1766094e574a3b85947532000fca664c
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Flow Designer からの Mule アプリケーションのデプロイ:page-support-status: eolScheduled

Flow Designer を使用して作成するすべての Mule アプリケーションはデザイン環境に作成されます。作成した Mule アプリケーションを本番に移行する準備が整ったら、Mule アプリケーションを別の環境にデプロイできます (これを組織が許可している場合)。対象環境では、アプリケーションを実行するのに十分の仮想コアが利用できる必要があります。そうでないと、デプロイは失敗します。

アプリケーションのデプロイ時には、コネクタ設定と接続を変更できます。これらの変更は、テスト環境と対象環境の違いによって変更が必要な場合に行います。たとえば、アプリケーションを ​**Sandbox**​ 環境でテストした後に本番環境にデプロイするには、ほとんどの場合は、コネクタがテストシステムへの接続に使用していた接続情報を、本番システムへの接続用の接続情報に置き換える必要があります。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>アプリケーションのデプロイ時に行った設定の変更は、プロジェクトの設定には適用されません。これらの変更は、デプロイするアプリケーションにのみ適用されます。</p>
</div>
<div class="paragraph">
<p>たとえば、アプリケーションのコネクタで ConfigA という設定を使用しているとします。プロジェクトでは、ConfigA は ConnA という接続を使用します。アプリケーションをデプロイするときに、別の接続である ConnB を使用するように ConfigA を変更します。この場合でも、プロジェクトの ConfigA は ConnA を使用します。</p>
</div>
</td>
</tr>
</tbody></table>

アプリケーションをデプロイしたら、そのすべてのプロパティの値は、Runtime Manager 内のアプリケーションの ​**\[Settings (設定)\]**​ ページの ​**\[Properties (プロパティ)\]**​ セクションで保護されます。Runtime Manager でアプリケーションのプロパティのリストを表示するには、​**\[Applications (アプリケーション)\]**​ をクリックしてアプリケーションを選択し、​**\[Settings (設定)\]**​、​**\[Properties (プロパティ)\]**​ の順にクリックします。

## [](#flow-designer-から-mule-アプリケーションをデプロイする方法)Flow Designer から Mule アプリケーションをデプロイする方法

1. Flow Designer の右上隅にある矢印をクリックして、​**\[Deploy application (アプリケーションをデプロイ)\]**​ を選択します。
    
    ![「Deploy application (アプリケーションをデプロイ)」 オプションの場所](/mulesoft/current/ja-jp/design-center/_images/fd-deploy-option.png)
    
    Figure 1. **\[Deploy application (アプリケーションをデプロイ)\]**​ オプションがこのメニューに表示されます。

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>矢印をクリックします。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>このオプションを選択します。</td></tr></tbody></table>

1. アプリケーションをデプロイする CloudHub 環境を選択します。
2. デプロイするアプリケーションのデフォルト名を受け入れるか、または新しい名前を入力します。
3. アプリケーション内のいずれかのコネクタをシステムに接続する方法を変更する場合は、​**\[Customize connections for this deployment (このデプロイの接続をカスタマイズ)\]**​ をクリックして、アプリケーション内のコネクタのリストを表示します。コネクタをクリックして、コネクタで使用できる接続のリストを表示します。

## [](#次のステップ)次のステップ

Runtime Manager に移動してアプリケーションを管理できます。Flow Designer で ​**\[Deploy (デプロイ)\]**​ ボタンの左側にある 3 つのドットのアイコンをクリックして、​**\[View in Runtime Manager (Runtime Manager で表示)\]**​ を選択します。

## [](#関連情報)関連情報

- [コネクタの設定への接続の追加](https://docs.mulesoft.com/jp/design-center/fd-connection-create)
- [アプリケーションプロパティを安全に隠す](https://docs.mulesoft.com/cloudhub/secure-application-properties)
- [CloudHub 環境](https://docs.mulesoft.com/jp/access-management/environments)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)