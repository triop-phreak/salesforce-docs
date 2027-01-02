---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d4bce53a59e8e32e06036e43eafd0d3e3b4123fc80efe46a03100c114e27877
title: Tableau Resource Monitoring Tool の外部リポジトリ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-external-repo.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-external-repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dd50a366e898ca832d579bc43200c181011754e5af1f1c65bec4b75895f5a8a
description: Configure an external PostgreSQL repository for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool の外部リポジトリ

Tableau Resource Monitoring Tool は PostgreSQL データベースをリポジトリとして使用し、パフォーマンスや使用状況に関する情報を提供するために使用される Tableau Server の監視データを収集して保存します。このデータベースは Tableau Server データベースから分離されています。

2022.3 リリース以前は、この PostgreSQL リポジトリは、RMT サーバーを使用するマシンに RMT サーバーとともに自動的にインストールされ、これ以外のオプションはありませんでした。バージョン 2022.3 から、ローカルにインストールされたデータベースの代わりに、外部でホストされている PostgreSQL データベースを使用するように RMT サーバーを再構築できるようになりました。RMT サーバーが外部でホストされている PostgreSQL データベースを使用するように構成されている場合、これを外部リポジトリと呼びます。

外部リポジトリをホストするプラットフォームとして、AWS RDS インスタンスがサポートされています。リポジトリ データベースを外部でホストすることで、RMT サーバーのリポジトリ コンポーネントの可用性、バックアップ、および災害復旧を管理することができます。

この外部リポジトリを構成するオプションが追加されたことにより、RMT サーバーを次のように構成することができます。

- **ローカルにインストールされたリポジトリの使用を継続する**: RMT サーバーとともに同じマシンに自動的にインストールされている PostgreSQL データベースを RMT サーバーのリポジトリとして使用します。この構成にこれ以上の変更を加えることはありません。
- **RMT サーバーが外部リポジトリを使用するように構成する**: RMT が使用する PostgreSQL データベースを RMT サーバーの外部でホストします。この場合、インストール後にいくつかの構成を変更する必要があります。現在、PostgreSQL データベースのホスティング プラットフォームとして、AWS RDS インスタンスのみがサポートされています。

外部リポジトリを設定および管理するためには、AWS RDS プラットフォームと PostgreSQL データベースをよく理解する必要があります。プラットフォームに関する説明は、[AWS サイトのドキュメント](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html)を参照することをお勧めします。

また、Resource Monitoring Tool の外部リポジトリの構成を設定し、管理する方法も知っておく必要があります。このトピックでは、以下のセクションでその方法を取り上げます。

## Resource Monitoring Tool の新規インストール

このセクションで説明する内容は、新規にインストールされた Resource Monitoring Tool に適用されます。RMT の既存の展開があり、外部リポジトリ構成に移行したい場合は、このトピックの「[既存の Resource Monitoring Tool インストール](#Migratin)」のセクションを参照してください。

RMT サーバーをインストールすると、RMT サーバーを使用するマシンにリポジトリ データベースが自動的にインストールされます。外部リポジトリの構成プロセスは、インストール後に行う構成です。ここで、外部でホストされている PostgreSQL データベースを使用するように RMT サーバーを再度構成します。

以下のステップに従い、Resource Monitoring Tool をインストールし、外部リポジトリを使用するように RMT サーバーを構成し直します。

1. **外部リポジトリを作成する:** 以下の推奨事項に従って、外部リポジトリをホストする RDS インスタンスを作成します。
    
    - **PostgreSQL インスタンスの最小推奨仕様:**
        
        - db.m6g.2xlarge (8 vcpu、32 GiB RAM)
        - SSD ストレージ、ディスク空き容量 500GB
    - **インスタンスの構成値**
        - 最大ワーカー プロセス数: 合計論理プロセッサー数
        - Gather 当たりの最大ワーカー数: Min(合計論理プロセッサー数/2、4)
        - 最大パラレルワーカー数: 合計論理プロセッサー数
        - 最大パラレル メンテナンス ワーカー数: Min(合計論理プロセッサー数/2、4)
        - 共有バッファ: 合計メモリ量/4
        - 有効キャッシュ サイズ: 合計メモリ量の 75%
        - メンテナンス作業用メモリ: 合計メモリ量/16 Linux、最大 2GB、Windows は 1MB
        - WAL バッファ: 共有バッファから算出、16 MB 程度
        - ワーク メモリ: 共有バッファと Gather 当たりの最大ワーカー数から算出
    
    AWS 上の PostgreSQL DB インスタンスを作成して接続する方法については、[AWS ドキュメント サイトのこちらのページ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html)をご参照ください。
2. **RMT のインストール**:「[コマンド ラインを使用して RMT サーバーをインストール](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-master-install-cli.htm)」の説明に従って RMT サーバーをインストールします。ただし、**環境構築のステップは省略します。このステップは、外部リポジトリを使用するように RMT サーバーを構成した後に行います**。**ローカルの PostgreSQL データベースが最初にインストールされることに注意してください。**
3. **外部リポジトリへの接続をテストする:** RMT サーバーとともにインストールされている PostgreSQL の管理ツール psql を使用して、新しいデータベースへの接続をテストします。
    
    - ローカルにインストールされた PostgreSQL のインストール ディレクトリの 'bin’ フォルダーに移動します。
        
        `/var/opt/tableau/tabrmt/prerequisites/postgresql<version number>/bin`
    - 次のコマンドを実行して接続をテストします。**Aws\_rds\_servername** に下記の値を入力し、プロンプトが表示されたら、AWS で作成した PostgreSQL のパスワードを入力します。
        
        `psql -h <aws_rds_servername> -p 5432 -d postgres -U postgres`
        
        この時点でエラーが発生し、正常に接続できない場合は、コマンドのパラメータ値を AWS RDS のコンソールの値と照らし合わせて確認してください。
    - 接続に成功したら、次のコマンドを使用して psql セッションを終了します。
        
        `\q`
4. `rmtadmin master-setup` を実行し、**外部リポジトリを使用するように RMT サーバーを構成します**。以下のコマンド例を参考に、コマンドに編集して、Resource Monitoring Tool のインストール パス、AWS RDS のインスタンス名、ポート番号、RDS PostgreSQL 管理者ユーザー パスワードを反映させてください。
    
    - Resource Monitoring Tool RMT サーバーのインストール ディレクトリに移動します:
        
        `sudo /var/opt/tableau/tabrmt/master`
    - 外部リポジトリを構成するには、次のコマンドを実行します:
        
        `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`
5. **環境を作成**して、bootstrap ファイルをダウンロードします。
    
    - 次のコマンドを実行して、環境を作成します。
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - bootstrap ファイルをダウンロードして、エージェントを登録します:
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
        
        このステップの詳細は、「[コマンド ラインを使用して RMT サーバーをインストール](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-master-install-cli.htm)」を参照してください。
6. 「[コマンド ラインを使用してエージェントをインストールする](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-agent-install-cli.htm)」の説明に従って、Tableau Server のノードにエージェントをインストールして登録します。

## 既存の Resource Monitoring Tool インストール

このリリースでは、外部リポジトリを設定するには、[上記のセクション](#New)で説明されているステップに従って、Tableau Resource Monitoring Tool の新規インストールを開始する必要があります。

## アップグレードのベスト プラクティス

Tableau Resource Monitoring Tool のアップグレードと外部リポジトリへの移行を同時に行いたい場合の一般的なステップは以下の通りです。

**環境の再構築による移行:**

1. [RMT サーバーとすべてのエージェントを 2022.3 以降にアップグレード](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-upgrade.htm)します。
2. 2 - 4までのステップは、新規インストールの手順と非常によく似ています。上記の「[Resource Monitoring Tool の新規インストール](#New)」を参照してください。この移行には、主に以下の内容が含まれます。
    - AWS PostgreSQL DB インスタンスを作成します。
    - 外部リポジトリを使用するように RMT サーバーを構成します。
    - 環境を再構築し、すべてのエージェントを再登録します。
3. カスタム構成がある場合は再設定します。

**注:** 過去のデータは失われます。また、カスタム構成は設定し直す必要があります。

### RMT の新しいバージョンが PostgreSQL のメジャー バージョンのアップグレードを必要とする場合のアップグレードについて

Resource Monitoring Tool の PostgreSQL メジャー バージョン要件に変更があった場合、ベスト プラクティスとして、Resource Monitoring Tool をアップグレードする前に、まず外部リポジトリ PostgreSQL のバージョンをアップグレードします。詳細は以下の通りです。外部リポジトリ PostgreSQL のバージョンをアップグレードする必要があるかどうかを確認するには、「[製品の互換性表](#product-compat)」を参照してください。

PostgreSQL のメジャー バージョンのアップグレードが必要な場合、以下のステップに従い RMT と RDS インスタンスをアップグレードしてください。

1. RDS インスタンスのバックアップを作成します。これは、アップグレードをロールバックする必要がある場合に使用します。詳細については、AWS サイトの「[Amazon RDS DB インスタンスのバックアップと復元](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm)」トピックを参照してください。
2. Resource Monitoring Tool ディレクトリに構成ファイルのコピーを作成します。構成ファイルは、以下の場所にあります。
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. RDS インスタンスを新しいバージョンの PostgreSQL にアップグレードする方法については、AWS サイトの「[Amazon RDS の PostgreSQL DB エンジンのアップグレード](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html)」トピックをご覧ください。
4. RMT サーバーをアップグレードします。データベースの移行を含むアップグレードが正常に完了した場合は、次のステップに進みます。アップグレードに失敗した場合は、このセクションの手順を参照して、アップグレードを復元してロールバックする方法を確認してください。
5. Tableau Server ノードのすべてのエージェントを新しい RMT バージョンにアップグレードします。詳細については、「[Resource Monitoring Tool のアップグレード](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-upgrade.htm)」を参照してください。

#### アップグレードの失敗からの復元

1. アップグレードした RMT サーバーをアンインストールします。
2. AWS RDS インスタンスをアップグレード前のバージョンに復元します。詳細については、AWS サイトの「[Amazon RDS DB インスタンスのバックアップと復元](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm)」トピックを参照してください。
3. アップグレード前にバックアップしておいた構成ファイルを以下の場所に置き換えます。このフォルダーは、アンインストール時に削除されている可能性があるため、作成する必要があります。
    
    `/var/opt/tableau/tabrmt/master/config.json`
4. ローカル リポジトリをインストールする RMT サーバーをインストールします。
5. 外部リポジトリを使用するように RMT サーバーを構成します:
    
    `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`

### RMT と PostgreSQL のバージョンの互換性

外部リポジトリはバージョン 2022.3 以降でのみ利用可能であるため、この表には RMT のバージョン 2022.3 以降のみが記載されています。

<table style="width: 100%;" class="simple-table"><colgroup><col> <col> <col></colgroup><tbody><tr><td>RMT バージョン</td><td>RMT に付属の PostgreSQL バージョン</td><td>外部リポジトリでサポートされている PostgreSQL バージョン</td></tr><tr><td>2022.3 ～ 2024.2</td><td>13.7</td><td>13.7</td></tr><tr><td>2025.0 - 2025.3.2</td><td>15.6</td><td>15.6</td></tr><tr><td>2025.3.3 - 2026.x</td><td>15.14</td><td>15.14</td></tr></tbody></table>

## 実行できるユーザー

Resource Monitoring Tool をインストールするには、次のものがすべて必要です。

- sudo へのフル アクセス権を持つユーザー アカウント
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。