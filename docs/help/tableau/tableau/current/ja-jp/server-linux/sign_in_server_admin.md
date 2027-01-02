---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c73ec4b2f0cc486619ff470af8376af5312c0fd0085d93b88556a9bf1c0c6d73
title: Tableau Server 管理者エリアへのサインイン
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc6bf2facf124fe18166baebb59ee285154be9ea73d10fc690af12059068ce70
description: Sign in to the Tableau Server admin area as a server administrator.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server 管理者エリアへのサインイン

Tableau Server のサーバー管理者は、管理者設定にアクセスし、サイト、ユーザー、プロジェクトの構成や他のコンテンツ関連のタスクを行うことができます。

プロセッサー、キャッシュ、認証、分散展開、他の関連する構成など、サーバー設定を変更する場合は、[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_tsm.htm)を参照してください。

Tableau Desktop を実行している場合、Tableau Server にサインインしてコンテンツやデータ ソースのパブリッシュやアクセスを行う方法については、「[Tableau Desktop での Tableau Server へのサインイン](https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm)」を参照してください。

Tableau Server 管理者ページにサインインする方法は、次のとおりです。

1. ブラウザーを開き、サーバー URL を入力します。URL は次のようになります。
    
    `http://localhost/` (サーバー コンピューター上で直接作業している場合)
    
    `http://MarketingServer/` (サーバーの名前を知っている場合)
    
    `http://10.0.0.2/` (サーバーの IP アドレスを知っている場合)
    
    サーバーがポート 80 を使用_していない_場合は、次の例のように URL にポート番号を含める必要があります。
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ここで、`8000`、`8080`、`8888` は自身が構成したポートです。
    
    Tableau Server は、[アイデンティティ プール](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)が構成されているかどうかに応じて、以下のいずれかのページを表示します。
    
    - アイデンティティ プールが構成されていない場合、ユーザー名とパスワードを入力するページが表示されます。
        
        ![ユーザー名とパスワードのフィールドがある Tableau サインイン画面。](/tableau/current/ja-jp/server-linux/ja-jp/Img/idpools_no_landing_page.png)
    
    - アイデンティティ プールが構成されている場合、プライマリ (初期プール (TSM で構成済み)) およびセカンダリ (アイデンティティ プール) サインイン オプションを含む Tableau Server のランディング ページが表示されます。
        
        ![一般的な契約会社とコンサルタントがサインインするための個別のオプションを備えた Tableau サインイン ランディング ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/idpools_landing_page.png)
2. Tableau Server のインストール時に作成したサーバー管理者の認証資格情報を入力します。
    
    "既定" サイトのメイン ページに移動します。ここからユーザーやサイトを作成したりコンテンツを管理したりできます。

## サーバー管理者アカウントとパスワードのリセット

最初のサーバー管理者アカウントのパスワードを紛失した場合は、次のコマンドを実行します。

1. [tsm reset](https://help.tableau.com/current/server-linux/ja-jp/cli_reset_tsm.htm)
2. `tabcmd initialuser`「[initialuser](https://help.tableau.com/current/server-linux/ja-jp/tabcmd_cmd.htm#initialu)」を参照してください。

## このセクションの他の記事