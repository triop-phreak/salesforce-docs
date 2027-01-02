---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 90c61b967ef8e335681b910ab22608759a0170fae7a1f08890a28d45748eae81
title: クラウド IDE の起動
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/start-acb-cloud.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb-cloud
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bb773025cc145b8a3681cb6ed30957f1b83fa6ea33a9c4a84e03f2e9f5c6de00
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# クラウド IDE の起動

![logo cloud IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-cloud-ide.png "Cloud IDE") Cloud IDE

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Platform からクラウド IDE を起動します。Anypoint Platform ユーザーアカウントとビジネス組織は US クラウドまたは EU クラウドでホストされ、これらのホスト間で共有されません。

## [](#before-you-begin)クラウド IDE を開始する前に

クラウド IDE を起動する前に前提条件を満たします。

- Anypoint Platform 組織アカウントを持つシステム管理者から必要な権限を付与してもらう必要があります。[権限の設定](https://docs.mulesoft.com/jp/anypoint-code-builder/start-configure-permissions)を参照してください。
- クラウド IDE には、Mule Runtime Engine のトライアルでない Enterprise ライセンスが必要です。​[「アカウントをアップグレードする」](https://docs.mulesoft.com/jp/access-management/managing-your-account#upgrade-account)​および[Install an Enterprise License on On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/installing-an-enterprise-license)を参照してください。
- Anypoint Platform にはユーザーアカウントが必要です。既存のアカウントを使用することも、Anypoint Platform からアカウントを作成することもできます (サポートされる​[「クラウドホスト」](https://docs.mulesoft.com/jp/anypoint-code-builder/#us-eu-clouds)​を参照)。
- 組織のシステム管理者は、Anypoint Platform クラウドホスト ( [US](https://anypoint.mulesoft.com/codebuilder/)​ または [EU](https://eu1.anypoint.mulesoft.com/codebuilder/)​) の Anypoint Code Builder ランディングページからクラウド IDE のベータプログラムの契約条件に同意する必要があります。サインインが必要です。​**\[Terms & Conditions (契約条件)\]**​ ボタンは、組織のシステム管理者のみが使用できます。
    
    ![組織のシステム管理者向け契約条件バナー](anypoint-code-builder::start-acb-terms-admin.png)
- 重要な進行中のベータ情報を確認します。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>クラウド IDE は進行中のベータ期間中です。</p>
</div>
<div class="paragraph">
<p>進行中のベータの間、クラウド IDE インスタンスが削除される場合があります。これにより、インテグレーション、自動化、API が失われます。</p>
</div>
<details>
<summary class="title">詳細を表示するには、クリックしてください。</summary>
<div class="content">
<div class="paragraph">
<p>作業内容を保存するには、プロジェクトファイルをソース制御管理 (SCM) システムにコミットします。<a href="https://docs.mulesoft.com/anypoint-code-builder/start-scm" class="xref page">Controlling Source Files</a>を参照してください。</p>
</div>
<div class="paragraph">
<p>本番環境の API、インテグレーション、または自動化の開発に Anypoint Code Builder のクラウド IDE ベータバージョンを使用しないでください。</p>
</div>
</div>
</details>
</td>
</tr>
</tbody></table>

## [](#login-cloud)Anypoint Platform からクラウド IDE を開く

クラウド IDE を起動する手順は、次のとおりです。

1. [クラウド IDE を開始する前に](#before-you-begin)​の前提条件を確認して、Anypoint Code Builder を使用できるようにします。
2. Anypoint Platform にログインします。
    
    - U.S. ホスト (すべての非 EU リージョンをサポート) の場合は [anypoint.mulesoft.com](https://anypoint.mulesoft.com/login/)
    - EU 準拠のホストの場合は [eu1.anypoint.mulesoft.com](https://eu1.anypoint.mulesoft.com/login)​
        
        1 つのクラウドにアカウントがあり、別のクラウドで作業する場合、別のクラウドでアカウントを作成してプロジェクトを作成し、プロジェクトの作業を行う必要があります。
3. Anypoint Platform から、Anypoint Code Builder ランディングページを開きます。
4. Anypoint Code Builder ランディングページで、​**\[Launch Cloud IDE (クラウド IDE を起動)\]**​ をクリックします。
    
    ![Anypoint Platform のクラウド IDE の起動ボタン](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-launch-cloud-ide.png)
    
    クラウド IDE のプロビジョニングが完了したら、IDE が開きます。プロビジョニングプロセスには数分かかることがあります。
    
    クラウド IDE 環境はユーザーアカウントに関連付けられています。クラウド環境には、自分のみがアクセスできる、Anypoint Platform UI 内に埋め込まれて​_いない_​一意の URL もあります。クラウド IDE をこの URL から直接再開したり、Anypoint Platform の Anypoint Code Builder から間接的に再起動したりできます。
5. アクティビティバーの \[MuleSoft\] アイコンをクリックして、Anypoint Code Builder 機能を表示して使用します。