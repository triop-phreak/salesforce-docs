---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8493eb2528fff9a19a16c85b1d036ef99010ee47dfd10e37658f19de6eb8d252
title: Resource Monitoring Tool のアップグレード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2eba3d71499986525a0dca5c3fa5edc5c53dfb6c7ead6928b6f2d0c0d0415a6c
description: Upgrade an existing installation of the Tableau Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Resource Monitoring Tool のアップグレード

次の手順を実行して、Tableau Resource Monitoring Tool の既存のインストールをアップグレードします。

当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。場面に応じて用語を変更すると重大な影響につながる可能性があるため、既存の用語を維持します。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスには、これらの用語が引き続き使用されます。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

**注:**Resource Monitoring Tool は、インプレース アップグレードを実行し、現在のインストールを新しいバージョンにアップグレードします。アップグレードの**前に**既存のインストールをアンインストールしないでください。

## アップグレードに関する注意

**アップグレード プロセスを開始する前に、次の点を考慮してください。**

1. 2025.3.6 リリース以降、Tableau Resource Monitoring Tool (RMT) インストーラーには、アップグレード前後の環境を自動的に検証するヘルスチェックスクリプトが含まれています。これらのスクリプトは、自動的に実行するうえで追加の設定や権限を必要としません。手動で実行することもできます。詳細については、「[RMT アップグレードのヘルス チェック スクリプト](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-upgrade-health-scripts.htm)」を参照してください。
2. 外部リポジトリ (PostgreSQL) または外部メッセージ キュー サービス (RabbitMQ) の使用に移行する場合は、以下のトピックにあるアップグレードに関するベスト プラクティスのセクションを必ず確認してください。
    - 外部リポジトリ用 [アップグレードのベスト プラクティス](https://help.tableau.com/current/server-linux/ja-jp/rmt-external-repo.htm#upgrade-external-repo)
    - 外部メッセージ キューの[アップグレードのベスト プラクティス](https://help.tableau.com/current/server-linux/ja-jp/rmt-external-messagequeue.htm#upgrade-messagequeue)
3. バージョン 2022.3 より、Tableau Resource Monitoring Tool には、RMT サーバーとエージェント間の暗号化通信が組み込まれています。ただし、TLS を有効にするには、すべてのエージェントで `rmtadmin rotate-mq-certificates` を実行する必要があります。RMT サーバーと同じマシンでローカルに構成されている RabbitMQ が対象となります。この方法の詳細については、「**RabbitMQ の TLS を有効にするアップグレードのステップ**」を参照してください。
4. アップグレード中にマシンの再起動が必要になる場合があります。これは通常、ファイルがロックされていて、インストーラーによって更新できない場合に発生します。必要に応じて、インストーラーからプロンプトが表示されます。そのため、アップグレードは勤務時間外に行うことを検討してください。
5. 場合によっては、Resource Monitoring Tool でデータベースが変更されます。そのような場合は、アップグレード プロセスにデータベースの移行が含まれる可能性があります。データベースの移行を行う場合、RMT サーバーの Web ページの上部に、プロセスを完了するための時間の見積もりと共にメッセージ バナーが表示されます。スクリーン ショットの例を次に示します。
    
    ![Tableau Resource Monitoring Tool のデータベースには、移行が 42% 完了していることが示されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-upgrade-db-migration-collapsed.png)
    
    バナーを展開すると、アップグレードの影響の詳細を確認できます。変更は各リリースに固有のものであり、表示される詳細はリリースに固有のものです。
    
    ![Tableau Resource Monitoring Tool のデータベースには、移行が 42% 完了していることが詳細とともに表示されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-upgrade-db-migration-details.png)
6. Resource Monitoring Tool は、Tableau Server バージョンと下位互換性がありますが、上位互換性はありません。つまり Resource Monitoring Tool のバージョンは、監視している Tableau Server のバージョン以降である必要があります。
    
    互換性の理由から、最初に Resource Monitoring Tool をアップグレードしてから、Tableau Server のアップグレードを行うことをお勧めします。詳細については、[Tableau Server との製品互換性](https://help.tableau.com/current/server-linux/ja-jp/rmt-getting-started.htm#compat_table)を参照してください。

## Resource Monitoring Tool のアップグレード方法

Resource Monitoring Tool のインプレース アップグレードを行うことをお勧めします。Resource Monitoring Tool をアンインストールして新しいバージョンのデータベースをインストールすると、データが破損する可能性があるため、前のバージョンを再インストールしてアップグレード プロセスをもう一度行うよう促されます。

1. アップグレードを開始する前に、ブラウザーで Resource Monitoring Tool にログインし、動作していることを確認します。
2. 新しいバージョンの RMT サーバー パッケージを RMT サーバー マシンにコピーします。
3. RMT エージェントがインストールされているマシンに新しいバージョンの RMT エージェント パッケージをコピーします。RMT エージェントは、監視している Tableau Server ノードにインストールされます。
4. RMT エージェント サービスを実行している各 Tableau Server ノードで、tabrmt-agent ユーザーに切り替えて、RMT エージェント サービスを停止します。
    
    sudo su --login tabrmt-agent
    rmtadmin stop
    exit
5. RMT サーバーで tabrmt-master ユーザーに切り替えて、次のコマンドを実行して RMT サーバー サービスを停止します。
    
    sudo su --login tabrmt-master
    rmtadmin stop
    exit
6. 名前に tabrmt が含まれる実行中のプロセスがなくなるまで待機してから、次のステップに進みます。
    
    注: サービスが停止されたら、ベスト プラクティスとして、サービスの停止後に tabrmt-agent か tabrmt-master のいずれかを使用した Resource Monitoring Tool プロセスが実行されていないかどうかを確認してください。これには、PostgreSQL や RabbitMQ は含まれません。次のコマンドを使用するとステータスを確認できます。
    
    `rmtadmin status`
7. RMT サーバーでコマンドのアップグレードを実行します。これにより、既存のバージョンが新しいバージョンにアップグレードされます。
    
    **CentOS を含む、RHEL のようなディストリビューションの場合:**
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    **Ubuntu ディストリビューションの場合:**
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
8. RMT サーバーがアップグレードされたら、次のコマンドを実行して、すべての RMT エージェントをアップグレードします。
    
    **CentOS を含む、RHEL のようなディストリビューションの場合:**
    
    `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    
    **Ubuntu ディストリビューションの場合:**
    
    `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
9. RMT サーバーとエージェントが実行中であることを確認します。アップグレードの完了後に RMT サーバーとエージェントが自動的に再起動しない場合は、再起動してください。
10. RMT エージェントがアップグレードされたことを確認するには、ブラウザーで Resource Monitoring Tool にログインしてから **Admin** メニューに移動し、**Environments**を選択します。**Edit Environment** アイコンをクリックして、環境の詳細を表示します。**Servers** タブに、RMT エージェントのバージョンが表示されます。これは、複数ノードの Tableau Server クラスターを使用している場合に、どの RMT エージェントがアップグレードされているかを特定する場合に役立ちます。

### RabbitMQ の TLS を有効にするアップグレード ステップ

2022.3 より前のバージョンのエージェントは、RabbitMQ メッセージ キュー サービスへの暗号化されていない接続を使用して通信していたため、バージョン 2022.3 以降にアップグレードする場合は、それらのエージェントを更新して、新しい安全な接続の詳細を使用する必要があります。これを行うには、次のステップに従います。

1. 上記のセクションで説明したアップグレード ステップを完了したら、次のコマンドを実行してすべてのエージェントを停止させます。
    
    `rmtadmin stop --agent`
2. 次のコマンドを実行して、使用する環境のブートストラップ ファイルをダウンロードします。
    
    `rmtadmin bootstrap-file --env<myenvironment> --filename <The absolute or relative path including the file name>`
3. エージェントがインストールされている各マシンで、次のコマンドを実行します。
    
    `rmtadmin rotate-mq-certificate <BOOTSTRAP_FILE> --username=<RMT Server Username> --password-file=<RMT Server Password file name>`
4. `rmtadmin rotate-mq-certificate` コマンドを正常に実行したら、各エージェント マシンを再起動します。

### 実行可能なユーザー

Resource Monitoring Tool をアップグレードするには、次のパーミッションが必要です。

- sudo へのフル アクセス権を持つユーザー アカウント
- Tableau Server 管理者。
- Resource Monitoring Tool 管理者。

## このセクションの他の記事