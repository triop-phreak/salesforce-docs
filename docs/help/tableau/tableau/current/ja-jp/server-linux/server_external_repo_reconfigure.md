---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 502858afb8e41365d33f2b218bba08f8fdcdccc3fe99cccbf20607fba218ec03
title: Tableau Server リポジトリの再構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_external_repo_reconfigure.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ce57d90ae695812d95923c93971cc54d781dde6ba575687896367388494caf6
description: Reconfigure the Tableau Server repository between local and external.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server リポジトリの再構成

Tableau Server は、ローカル リポジトリまたは外部リポジトリのどちらかを使用するように構成できます。このトピックでは、次のいずれかのオプションを使用して既存の Tableau Server を再構成するのに必要な手順を説明します。

- ローカルの Tableau Server リポジトリを外部リポジトリに移動し、Tableau Server を外部リポジトリを使用するように構成します。
- 外部の Tableau Server リポジトリをローカルの Tableau Server インストールに移動し、Tableau Server をローカル リポジトリを使用するように構成します。つまり、Tableau Server リポジトリが Tableau Server と同じマシンにインストールされます。

**注:** リポジトリを安全に移動するには、その前に Tableau Server を停止する必要があります。

これらのオプションと外部リポジトリの詳細については、[Tableau Server 外部リポジトリ](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo.htm)を参照してください。

## リポジトリをローカルから外部に移動

ローカル リポジトリから外部リポジトリに移行するには、Tableau Server を停止する必要があります。

Tableau Server リポジトリをローカルから外部に移動するには、次の手順を実行します。

1. Advanced Management プロダクト キーがライセンス認証されていなければ、これを Tableau Server 上でライセンス認証します。外部リポジトリを使用して Tableau Server を構成するには、Advanced Management ライセンスが必要です。
2. Amazon PostgreSQL DB インスタンスを外部リポジトリとして使用するように構成します。
    1. Amazon: [AWS Relational Database Service (RDS) での PostgreSQL DB インスタンスの作成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_RDS.htm)
    2. Azure データベース: [Azure で Azure Database PostgreSQL インスタンスを作成する](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_Azure.htm)
    3. Google Cloud データベース: [Google Cloud での PostgreSQL インスタンスの作成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_gcp.htm)
    4. スタンドアロン PostgreSQL インスタンス: [PostgreSQL データベースをスタンドアロン インストールで作成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_standalone.htm)。
3. 以下の構成設定を使用し、json ファイルを作成します。
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **flavor:** Tableau Server リポジトリで使用する外部サービスのタイプです。
        
        - Amazon RDS: "rds" を使用します。
        - Azure データベース: "azure" を使用します。
        - Google Cloud Database: "gcp "を使用します。
        - スタンドアロン PostgreSQL データベース: "generic" を使用します。
    - **masterUsername:**
        
        - **Amazon RDS:** "rails" をユーザー名として使用します。これは RDS インスタンスを作成するときに指定したユーザーです。
            
            > [!IMPORTANT]
            > 
            > masterUsername には "rails" を使用する必要があります。外部リポジトリが Tableau Server で正しく動作するには、この設定が必要です。
        - **Azure Database、Google Cloud インスタンス、スタンドアロン PostgreSQL インスタンス:** 要件を満たすユーザー名を選択します。管理者のユーザー名は **postgres** を使用することをお勧めします。別のユーザー名を使用する場合は、ユーザー名が **pg** または **azure** で始まらないようにしてください。また、ユーザー名は、**rails**、**tblwgadmin**、**tableau**、**readonly**、または **tbladminviews** にすることはできません。「postgres」以外のユーザー名を選択すると、バックアップを復元するたびに、リポジトリの最初の「postgres」システム ユーザーにサフィックス「\_bak」が追加されます (「postgres\_bak」など)。
    - **masterPassword**: PostgreSQL DB インスタンスを作成するときに指定したものと同じパスワードです。
    - **host:** PostgreSQL データベース インスタンスのエンドポイントです。
    - **port:** PostgreSQL DB インスタンスを作成するときに指定したデータベース ポートです。
4. 以下の TSM CLI コマンドを実行し、Tableau Server で外部リポジトリを使用するように構成します。
    
    `tsm topology external-services repository enable -f file.json -c <ssl certificate file>.pem`
    
    **注:** SSL 証明書は、Tableau Server と外部リポジトリ間で暗号化された接続を使用している場合にのみ必要です。これが必要ない場合は、`--no-ssl` オプションを指定する必要があります。その場合、tsm コマンドは次のようになります。  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`  
    
    json ファイルは、構成設定の最初の手順で作成したファイルです。SSL 証明書ファイルは、この[トピック](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL)の説明に従ってダウンロードできます。
    
    上記のコマンドを実行すると、ローカル リポジトリが新しい外部 PostgreSQL DB インスタンスに移行されます。

## リポジトリを外部からローカルに移動

外部リポジトリからローカル リポジトリに移行するには、Tableau Server を停止する必要があります。

Tableau Server リポジトリを 外部からローカル インストールに移動するには、次のステップを実行します。

1. 次の TSM CLI コマンドを実行し、リポジトリを特定のノードに移動します。
    
    `tsm topology external-services repository disable -n nodeN`
2. リポジトリで高可用性を設定する場合、リポジトリを 2 番目のノードにインストールします。詳細については、[例: 3 ノード HA クラスタのインストールおよび構成](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_install_3node.htm)を参照してください。
    
    **注:** リポジトリを 2 番目のノードにインストールするには、まず前の手順で説明したコマンドを実行する必要があります。最初の手順により、外部リポジトリがローカル リポジトリに移行されます。その後、Tableau Server 上の 2 番目のノードにリポジトリをインストールできます。

## 実行可能なユーザー

Tableau Server 管理者は、外部リポジトリを再構成することができます。Amazon または Azure で PostgreSQL データベース インスタンスを作成するためのアクセス権も必要です。