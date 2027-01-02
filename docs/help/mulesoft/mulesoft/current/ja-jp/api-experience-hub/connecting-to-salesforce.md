---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ea9683f4282c6328ada8ac1309abf3e268ebf90aae72597ab9ac55aeeb098258
title: Salesforce への接続
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/connecting-to-salesforce.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/connecting-to-salesforce
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5e0e6006f13a2ed48b6ec3b4a2a86a47b301506026608ad60ba84e7a99b17a2
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# Salesforce への接続

API Experience Hub には、Experience Cloud を使用している Salesforce 組織と、管理パッケージが含まれます。管理パッケージはオンボーディングプロセス中にインストールされます。API Experience Hub 管理者、またはシステム管理者プロファイルか ​[AEH\_A​nypoint 権限セット](https://docs.mulesoft.com/jp/api-experience-hub/user-roles-permissions-and-profiles)​を持つ Salesforce ユーザーが、Salesforce 組織を Anypoint Platform 組織に接続します。管理パッケージには、Anypoint Platform 組織とやり取りするためのコンポーネントとデータオブジェクトが入っています。Salesforce システム管理者は、Salesforce から ​**\[設定\]**​ > ​**\[インストール済みパッケージ\]**​ に移動し、​**\[API Experience Hub Package\]**​ を選択することで、Salesforce 組織内で ​**API Experience Hub**​ パッケージを表示できます。

Salesforce 組織にリンクして Anypoint Platform 内に API Portal を作成するには、Salesforce Experience Cloud との接続が必要です。このプロセスは、ポータルを作成するために 1 回だけ実行する必要があります。現在、API Experience Hub のインスタンスは、1 つの Anypoint プラットフォーム組織と 1 つの Salesforce 組織にのみ接続できます。

## [](#接続アプリケーション)接続アプリケーション

API Experience Hub では、接続アプリケーションを使用して Anypoint Platform のセッショントークンを取得して Salesforce API とやり取りします。

Salesforce 組織で作成された接続アプリケーションを表示する手順は、次のとおりです。

1. Salesforce で ​**\[設定\]**​ をクリックします。
2. **\[クイック検索\]**​ ボックスに​**「アプリケーション管理」**​と入力し、​**\[アプリケーションマネージャー\]**​ をクリックします。
    
    接続アプリケーション (Anypoint\_AEH) がテーブルにリストされます。

このリリースでは、接続アプリケーションの IP 制限はサポートされません。接続アプリケーションは、組織の信頼済み IP 範囲をバイパスします。このオプションを変更すると、ポータルの作成時にエラーが発生するため、変更しないでください。詳細は、​[「トラブルシューティング」](https://docs.mulesoft.com/jp/api-experience-hub/troubleshooting)​を参照してください。

## [](#アクセスの許可)アクセスの許可

接続プロセスを実行するには、API Experience Hub に次へのアクセスを許可してください。

- ID URL サービスにアクセス
- Web ブラウザーを使用してユーザーデータを管理
- API を使用してユーザーデータを管理
- いつでも要求を実行

## [](#管理者チーム)管理者チーム

API Experience Hub 管理者チームと API Experience Hub ポータル管理者チームは接続およびリンクプロセス中に作成されます。Salesforce 組織が Anypoint Platform 組織に正常に接続されると、AEH 管理者チームが作成されます。Salesforce リンクプロセスが完了すると、AEH 管理者が割り当てられているユーザーが自動的に AEH 管理者チームに追加されます。

ポータルのスタイリング変更が保存されると、AEH ポータル管理者チームが作成されます。API Experience Hub ポータル管理者チームはアクセス管理で表示されますが、この権限はこのリリースではサポートされません。

## [](#salesforce-への接続を開始する前に)Salesforce への接続を開始する前に

- [API Experience Hub の使用開始](https://docs.mulesoft.com/jp/api-experience-hub/getting-started-with-api-experience-hub)の手順をお読みください。
- 接続先となる Salesforce 組織のシステム管理者になっているか、​AEH\_A​nypoint 権限セットを持っていることを確認してください。

## [](#salesforce-に接続する)Salesforce に接続する

この接続プロセスは、ポータルの作成時に 1 回だけ実行する手順です。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Salesforce に接続して組織をリンクできるのは、組織のシステム管理者、API Experience Hub 管理者、またはシステム管理者プロファイルか ​AEH_A​nypoint 権限セットを持つ Salesforce ユーザーのみです。</td></tr></tbody></table>

以下の手順に従って、Salesforce 組織に接続します。

1. Anypoint Platform に移動し、ユーザー名とパスワードを入力して、​**\[Sign in (サインイン)\]**​ をクリックします。
2. Anypoint Platform から ​**\[API Experience Hub\]**​ を選択します。
3. Salesforce に初めて接続する場合は、​**\[Welcome to API Experience Hub (API Experience Hub へようこそ)\]**​ ページで、​**\[Let’s Start (始めましょう)\]**​ をクリックします。
4. **\[Connect to Salesforce (Salesforce に接続)\]**​ をクリックします。
5. 本番でポータルを直接作成するには、​**\[Environment (環境)\]**​ リストから ​**\[Production (本番)\]**​ を選択します。
6. Sandbox でポータルを直接作成するには、​**\[Environment (環境)\]**​ リストから ​**\[Sandbox\]**​ を選択します。
7. Salesforce 組織のユーザー名とパスワードを入力して ​**\[Log In (ログイン)\]**​ をクリックします。
8. カスタム Salesforce ドメインがある場合は、​**\[I have a custom Salesforce domain (カスタム Salesforce ドメインがあります)\]**​ を選択してドメインアドレスを入力します。
    
    カスタムドメインを使用しておらず、選択した環境に有効な Salesforce セッションがある場合は、最初の有効なセッションを使用して Salesforce にログインします。
9. **\[Connect (接続)\]**​ をクリックします。
10. **\[Allow (許可)\]**​ をクリックして MuleSoft がデータにアクセスできるようにします。
11. 戻って別の Salesforce 組織に接続するには、​**\[Connect with another Salesforce organization (別の Salesforce 組織に接続)\]**​ をクリックします。
    
    Salesforce 組織への接続プロセスが再開されます。
12. Salesforce アクセス情報を確認し、​**\[Confirm connection (接続を確認)\]**​ をクリックします。
    
    Salesforce に接続して Salesforce Experience Cloud パッケージをインストールするプロセスが開始されます。パッケージが正常にインストールされたら、メールが届きます。

## [](#次のステップ)次のステップ

Salesforce 組織への接続が完了したら、ポータルをセットアップします。詳細は、[API Portal のセットアップ](https://docs.mulesoft.com/jp/api-experience-hub/setting-up-the-api-portal)を参照してください。

## [](#関連情報)関連情報

- [ユーザーロール、権限、およびプロファイル](https://docs.mulesoft.com/jp/api-experience-hub/user-roles-permissions-and-profiles)
- [権限の割り当て](https://docs.mulesoft.com/jp/api-experience-hub/assigning-permissions)
- [Sandbox の操作](https://docs.mulesoft.com/jp/api-experience-hub/working-with-sandboxes)
- [トラブルシューティング](https://docs.mulesoft.com/jp/api-experience-hub/troubleshooting)