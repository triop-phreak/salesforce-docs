---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b26349e4eeca997ea49d631e230baeac82e059e981ff238beebfd6ce0fb29b8c
title: マルチノード アップグレード -- アップグレード スクリプトの実行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c50cf66fc764149d7a2d3b18cf6d0658627129e98a0deec63c4f8c5f2b716a8e
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# マルチノード アップグレード -- アップグレード スクリプトの実行

**重要な注意事項:** Active Directory 認証を使用する環境では、アップグレード スクリプトを実行するアカウントはドメイン ユーザーである必要があります。また、このユーザーは最初のノードのローカル管理者グループのメンバーである必要もあります。ドメインの一部ではないローカル アカウントでスクリプトを実行すると、Active Directory 通信エラーが発生します。

## アップグレード スクリプトの実行

1. _クラスター内のすべてのノード_に新しいバージョンをインストールしたら、最初のノードでアップグレード スクリプトを実行しします。
    
    スクリプトの実行時に Tableau Server が停止していない場合、スクリプトによりサーバーが停止していないことが通知され、サーバーの停止が提案されます。スクリプトを実行する前に、`tsm stop` コマンドを使用してサーバーを停止することもできます。アップグレードを完了するには、Tableau Server を停止する必要があります。
    
    含める必要があるオプションは、アップグレードするバージョンによって異なります。
    
    - バージョン 2019.3 以降:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        ここで、`<version_code>` はアップグレードしている新しいバージョンの正式名です (例: `scripts.20183.18.1128.2033`)。
        
        バージョン 2019.3.0 以降では、2019.2.x 以降からアップグレードすると、ログインしているアカウントを使用してスクリプトが実行されます。プロンプトが表示される場合は、パスワードを入力します。詳細については、[変更箇所 - アップグレード前に知っておく事柄](https://help.tableau.com/current/server-linux/ja-jp/upgrade_know_before.htm#NoPasswordUpgrade-19-3)を参照してください。`-u` オプションを使用し、最初のノードがインストールされているコンピューターで管理パーミッションを持つユーザーを指定すると、管理パーミッションを持つ別のユーザーを指定できます。管理ユーザーのパスワードを求めるプロンプトが表示されます。
    - バージョン 2018.1 からバージョン 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        ここで、`<version_code>` は、アップグレードしている新しいバージョンの正式名です (例: `scripts.20183.18.1128.2033`)。また、<`system_admin`\> は、最初のノードがインストールされているコンピューターで管理パーミッションを持つユーザーです。管理ユーザーのパスワードを求めるプロンプトが表示されます。
        
        この `-u` オプションは 2018.1 以降追加されました。詳細については、[変更箇所 - アップグレード前に知っておく事柄](https://help.tableau.com/current/server-linux/ja-jp/upgrade_know_before.htm#2018-1-upgrade-tsm)を参照してください。
    
    `upgrade-tsm` スクリプトで使用できるすべてのオプションを表示するには、`-h` オプションを使用します。例は次のとおりです。 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. アップグレードが完了したら、ターミナル セッションを終了し、もう一度ログインします。これにより、セッションで更新された TSM バージョンが使用されるようになります。
3. Tableau Server を起動します。
    
    `tsm start`

続けて、「[Tableau Server のアップグレードの確認](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-baseline-verify-ug.htm)」を行います。