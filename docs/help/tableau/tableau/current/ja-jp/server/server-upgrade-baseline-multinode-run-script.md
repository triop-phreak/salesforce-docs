---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de066a51cbad4d36af15f808ff22a73bfd0e1a781d80d3700b52847987f5868a
title: マルチノード アップグレード -- アップグレード スクリプトの実行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 280901a9894dddd6e39510675bb0e2419e4cab24c31e6c5518bc762b1ab8545a
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# マルチノード アップグレード -- アップグレード スクリプトの実行

**重要な注意事項:** Active Directory 認証を使用する環境では、アップグレード スクリプトを実行するアカウントはドメイン ユーザーである必要があります。また、このユーザーは最初のノードのローカル管理者グループのメンバーである必要もあります。ドメインの一部ではないローカル アカウントでスクリプトを実行すると、Active Directory 通信エラーが発生します。

## アップグレード スクリプトの実行

1. _クラスター内のすべてのノード_に新しいバージョンをインストールしたら、最初のノードでアップグレード スクリプトを実行しします。Tableau Server が実行中の場合、それを中止するようスクリプトにより通知がされます。アップグレード スクリプトを実行するには、Tableau Server を停止する必要があります。
    
    最後のセットアップ画面がまだ開いている場合は、\[アップグレード スクリプトを自動的に起動する\] を選択すると、コマンド ペインが開いてスクリプトを実行できます。あるいは、コマンド プロンプトから直接スクリプトを実行できます。
    
    **注:** アップグレード スクリプトが失敗した場合、失敗の詳細がコマンド ウィンドウに表示されるので、もう一度スクリプトを実行してアップグレードを試みることができます。スクリプトは失敗した時点で再起動します。これにより時間を節約でき、アップグレードが失敗した場合でもすぐにステップを開始できます。詳細については、[アップグレードが失敗する](https://help.tableau.com/current/server/ja-jp/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting)を参照してください。
    
    - アップグレード スクリプトをセットアップ プログラムから実行する方法。
        
        1. \[アップグレード スクリプトを自動的に起動する\] を選択し、\[OK\] をクリックします。
            
            ![Tableau Server のアップグレードがまだ進行中であることを示すダイアログ ボックス。](/tableau/current/ja-jp/server/ja-jp/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. コマンド ウィンドウが開いてスクリプトが実行されます。ローカル管理者権限を持つユーザーとしてログインしているため、スクリプトはお使いの認証資格情報を使用して実行されます。プロンプトが表示される場合は、パスワードを入力します。
        
        \[OK\] をクリックすると、\[セットアップ プログラム\] ダイアログが閉じます。アップグレード スクリプトを自動的に起動するオプションをオフにした場合は、コマンド ラインから手動でスクリプトを実行する必要があります。
    - アップグレード スクリプトをコマンド プロンプトから実行するには、
        
        1. 管理者としてコマンド プロンプトを開きます。
            
            セットアップ プログラムによって新しいインストールのパスが更新されるため、新しいコマンド ウィンドウを開く必要があります。
        2. インストールしたばかりの新しいバージョンの scripts ディレクトリに移動します。
            
            既定のディレクトリは次のとおりです。
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. アップグレード スクリプトを実行します。
            
            `upgrade-tsm`
            
            ローカル管理者権限を持つユーザーとしてログインしているため、スクリプトはお使いの認証資格情報を使用して実行されます。プロンプトが表示される場合は、パスワードを入力します。`--username` および `--password` オプションを使用して別のユーザーおよびパスワードを指定できます。
            
            upgrade-tsm スクリプトのすべてのオプションを参照するには、`-h` オプションを使用します。
            
            `upgrade-tsm -h`
        
        アップグレード スクリプトは完了するまでしばらく時間がかかります。
2. アップグレード スクリプトが完了したら、Tableau Server を起動します。これは TSM Web UI、またはコマンド プロンプトから実行可能です。
    
    - TSM で、\[Tableau Server が停止しています\]、および \[Tableau Server の起動\] をクリックします。
        
        ![\[Tableau Server の起動\] オプションが選択されたドロップダウン メニュー。](Img/tsm-ui-start-server.png)
    - コマンド プロンプト:
        
        1. 管理者として新しいコマンド プロンプトを開きます。
        2. 以下のコマンドを入力します。
            
            `tsm start`

続けて、「[Tableau Server のアップグレードの確認](https://help.tableau.com/current/server/ja-jp/server-upgrade-baseline-verify-ug.htm)」を行います。