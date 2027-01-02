---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34f164e5887f8531d33fd5747db2168ae0f9ddc600ea0d61f93353dd1a33db3b
title: Tableau と Slack の統合
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/slack_admin.md
canonical_url: https://help.tableau.com/current/online/ja-jp/slack_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 490da4bf789f1d4b5f1b932446908b48aab60744c1d91ab9dce57c581e2ae542
description: Integrate a Tableau site with a Slack workspace.
---
[メイン コンテンツに進む](#main-content)

# Tableau と Slack ワークスペースの統合

Tableau Server と Tableau Cloud は、バージョン 2021.3 以降、Tableau App for Slack との統合をサポートするようになりました。これにより、Slack ワークスペースで作業をしているチームメイトは、まさにその作業環境で、Tableau スナップショットを共有し、Tableau コンテンツを検索し、Tableau データに関する通知を受信することができます。

Tableau App for Slack を使用すると、Tableau サイトを Slack ワークスペースに接続できます。これを有効にすると、Tableau ユーザーは次のことができます。

- コンテンツがチームメイトに共有されたとき、コメントでメンションされたとき、データドリブン アラートでデータが所定のしきい値に達したときに、Slack で通知を受信できます。Tableau Cloud のサイト管理者または Tableau Server のサーバー管理者がサイトで通知を有効にしていれば、ユーザーは[アカウント設定](https://help.tableau.com/current/pro/desktop/ja-jp/useracct.htm)を構成することで、どの通知を Slack で受信するかを制御できます。
- Tableau の URL を Slack に貼り付けると Viz のプレビューが表示されるため、ユーザーはデータ関連のコンテンツを Slack のコンテキストで直接共有できます。
- Slack の DM およびチャネルで、Tableau ビューまたはワークブックを検索できます。
- Tableau App for Slack から最近使用したアイテムとお気に入りにアクセスできます。

詳細については、「[Tableau App for Slack を使用した通知の受信、検索、共有](https://help.tableau.com/current/pro/desktop/ja-jp/slack_tableau.htm)」を参照してください。

**注:**: サイトで機能がオフになっている場合、一部の通知設定は使用できない場合があります。例えば、\[ユーザーの表示状態\] が \[制限付き\] に設定されている場合、通知はオフになります。詳細については、「[サイト設定リファレンス](https://help.tableau.com/current/online/ja-jp/sites_add.htm)」および「[サイト ユーザーの表示状態の管理](https://help.tableau.com/current/online/ja-jp/user_visibility.htm#user)」を参照してください。

Tableau サイトと Slack を統合するには、いくつかの設定手順を実施する必要があります。手順のいくつかは Tableau サイト側で必要であり、いくつかは接続先の Slack ワークスペース側で必要です。この概要では、Tableau Cloud のサイト管理者または Tableau Server のサーバー管理者と、Slack ワークスペースの管理者の両方の手順を説明します。

**要件**

Slack で Tableau を有効にするには、Slack ワークスペースの管理者と、Tableau Cloud のサイト管理者または Tableau Server のサーバー管理者の両方が必要です。

## Tableau Cloud サイトを Slack ワークスペースに接続する

Tableau Cloud サイト管理者は、1 つまたは複数の Tableau Cloud サイトを 1 つの Slack ワークスペースに接続できます。ただし、1 つの Tableau サイトを複数の Slack ワークスペースに接続することはできません。接続するには次のタスクを実施します。

- **Tableau サイト管理者**: Tableau のサイト設定を介して、Slack ワークスペースへアクセス権をリクエストします。
- **Slack ワークスペース管理者**: Slack ワークスペースへのアクセス許可を求める Tableau 管理者からの要求を承認することで、Tableau App for Slack を Slack ワークスペースに追加します。
- **Tableau サイト管理者**: Tableau サイトを Slack に接続します。

### ステップ 1: Slack ワークスペースへアクセス権をリクエストする

**Tableau サイト管理者**

1. Slack に接続しようとしているサイトにサインインします。サイトの \[**設定**\] ページで、\[**統合**\] タブを選択します。  
    ![Tableau サイト設定の統合タブ](/tableau/current/ja-jp/online/ja-jp/Img/slack_settings.png)
2. \[**Slack 接続**\] で、\[**Slack に接続**\] を選択します。  
    プロンプトに従って、Slack ワークスペースにサインインします。
3. Tableau App for Slack のインストールをリクエストします。このリクエストは Slack ワークスペース管理者に送信されます。必要に応じて、ワークスペース管理者にメッセージを追加できます。
4. **\[送信\]** を選択します。
    
    Slack 管理者は、リクエストの通知を受け取ります。このプロセスの詳細については、Slack のドキュメントにある[「Slack 管理の管理者ガイド」](https://slack.com/resources/slack-for-admins/app-management)を参照してください。
    
    リクエストが承認されると、Slackbot (Slack の通知センター) から通知されます。

### ステップ 2: Tableau App for Slack を Slack ワークスペースに追加する

**Slack ワークスペース管理者**

\[アプリの管理\] で Tableau サイト管理者からの要求を承認して、Tableau App for Slack を Slack ワークスペースに追加します。

詳細については、Slack のドキュメントにある[「Slack 管理の管理者ガイド」](https://slack.com/resources/slack-for-admins/app-management)を参照してください。

### ステップ 3: Tableau サイトを Slack に接続する

**Tableau サイト管理者**

Slack ワークスペース管理者が Tableau アプリケーションを承認すると、Tableau 管理者は Tableau サイトへのアプリの接続を最後まで実施できます。

1. サイトの \[**設定**\] ページから、\[**統合**\] タブを選択します。  
    ![Tableau サイト設定の統合タブ](/tableau/current/ja-jp/online/ja-jp/Img/slack_settings.png)
2. \[**Slack 接続**\] で、\[**Slack に接続**\] を選択します。
3. プロンプトに従って、Slack ワークスペースにサインインします。
4. **\[許可\]** を選択して、Tableau サイトが Slack ワークスペースにアクセスできるようにします。

これで、Tableau サイトと Slack ワークスペースが接続されました。

## Tableau サイトを Slack から切断する

サイト管理者は、サイト設定の \[**統合**\] タブで \[**Slack から切断**\] を選択することで、Slack ワークスペースから Tableau サイトを切断できます。ユーザーはしばらくの間、引き続き通知を受け取ります。ステップ 2 で追加した OAuth クライアントの情報は保持され、必要に応じて新しいワークスペースに接続するために使用できます。

Slack ユーザーは、Tableau App for Slack の \[**ホーム**\] タブから \[**Tableau から切断**\] を選択することで、Slack から切断できます。

## Tableau App for Slack を更新する

Tableau App for Slack の新しいバージョンが利用可能になった場合は、アプリケーションを更新してアプリのパフォーマンスを維持し、新しい機能を使用することをお勧めします。

Tableau App for Slack を更新するには、以下を実施します。

1. サイトの \[**設定**\] ページから、\[**統合**\] タブを選択します。  
    ![Tableau サイト設定の統合タブ](/tableau/current/ja-jp/online/ja-jp/Img/slack_settings.png)
2. \[**Slack 接続**\] で、\[**Slack に接続**\] を選択します。
3. \[**更新**\] を選択します。

**注:** Tableau 管理者によって適用されたアプリの更新は、同じワークスペースに接続されているすべての Tableau サイトに影響します。

## Tableau App for Slack のトラブルシューティング

[Slack ワークスペースのアプリ承認を管理する](https://slack.com/help/articles/222386767-Manage-app-approval-for-your-workspace)ことがベスト プラクティスです。ただし、Slack ワークスペースで管理者以外のユーザーがアプリを削除できる場合、ユーザーがサイトの Slack 用 Tableau アプリを削除できる可能性があります。このシナリオでは、他のユーザーには Tableau App for Slack が表示されますが、その機能は期待どおりに動作しません。この問題を解決するには、Slack 管理者に Tableau App for Slack をアンインストールしてから再インストールしてもらいます。次に、管理者に手順に従って Slack を Tableau サイトに接続してもらいます。

Tableau リンクのプレビューが Slack で表示されない場合は、Tableau アプリで **files:read** トークンが [Slack パーミッション スコープ](https://api.slack.com/scopes)の**ボット**を許可していることを確認してください。