---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 815cd250dc2ad499bedc053ed07208bb44ad0d231600826c5962f8b5beec389e
title: Anypoint Code Builder 入門
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/start-acb.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68d7312d4ff3f87e1b9a7552e9a4cf7a825eeb6ae2a1ba335a4a0f1c91b37d20
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Anypoint Code Builder 入門

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder は Visual Studio Code の Anypoint Extension Pack から構築されています。Anypoint Code Builder のデスクトップ IDE とクラウド IDE の両方でこれらの拡張機能が共有されます。クラウド IDE では、Web 用の Visual Studio Code のコードサーバー実装への組み込み拡張機能が提供されます。

- [デスクトップ IDE のセットアップ](#set-up-desktop)​: デスクトップ IDE の場合、拡張機能パックをローカルの Visual Studio Code IDE に読み込む必要があります。
- [クラウド IDE の起動](#set-up-web)​: クラウド IDE の場合、Anypoint Platform にサインインして、Anypoint Code Builder を使用するための権限を取得する必要があります。

## [](#set-up-desktop)デスクトップ IDE のセットアップ

Unresolved include directive in modules/ROOT/pages/start-acb.adoc - include::anypoint-code-builder::partial$acb-start-desktop.adoc\[\]

## [](#set-up-web)クラウド IDE の起動

Anypoint Platform からクラウド IDE を起動します。Anypoint Platform ユーザーアカウントとビジネス組織は US クラウドまたは EU クラウドでホストされ、これらのホスト間で共有されません。

### [](#prereqs-cloud)クラウド IDE を開始する前に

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

### [](#login-cloud)Anypoint Platform からクラウド IDE を開く

クラウド IDE を起動する手順は、次のとおりです。

1. [\[before-you-begin\]](#before-you-begin)​の前提条件を確認して、Anypoint Code Builder を使用できるようにします。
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

## [](#login-ide)IDE から Anypoint Platform にサインインする

一部の Anypoint Code Builder 機能では、IDE から Anypoint Platform に直接サインインする必要があります。ログインが必要な場合、IDE はログインを促し、ログインプロセスを案内します。ただし、IDE からのサインインは、IDE で MuleSoft 機能を開いてから行うことをお勧めします。

Unresolved include directive in modules/ROOT/pages/start-acb.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]

IDE から、ステータスバーまたはコマンドを使用してサインインしたり、ステータスバーからログアウトしたりできます。

- [ステータスバーから Anypoint Platform にサインインする](#login-status-bar)
- [コマンドパレットから Anypoint Platform にサインインする](#login-command)
- [IDE から別の Anypoint Platform アカウントにサインインする](#change-user-account)
- [IDE から Anypoint Platform をログアウトする](#logout-status-bar)

### [](#login-status-bar)ステータスバーから Anypoint Platform にサインインする

デスクトップ IDE とクラウド IDE のステータスバーにはログイン状況が表示されます。

- **\[Not logged in to Anypoint Platform (Anypoint Platform にログインしていません)\]**​ は、Anypoint Platform への接続を必要とするタスクを実行するにはサインインする必要があることを示しています。
    
    ![ステータスバーのログイン状況メッセージ](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-not-logged-in.png)
    
    サインインするには、この通知をクリックしてサインインのプロンプトに従います。
- ユーザー名へのリンクは、サインインしていることを示します。
    
    ログアウトするには、ユーザー名をクリックしてプロンプトに従います。

### [](#login-command)コマンドパレットから Anypoint Platform にサインインする

コマンドパレットを使用して IDE から Anypoint Platform にサインインできます。

IDE からコマンドパレットでサインインする手順は、次のとおりです。

Unresolved include directive in modules/ROOT/pages/start-acb.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] . 次のコマンドを選択します。

+

```command
MuleSoft: Login to Anypoint Platform
```

\+ image::anypoint-code-builder::login-to-anypoint-platform.png\["コマンドパレット内のログインコマンド"\]

+

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-tip" title="Tip"></i>
</td>
<td class="content">
<div class="paragraph">
<p><code>「login」</code>​と入力し、結果で検索条件を使用して必要なコマンドを選択できます。</p>
</div>
</td>
</tr>
</tbody></table>

1. プラットフォームにサインインするように促されたら、​**\[Allow (許可)\]**​ を選択します。
    
    ![allow login to anypoint platform](anypoint-code-builder::allow-login-to-anypoint-platform.png)
    
    ログインしたら、Anypoint Platform に ​**\[You can close this page now (今すぐこのページを閉じることができます)\]**​ というメッセージが表示されます。
2. ログインを検証するには、​**\[Not logged in to Anypoint Platform (Anypoint Platform にログインしていません)\]**​ が ​**<your-username>**​ に置き換えられていることを確認します。

### [](#logout-status-bar)IDE から Anypoint Platform をログアウトする

次の方法で IDE からログアウトします。

1. ステータスバーで自分のユーザー名をクリックする
2. **「Logout from Anypoint? (Anypoint からログアウトしますか?)」**​と尋ねられたら、​**\[Yes (はい)\]**​ をクリックします。

### [](#change-user-account)IDE から別の Anypoint Platform アカウントにサインインする

別の Anypoint Platform ユーザーアカウントを使用する手順は、次のとおりです。

1. IDE のステータスバーからログアウトします。
    
    案内については、​[IDE から Anypoint Platform をログアウトする](#logout-status-bar)​を参照してください。
2. ステータスバーからサインインします。
    
    詳細は、​[ステータスバーから Anypoint Platform にサインインする](#login-status-bar)​を参照してください。

## [](#change-clouds)デスクトップ IDE を別のコントロールプレーンに設定する

デスクトップ IDE では、Anypoint Platform コントロールプレーンを次のいずれかのクラウドに変更することができます。

- US クラウド (デフォルト)
- EU クラウド
- カナダクラウド
- 日本クラウド

Anypoint Platform インスタンス間でユーザーアカウント、プロジェクト、その他のデータは共有されません。詳細は、​[「クラウドホスト」](https://docs.mulesoft.com/jp/anypoint-code-builder/#us-eu-clouds)​を参照してください。

コントロールプレーンを変更する手順は、次のとおりです。

Unresolved include directive in modules/ROOT/pages/start-acb.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] Unresolved include directive in modules/ROOT/pages/start-acb.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] . **\[Mule: Control Plane (Mule: コントロールプレーン)\]**​ までスクロールします。 . 目的のクラウドを選択します。 . IDE を再起動してすべての変更を読み込みます。 . [「IDE から Anypoint Platform にサインインする」](https://docs.mulesoft.com/anypoint-code-builder/start-acb#login-ide)​の手順を実行します。