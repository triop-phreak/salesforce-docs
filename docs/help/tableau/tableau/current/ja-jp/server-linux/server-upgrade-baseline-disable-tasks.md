---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47b7650c5ccb32216ae9e1b50cf5a354aa87057de816f7fb6917a8a1bb070880
title: サーバー アップグレード - スケジュールされたタスクの無効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 912f94f6eba3112e31848e3725145e152fcded61b9c5717ffae3d3090083ecf9
description: Disable scheduled tasks before upgrading Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サーバー アップグレード - スケジュールされたタスクの無効化

**重要:** アップグレードを実行する前に、スケジュールされたタスクを無効にすることをお勧めします。これにはデータ コンテンツのすべての更新も含まれ、アップグレード前のバックアップを作成する前に実行する必要があります。これには、REST API ベースの抽出更新や tabcmd の使用によって開始されるジョブなど、Tableau Server の外部でトリガーされるジョブの無効化が含まれる場合があります。

スケジュールされた抽出更新、フロー、サブスクリプションをすべて無効にするには、次の手順を実行します。

1. Tableau Server 管理者として [Tableau Server 管理者エリアへのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_server_admin.htm)。
2. サーバー全体の \[スケジュール\] ページに移動します。
    
    - (既定の) サイトが 1 つしかない Tableau Server で、左ペインの \[スケジュール\] をクリックします。
    - 複数のサイトがある Tableau Server では、左側のペインの上部にあるドロップダウン メニューで \[すべてのサイトの管理\] をクリックし、\[スケジュール\] をクリックします。
3. \[スケジュール\] ページで、\[すべて選択\] をクリックします。
4. \[アクション\] メニューで \[無効にする\] を選択し、表示されるプロンプトで \[無効にする\] をクリックします。

続けて、「[単一サーバーのアップグレード -- セットアップの実行](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-baseline-singlenode-setup.htm)」または「[マルチノード アップグレード -- セットアップの実行](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-baseline-multinode-setup.htm)」を行います。