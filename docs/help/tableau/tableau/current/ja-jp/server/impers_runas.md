---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f65cddd64737b4514b0dccf99e10d77a33e936aa25feeeaab38ee105b8177e6e
title: 実行サービス アカウントでの擬装
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/ja-jp/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95bc029ae9f787fe92fc139c51b30b8e24cb19a11f9a76680ae59de1843cc10e
description: Configure SQL Server impersonation using a Run As service account.
---
[メイン コンテンツに進む](#main-content)

# 実行サービス アカウントでの擬装

擬装を行うときは、\[実行するアカウント名\] サービス アカウントを介した擬装をお勧めします。\[実行するアカウント名\] サービス アカウントとは、Tableau Server をホストしているマシンで Tableau Server サービスを実行できる Active Directory ユーザー アカウントです ([実行サービス アカウント](https://help.tableau.com/current/server/ja-jp/runas.htm) を参照)。この同じアカウントが、SQL Server のデータベース ユーザー アカウントに対する IMPERSONATE パーミッションを持っている必要があります。データ セキュリティの観点から、Tableau Server の実行サービス アカウントを擬装に使用することにより、管理者はほとんどの制御を行うことができます。

実行ユーザー アカウントの擬装を設定するには

1. インストールの際に Tableau Server を構成する場合、アイデンティティ ストアとして Active Directory を選択し、実行サービス アカウントとして IMPERSONATE パーミッションを使用してユーザー アカウントを指定します。[初期ノード設定の構成](https://help.tableau.com/current/server/ja-jp/config_general.htm)を参照してください。
    
    Active Directory を使用するよう構成しているアイデンティティ ストアを使用して Tableau Server をインストールした場合、インストール後に実行サービス アカウントを設定できます。[実行サービス アカウントの変更](https://help.tableau.com/current/server/ja-jp/runas_acct.htm)を参照してください。
2. Tableau Desktop でワークブックを作成します。データ接続を作成するときは、\[Windows NT 統合セキュリティを使用する\] をオンにして、ワークブックから SQL Server データベースへのライブ接続を行います。
    
    ![Windows NT 統合セキュリティを使用してサーバーにログオンするオプションが選択された SQL Server 接続構成ウィンドウ。](/tableau/current/ja-jp/server/ja-jp/Img/impers_runas_nt.png)
3. Tableau Desktop でワークブックを Tableau Server にパブリッシュします (\[サーバー\] > \[ワークブックのパブリッシュ\])。
4. \[パブリッシュ\] ダイアログ ボックスで \[認証\] をクリックし、\[認証\] ダイアログ ボックスでドロップダウン リストから \[サーバーの実行アカウント経由で擬装\] を選択します。
    
    ![「サーバーの実行アカウント経由で擬装」オプションが丸で囲まれた認証ダイアログ ボックス。](/tableau/current/ja-jp/server/ja-jp/Img/impers_runas_publish.png)
5. \[OK\] をクリックします。
6. Tableau Server にユーザーとしてサインインして、接続をテストします。ビューをクリックしたときに、データベースの認証資格情報が要求されず、そのユーザーへの表示が許可されているデータのみが表示される必要があります。