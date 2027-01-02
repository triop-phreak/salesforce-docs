---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4ff9568b393d9c722bef976c8c0b60ef897deacab92f89875d547754a364366
title: アウトバウンド プライベート接続の一覧表示と共有
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/ja-jp/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1aa1e4fe70e4dfb84c7811ebee7d0439edb180a2881d8706c1841fa32290821b
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# アウトバウンド プライベート接続の一覧表示と共有

## Cloud 管理者

Cloud 管理者は、Tableau Cloud Manager (TCM) の \[設定\] にある \[プライベート接続\] タブを使用して、すべてのプライベート接続を表示できます。

- Tableau Cloud Manager (TCM) にログインします。
- \[設定\] に移動します。
- \[プライベート接続\] タブを選択します。

![Cloud 管理者用のプライベート接続の表](/tableau/current/ja-jp/online/ja-jp/Img/private_connect_cloud_admin_private_connection_table.png)

TCM 設定のプライベート接続のリストには、状態やサイトの割り当てに関係なく、すべてのプライベート接続が含まれます。

\[プライベート接続\] タブが表示されない場合は、Tableau アカウント マネージャーに相談し、Tableau Cloud を Enterprise または Tableau+ ライセンス エディションで使用しており、プライベート接続のエンドポイント アドオン ライセンスが少なくとも 1 つあることを確認してください。

## サイト管理者

サイト管理者は、サイトの \[設定\] にある \[プライベート接続\] タブを使用して、使用可能なプライベート接続を表示できます。

1. Tableau Cloud サイトにログインします。
2. \[設定\] に移動します。
3. \[プライベート接続\] タブを選択します。

![サイト管理者用のプライベート接続の表](/tableau/current/ja-jp/online/ja-jp/Img/private_connect_site_admin_private_connection_table.png)

\[プライベート接続\] タブが表示されない場合、またはプライベート接続のリストが不正確または不完全と思われる場合は、Cloud 管理者に問い合わせてください。

## Creator とプライベート接続を共有する

Creator は、AWS にホスティングされたデータに接続するために、プライベート接続の \[接続アドレス\] を必要としています。Cloud 管理者とサイト管理者は、プライベート接続の表から \[接続アドレス\] を取得し、それを Creator または Creator をサポートするグループに渡します。完全なアドレスは、多くの場合長いために切り捨てられます。\[接続アドレス\] をコピーするには、\[アクション\] メニュー (...) で以下を実行するのが最も簡単です。

1. プライベート接続のリストでプライベート接続を見つけます。
2. \[アクション\] メニュー (...) で \[接続アドレスのコピー\] を選択し、完全な \[接続アドレス\] をクリップボードにコピーします。
3. 接続アドレスを Creator と共有します。
    
    **注:** 接続アドレスをそのまま共有してください。アドレスに`https://` やその他の要素は追加しないでください。

ワークブックとデータ ソースの接続ダイアログで、Creator は他のサーバー名と同様にプライベート接続の \[接続アドレス\] を入力します。Creator は、通常の非プライベートの場合の接続と同じように、接続ダイアログのその他のフィールド (ポート、データベース名、認証など) に入力します。