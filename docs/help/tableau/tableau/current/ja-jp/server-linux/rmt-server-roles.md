---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ad9422baf47f04b326aba1a2e537ad2eb85a044d9dfa06b924a954c92a4ed41
title: Tableau Resource Monitoring Tool (RMT) でのユーザーと認証の管理
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f65f0906a6fef7b79cc0945623d414114c369f5b950b1ed96aaf6b5e091a90d
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool (RMT) でのユーザーと認証の管理

RMT をインストールする際は、設定時に管理者ユーザーを作成します。このユーザーは、RMT サーバーですべてのタスクを実行する権限を持っています。後で他のユーザーを追加して、RMT に関連するタスクを実行できるように指定することができます。

## ローカル ユーザーの追加

ユーザーを RMT に追加するには、\[管理\] メニューをクリックして \[ユーザー\] を選択します (環境を設定していない場合、このオプションは使用できない場合があります)。

Resource Monitoring Tool に新しいユーザーを追加する方法

1. \[**Admin**\] メニューから、\[Users\] を選択します。
2. \[New User\] をクリックします。
3. ユーザー名とパスワードを入力し、サーバー ロールを適用します。
4. \[Save\] をクリックします。

## 委任されたユーザーの追加

バージョン 2023.1 以降、RMT にローカルで保存されている個別のパスワードを使用するのではなく、ドメイン アカウントの認証資格情報を使用してユーザーを認証できるようになりました。代理認証用に設定されたユーザーが RMT にサインインすると、ユーザーが入力したユーザーとパスワードを、RMT は検証のためにコンピューターのオペレーティング システム (OS) に渡します。

**注:** バージョン 2025.2 以降、委任認証に PAM 認証を使用できます。詳細については、[Tableau Resource Monitoring Tool (RMT) での PAM ベースの認証](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-authentication-PAM.htm)を参照してください。

Resource Monitoring Tool に委任された新しいユーザーを追加する方法

1. \[**Admin**\] メニューから、\[Users\] を選択します。
2. \[New User\] をクリックします。デフォルトはローカル ユーザーです。
3. \[オペレーティング システム (委任)\] を選択します。
4. ユーザー名を入力します。
    
    ユーザー名_だけを_入力してください。ドメインは含めないでください。
    
    RMT にサインインするときに、ユーザーが標準のネットワーク パスワードを入力すると、OS がこれを検証します。
5. ユーザーが持つべきサーバー ロールを選択します。サーバー ロールの詳細については、以下を参照してください。
6. \[Save\] をクリックします。

## ユーザー認証の変更

バージョン 2023.1.0 以降では、既存のユーザーをある認証タイプから別の認証タイプに変更できます。既存のユーザーの認証を変更する方法

1. 編集アイコンをクリックします。
2. 必要な認証モードを選択します。
    - オペレーティング システム (委任) モードに変更する場合は、ドメインなしで、ユーザー名のみを入力する必要があります。ユーザーは、サインイン時に自分のパスワードを提供します。RMT に保存されている既存のパスワードは削除され、復元できません。
    - RMT (ローカル) モードに変更する場合は、ユーザー名とパスワードを入力する必要があります。これらは RMT によってローカルに保存されます。
3. ユーザーに対して選択されたサーバー ロールを確認します。
4. \[**保存**\] をクリックして変更を保存します。

## Tableau Resource Monitoring Tool のサーバー ロール

Tableau Resource Monitoring Tool には、特定のタスクを実行する権限をユーザーに付与するために、ユーザーに割り当てることができるさまざまなサーバー ロールがあります。

次の表に、使用可能なロールと、各ロールを持つユーザーが実行できる操作を示します。

 
| サーバー ロール | ロールの説明 |
| --- | --- |
| Download Log Bundles (ログ バンドルのダウンロード) | ログ ファイルをダウンロードできます。 |
| Download TDS Files (TDS ファイルのダウンロード) | **.tds** ファイルをダウンロードできます。 |
| Generate Chargeback Reports (チャージバック レポートの生成) | チャージバック レポートを作成できます。 |
| Server/Environment Management (サーバー/環境管理) | すべての構成を更新するパーミッションを持ちます。 |
| User Management (ユーザー管理) | ユーザーを作成して編集できます。 |
| ウェブフック管理 | Slack 通知設定を管理します。 |

### 認証の問題のトラブルシューティング

ユーザーのサインインと認証の問題をトラブルシューティングする方法の詳細については、「[ユーザー認証のトラブルシューティング](https://help.tableau.com/current/server-linux/ja-jp/rmt-troubleshoot-user-signin.htm)」を参照してください。

## このセクションの他の記事