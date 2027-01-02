---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8e113681e5edccacc4e5f97c83acc41fb2a3f2b3be30fe5e87c51db5f6f655e0
title: GitHub Synchronization のインストールと認証
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-ghs-install-authorize.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-ghs-install-authorize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5e68cf7be5c7423d8f7707c757e192ce346ef7b8ba1b1ce1eb75bdc88d269353
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# GitHub Synchronization のインストールと認証

API Designer から組織のリポジトリにアクセスできるようにするための第一歩は、GitHub Synchronization アプリケーションをインストールすることです。

GitHub Synchronization アプリケーションは、GitHub ユーザーインターフェースでインストールします。このアクションは、GitHub 組織のシステム管理者または GitHub ユーザーとして実行します。その後、API Designer 内で最初に GitHub Synchronization アクションを実行するときに、アプリケーションを認証します。同期アクションとしては、既存 API 仕様にと同期させる新規 GitHub リポジトリの作成や、既存の GitHub リポジトリと同期させる新規 API 仕様の作成などがあります。

## [](#github-組織のシステム管理者としての-github-synchronization-アプリケーションのインストール)GitHub 組織のシステム管理者としての GitHub Synchronization アプリケーションのインストール

まず、GitHub Synchronization アプリケーションは、GitHub ユーザーインターフェースでインストールします。

### [](#始める前に)始める前に

GitHub 組織のシステム管理者として GitHub Synchronization アプリケーションをインストールするには、次の要件を満たす必要があります。

- GitHub アカウント
- アプリケーションをインストールする GitHub 組織のメンバーシップ
- GitHub 組織にアクセスするための (GitHub アカウント設定で付与された) 管理者権限

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="ulist">
<ul>
<li>
<p>GitHub アカウントで IP 許可リストを使用している場合は、GitHub Synchronization をインストールして使用することはできません。</p>
</li>
<li>
<p>GitHub Synchronization で使用する GitHub アカウントのメール設定で ​<strong>[Keep my email addresses private (メールアドレスを非公開にする)]</strong>​ を選択した場合は、​<strong>[Block command line pushes that expose my email (メールを公開するコマンドラインプッシュをブロック)]</strong>​ を選択しないでください。ブロック設定により、同期プロジェクトでのコミットがプッシュされなくなります。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

### [](#github-synchronization-アプリケーションをインストールする)GitHub Synchronization アプリケーションをインストールする

1. [GitHub Synchronization アプリケーションページ](https://github.com/apps/mulesoft-github-integration)​に移動します。
2. **\[Install (インストール)\]**​ をクリックします。
3. **\[Install MuleSoft GitHub Integration (MuleSoft GitHub インテグレーションをインストール)\]**​ ダイアログで、アプリケーションをインストールする組織を選択します。
4. **\[All repositories (すべてのリポジトリ)\]**​ をクリックして、すべてのリポジトリを使用できるようにするか、または ​**\[Only select repositories (選択したリポジトリのみ)\]**​ をクリックして個別のリポジトリを指定します。
5. **\[Install (インストール)\]**​ をクリックします。

GitHub とのインテグレーションを完了するには、アプリケーションを API Designer で認証する必要があります。​[「API Designer で GitHub Synchronization アプリケーションを認証する」](#authorize-the-github-synchronization-application-in-api-designer)​を参照してください。

## [](#github-ユーザーとしての-github-synchronization-アプリケーションのインストール)GitHub ユーザーとしての GitHub Synchronization アプリケーションのインストール

GitHub ユーザーアカウントで GitHub Synchronization アプリケーションをインストールすることで、自分の GitHub ユーザーリポジトリとの同期が可能になります。

### [](#始める前に-2)始める前に

GitHub ユーザーとして GitHub Synchronization アプリケーションをインストールするには、次の要件を満たす必要があります。

- GitHub アカウント
- アプリケーションをインストールする GitHub 組織のメンバーシップ

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">GitHub Synchronization で使用する GitHub アカウントのメール設定で ​<strong>[Keep my email addresses private (メールアドレスを非公開にする)]</strong>​ を選択した場合は、​<strong>[Block command line pushes that expose my email (メールを公開するコマンドラインプッシュをブロック)]</strong>​ を選択しないでください。ブロック設定により、同期プロジェクトでのコミットがプッシュされなくなります。</td></tr></tbody></table>

### [](#github-synchronization-アプリケーションをインストールする-2)GitHub Synchronization アプリケーションをインストールする

1. [GitHub Synchronization アプリケーションページ](https://github.com/apps/mulesoft-github-integration)​に移動します。
2. **\[Install (インストール)\]**​ をクリックします。
3. **\[Install MuleSoft GitHub Integration (MuleSoft GitHub インテグレーションをインストール)\]**​ ダイアログで、GitHub ユーザーアカウント (通常は表示されたリストの上の方に表示されます) を選択します。
4. **\[All repositories (すべてのリポジトリ)\]**​ をクリックして、すべてのリポジトリを使用できるようにするか、または ​**\[Only select repositories (選択したリポジトリのみ)\]**​ をクリックして個別のリポジトリを指定します。
5. **\[Install (インストール)\]**​ をクリックします。

GitHub とのインテグレーションを完了するには、アプリケーションを API Designer で認証する必要があります。​[「API Designer で GitHub Synchronization アプリケーションを認証する」](#authorize-the-github-synchronization-application-in-api-designer)​を参照してください。

## [](#api-designer-で-github-synchronization-アプリケーションを認証する)API Designer で GitHub Synchronization アプリケーションを認証する

GitHub Synchronization アプリケーションを認証するには、自分のユーザー ID に「Design Center Developer (Design Center 開発者)」権限が付与されている必要があります。

1. Anypoint Platform にサインインします。
2. Design Center の ​**\[Projects (プロジェクト)\]**​ ページで、​**\[Create + (作成 +)\]**​ をクリックします。
3. **\[New API Specification (新しい API 仕様)\]**​ を選択します。
4. **\[New API Specification (新規 API 仕様)\]**​ パネルで、​**\[Authorize the MuleSoft app now to get started (これから開始する MuleSoft アプリケーションを認証する)\]**​ をクリックします。
5. **\[Authorize (認証)\]**​ をクリックします。
6. 次に表示されるダイアログで、​**\[Authorize MuleSoft GitHub Integration (MuleSoft GitHub インテグレーションを認証)\]**​ をクリックします。

API Designer にリダイレクトされ、​**「Authorized Successfully (正常に認証されました)」**​のメッセージが表示されます。これで、このアプリケーションの認証をトリガーしたプロセスを完了できるようになります。

## [](#github-synchronization-アプリケーションのインストールのトラブルシューティング)GitHub Synchronization アプリケーションのインストールのトラブルシューティング

GitHub Synchronization アプリケーションの認証中にエラーが発生した場合は、認証を取り消してから、認証を再び試みてください。

1. GitHub ユーザーインターフェースで (​**\[Settings (設定)\]**​ > ​**\[Applications (アプリケーション)\]**​ > ​**\[Authorized GitHub Apps (認証済み GitHub アプリケーション)\]**​ に移動して) ​**\[Revoke (取り消し)\]**​ をクリックします。
2. [GitHub Synchronization アプリケーションを認証します](#authorize-the-github-synchronization-application-in-api-designer)​。

空のリストが表示された場合は、同期アクションを実行する前に、アプリケーションを GitHub 組織または GitHub ユーザーアカウントにインストールしてあることを確認してください。

## [](#github-インテグレーションの無効化)GitHub インテグレーションの無効化

組織のシステム管理者は、Github インテグレーションを無効化できます。

1. Design Center の ​**\[Projects (プロジェクト)\]**​ ページで、​**\[Settings (設定)\]**​ をクリックします。
2. **\[Integrations (インテグレーション)\]**​ で、​**\[Enable Github Integration (GitHub インテグレーションを有効化)\]**​ をオフにします。
3. 確認ダイアログボックスが表示されます。
4. **\[Disable GitHub (GitHub を無効化)\]**​ をクリックします。

これで、インテグレーションが無効になります。 組織にサブ組織がある場合、組織のシステム管理者は必要に応じてサブ組織ごとにインテグレーションを有効または無効にできます。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このアクションにより、組織のすべてのユーザーとプロジェクトのソースの同期が無効になります。インテグレーションが有効になると、GitHub にまだリポジトリが存在していても、過去のすべての同期が失われます。</td></tr></tbody></table>