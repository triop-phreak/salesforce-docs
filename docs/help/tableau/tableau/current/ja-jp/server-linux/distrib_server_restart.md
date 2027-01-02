---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f42f0f89bfb3fb5e8d5959f6d0259b007d53c424ca9d27c1f80aee84c5789753
title: 複数ノード Tableau Server コンピューターの再起動
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 633e14dc5aaa01f2c19bd2257f0ea60b4055d2ea6b3b639b567f278b3edff8e0
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[メイン コンテンツに進む](#main-content)

# 複数ノード Tableau Server コンピューターの再起動

Tableau Server の分散インストールを実行しているコンピューターを再起動するには、いくつかの特定のステップに従う必要があります。

Tableau Server の分散インストールを実行しているコンピューターを再起動するには:

1. Tableau Server を停止します。これを実行する手順は以下のとおりです。
    
    1. 最初のノードで、ターミナル セッションを開きます。
    2. 以下の tsm コマンドを実行します。
        
        tsm stop
    3. Tableau Server が停止するまで待機します。
2. 追加ノードのコンピューターを再起動します。これらは、TSM コントローラを実行しているコンピューターを_除く_他のすべてのコンピューターです。
3. 各追加ノードが完全に再起動するまで待機します (そこにインストールされている Tableau サービス マネージャー (TSM) も含む)。
4. 第一ノードのコンピューター (TSM コントローラを実行しているコンピューター) を再始動します。ノードが完全に再起動され、Tableau Serverが実行されると、各追加ノードへの接続が復元されます。