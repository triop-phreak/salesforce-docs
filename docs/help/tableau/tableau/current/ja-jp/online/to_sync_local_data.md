---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b45489b2998c6fec7000d8084b1236289c79ae53fb3ddb41bf141a1d7f8a0cc9
title: Bridge を使用した接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72f9f617b89ed7a00db72f7ec70078dd88a91e95d758c1bacc9f893c1597a85e
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge を使用した接続

Tableau Cloud が直接接続できないプライベート ネットワーク データにデータ ソースまたは仮想接続を接続する場合、Tableau Bridge を使用すると簡単に接続できます。

## 接続タイプ

Tableau Bridge は、ファイアウォールの背後にあるオンプレミス データや仮想クラウド内のデータをサポートしています。接続できるデータは、プライベート ネットワーク上の CSV ファイルから、データ ウェアハウスに格納されたデータまで、多岐にわたります。

Tableau Cloud が直接アクセスできるクラウド データについては、ほとんどの場合、Tableau Cloud で更新スケジュールを直接設定する方がより良い選択となります。たとえば、クラウド プラットフォームでホストされる MySQL データベースに接続できる場合があります。このようなシナリオでは、Tableau Cloud で直接この種類のデータに接続する抽出の更新スケジュールを設定できます。

**抽出更新**

データ ソースや仮想接続がプライベート ネットワークのデータに接続して抽出を使用する場合、Bridge を使用するとスケジュールされた抽出更新を実行できます。更新のスケジュールは、ほとんどの場合、パブリッシュ プロセスの一部としてコンテンツの所有者が設定できます。抽出更新の要件については、[「抽出接続の追加要件」](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm#conn_extract)を参照してください。

**ライブ接続**

Bridge では、ライブ クエリと呼ばれる機能を使用して、プライベート ネットワーク データへのライブ接続を使用したデータ ソースまたは仮想接続をサポートしています。Tableau Cloud が直接アクセスできないデータへのライブ接続を使用するデータ ソースまたは仮想接続をコンテンツ所有者がパブリッシュすると、ライブ クエリが自動的に使用されます。ライブ クエリの要件については、[「ライブ接続の追加要件」](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm#conn_live)を参照してください。

- Bridge では、一部のクラウド データ ソースのライブ接続はサポートされていません。これらには、Google Cloud SQL、OData、Progress OpenEdge が含まれます。データを最新の状態に保つには、抽出接続を使用します。
- Bridge では、一部のプライベート クラウドベースのデータ ソースのライブ接続はサポートしていません。これには、Google ドライブ、Box、OneDrive、Dropbox、Azure Data Lake Storage Gen2 が含まれます。データを最新の状態に保つには、抽出接続を使用します。
- CSV、テキスト、Excel、統計 (.sas7bdat) などのファイルベースのデータへのライブ接続はサポートしていません。

**仮想接続**

Bridge では、共有可能なデータへの中央アクセス ポイントを提供する仮想接続をサポートしています。

- 仮想接続で使用する場合の Snowflake はサポートしていません。
- Tableau Bridge で使用する場合、仮想接続用の OAuth はサポートされません。

**ファイル データ**

最新バージョンの Windows クライアントと コンテナ向け Bridge for Linux は、CSV ファイル、Excel ファイル、テキスト ファイル、統計 (.sas7bdat) ファイル、PDF ファイル、空間ファイルなどのファイル データの抽出をサポートしています。

- パブリッシュされたデータ ソース ファイルの抽出更新をサポートしています。ファイル データ接続には UNC 形式を使用することをお勧めします。ローカル ファイル パスに接続する場合は、既定のプールを使用する必要があります。
- 埋め込みデータ ソース ファイルの抽出更新をサポートしています。埋め込みデータ ソースには設定したプールを使用し、ファイル パスには UNC 形式を使用する必要があります。
- ファイル共有上の Hyper ファイルの抽出更新とライブ クエリはサポートされていません。
- ブラウザーからワークブックが直接アップロードされる場合、フラットファイルに接続するデータソースに対して抽出の更新は実行できません。
- ファイルベースのデータへのライブ接続はサポートしていません。
- Bridge を使用したフラット ファイル データの更新は、Prep Conductor フローではサポートされていません。Prep Conductor のフロー更新が正常に行われるようにするには、フラット ファイルを Tableau Cloud から直接アクセスできる場所 (Google ドライブ、Box、Dropbox など) に移動します。

**Cube ベースのデータへの接続**

Cube ベースのデータはサポートしていません。

**埋め込みデータ ソース**

Tableau Bridge は、ワークブックに埋め込まれたデータ ソースをサポートしています。

- CSV、テキスト、Excel、統計 (.sas7bdat) などのファイル データのライブ接続はサポートしていません。
- 既定のプールは埋め込みデータ ソースをサポートしていません。設定したプールを使用する必要があります。詳細については、[「Bridge クライアント プールの構成」](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm)を参照してください。

**パブリッシュされたデータ ソース**

パブリッシュされたデータ ソースのスケジュールされた抽出は、複数のプールをサポートしていません。

**Tableau Prep Builder**

バージョン 2025.1 から、Tableau Bridge を介した Tableau Prep のプライベート ネットワーク接続がサポートされるようになりました。Tableau Bridge クライアントは、Bridge クライアント プール (既定のプールではない) を使用するように構成されている必要があります。詳細については、[「Bridge クライアント プールの構成」](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm)を参照してください。

Tableau Bridge クライアントを使用して、Tableau Cloud のデータに接続し、データを更新できます。詳細については、「[Tableau Prep Builder からフローをパブリッシュする](https://help.tableau.com/current/prep/ja-jp/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder)」の「Tableau Cloud」セクションにある「データベース」を参照してください。

バージョン 2026.2 以降、Tableau Cloud で Tableau Prep フローを作成する際に、Tableau Bridge を介して変数とパラメーターを含むオンプレミスの SAP HANA データ ソースに接続できるようになります。詳細については、[「データへの接続」](https://help.tableau.com/current/prep/ja-jp/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types)の「SAP HANA データへの接続」を参照してください。

Bridge では、次の機能はサポートされていません。

- Tableau Prep Conductor を実行して、フラット ファイルに接続する Tableau Prep フローを更新します。
    
    Prep Conductor のフロー更新が正常に行われるようにするには、フラット ファイルを Tableau Cloud が直接アクセスできる場所 (Google ドライブ、Box、Dropbox など) に移動します。
- Prep Conductor フローでの、Bridge を使用した[外部データベースへの出力データの書き込み](https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#write_to_DB)。

**ユーザー属性関数**

[ユーザー属性関数](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html) は、Tableau Bridge ワークフローではサポートされていません。

## コネクタとデータ型

Bridge は、[Tableau Desktop](https://help.tableau.com/current/pro/desktop/ja-jp/exampleconnections_overview.htm) と [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/to_connect_live_sql.htm#connectors) がサポートしているコネクタの組み合わせをサポートしています。サポートされていないコネクタと、コネクタとデータ型の制限事項を以下に示します。

**外部ファイルを含める**

外部ファイルを含める機能はサポートされていません。「[フラット ファイルとファイルベースの抽出への接続](#remote-share)」を参照してください。

**プライベート クラウド データ**

ほとんどの場合、Tableau Cloud は Bridge クライアントを自動的に検出します。場合によっては、Bridge を使用するために、接続を手動で構成する必要があります。詳細については、[プライベート クラウド データへの接続](https://help.tableau.com/current/online/ja-jp/to_bridge_vpc.htm)を参照してください。

**サポートされていないコネクタ**

- サード パーティによって構築された、Tableau Exchange に存在しないコネクタはサポートされていません。
- 一部の Exchange コネクタはサポートされていません。以下のセクションを参照してください。
- AWS S3
- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse

**Exchange コネクタ**

Tableau Bridge では、利用可能なコネクタを[「Tableau Exchange コネクタ ページ」](https://exchange.tableau.com/connectors)で選択して、データをクエリするために使用できます。サポートされている Exchange コネクタは、次のとおりです。

- Actian JDBC
- Actian ODBC
- ClickHouse 用の Altinity コネクタ
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt セマンティック レイヤー
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI コネクタ
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL インターフェイス
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- REST API コネクター
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- SharePoint リスト (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC、ClickHouse 用の Altinity コネクタ、Guidanz BI コネクタ、Couchbase Analytics、Stratio Crossdata、Data Virtuality JDBC、Jethro ODBC、Oracle NetSuite、SAP SuccessFactors、ServiceNow、および SingleStoreDB JDBC です。

Tableau Bridge で Exchange コネクタを使用するには、ターゲットのデータ ソースにアクセスするプール内の各 Exchange コネクタと各 Bridge クライアントに対して、次の手順を実行します。

1. .taco ファイルを[「Tableau Exchange コネクタ ページ」](https://exchange.tableau.com/connectors)からダウンロードします。
2. .taco ファイルを Tableau リポジトリのコネクタ ディレクトリに追加します。
    
    - Windows の場合: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - Linux の場合: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Data Connect の場合は、次のコマンドを実行して、ベース イメージにコネクタ ディレクトリを作成します。`mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. ご利用のコネクタの Tableau Exchange の指示に従って、必要なドライバーをダウンロードします。
4. Bridge クライアントにドライバーをインストールします。
5. Bridge クライアントを再起動します。

**ライブ接続をサポートしていないコネクタ**

- Google Cloud SQL
- OData
- Progress OpenEdge
- フラット ファイル

**SAP HANA**

標準設定がサポートされています。

**Snowflake**

仮想接続で使用する場合の Snowflake はサポートしていません。

**マルチ接続データソースで使用されるデータ**

Tableau Bridge を使用すると、データベース間で結合されたデータ ソースを更新できます。ワークブックまたはデータ ソースで定義されたデータベース接続によって、Tableau Cloud でデータの更新をパブリッシュまたは最新に維持する方法が決まります。すべての個々のデータ接続が Tableau Bridge で更新できるタイプである限り、データベース間結合されたデータ ソースを更新できます。

**その他のデータベース**

- JDBC を使用した接続については、Tableau が提供するカスタマー サポートには制限があります。[「その他のデータベース (JDBC) 接続に対する Tableau サポート」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections)を参照してください。
- ODBC を使用した接続については、Tableau が提供するカスタマー サポートには制限があります。[「その他のデータベース (ODBC) 接続に対する Tableau サポート」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections)を参照してください。

**Web データ コネクタ**

- Bridge は Web Data Connector 3.0 からデータに接続できません。詳細については、[「Web データ コネクタ 3.0 SDK を使用して構築されたコネクタ」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_wdc_connector_sdk.htm)を参照してください。
- Web データ 2.0 は、2023.1 リリースで非推奨になりました。[「Web データ コネクタ 2.0」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_web_data_connector.htm)を参照してください。
- Tableau は、WDC API とインターフェイス接続するために記述されたコネクタやその他のプログラムをサポートしていません。

## Tableau Bridge を使用した Web 作成

Tableau Cloud でデータ ビューを作成したり、Web 上で直接作業したりする場合、Tableau Bridge は幅広いデータベースやクラウド データ環境に対してクエリを完全にサポートします。

- **名前付きコネクタ**: Web 作成セッション中に、Tableau Cloud 接続ペインで公開されている、サポート対象の名前付きコネクタへの新しいデータ接続を直接確立できます。
- **名前なし/汎用コネクタ**: Web オーサリングは、機能的で既存の Bridge ベースのアーキテクチャを既に指しているコンテンツを変更する場合に、特定の名前なしデータベース コネクタと完全に互換性があります。そのような機能には以下が含まれます。
    
    - \[データ ソースの編集\] オプションは、名前が付いていないすべてのコネクタで使用できない場合があります。
    - 既存の機能しているクラウドワークブック内にある埋め込みデータソースの編集。

Tableau はすべてのシナリオで、Web 作成によるパブリッシュされたデータ ソースの編集をサポートしていません。制限は次のとおりです。

- **\[データ ソースの編集\]** オプションは、名前が付いていない (汎用の) コネクタを使用する、パブリッシュされたデータ ソースでは使用できない場合があります。ボタンがグレー表示されます。
- Bridge データ ソースへの複数の接続を含む、パブリッシュされたライブ データ ソースの編集は、現在サポートされておらずエラーが発生します。

### Bridge エージェントの要件

Web 作成セッションを機能させるには、アクティブな Bridge クライアントを接続してプールに割り当てる必要があります。エージェントが使用できない場合、Tableau Cloud はデータベースへの直接接続を試みることがあります。

このフォールバック動作により、次が発生する可能性があります。

- 真の原因が不明瞭な一般的な接続エラーをトリガーする (Bridge エージェントが欠落している、またはオフラインである)。
- プライベート ネットワークのセキュリティのために、すべてのトラフィックを Bridge を通じてルーティングする必要がある組織では、予期しない障害が発生する可能性があります。

予期しないエラーを防ぐために、Web 作成セッションを開始する前に、少なくとも 1 つの Bridge クライアントがオンラインでプールされていることを確認します。

### 運用上の前提条件

シームレスな Web 編集機能を確保するには、サイト管理者が次の基本的な前提条件を確認する必要があります。

- ルーティング ルールの調整: すべてのケースにおいて、対象となるデータベースのドメインまたはホスト アドレスは、明示的に定義された Bridge の名前付きプールに前もって登録されている必要があります。
- ドライバーの準備: データベースの編集時は、接続先の環境に対応したデータベース ドライバーを、Bridge クライアントが稼動している物理ホスト マシンに前もって手動でインストールしておく必要があります。
- プロキシとネットワークのルール: 特殊な構成、または制限のあるプライベート クラウド構成では、データ ソースをパブリッシュする必要がある場合があります。詳細については、[プライベート クラウド データへの接続](https://help.tableau.com/current/online/ja-jp/to_bridge_vpc.htm)を参照してください。
- セッション タイムアウトの制限: Web 上で行うすべての Web 作成操作、データ クエリ実行、および負荷の高い分析処理には、2 時間の処理タイムアウトを含む Tableau Cloud の標準的な運用上の制約が適用されます。

### Bridge での Web 作成中のエラー

Web 作成の失敗時に表示されるエラー メッセージは、Bridge 関連の問題を明確に示していない場合があります。一般的なシナリオは、次のとおりです。

- ネットワークまたはログインのタイムアウト エラー (「ネットワーク関連またはインスタンス固有のエラーが発生しました」または「ログイン タイムアウトの期限が切れました」など) は、Tableau Cloud が Bridge を介したルーティングではなく、直接接続の試行にフォールバックしていることを示している可能性があります。Bridge クライアントが接続され、正しいプールに割り当てられていることを確認してください。
- **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** サイト用に構成された名前付きプールに Bridge エージェントが割り当てられていないことを示します。これを解決するには、アクティブな Bridge クライアントを割り当てます。
- **データ ソースの編集** ボタンがグレー表示になっている場合、データ ソースは名前がないコネクタを使用しており、このコネクタに対しては、Web 作成による編集が現在サポートされていません。

## Bridge for Linux

Tableau Bridge は、コンテナ ワークロード用に設計された Linux ベースのオペレーティング システムをサポートしています。制限と相違点は次のとおりです。

- Bridge for Linux はレガシー スケジュールをサポートしていません。
- Bridge for Linux はバックグラウンドで実行されます。これは、Windows 上の Tableau Bridge のサービス モードに相当します。
- ログ ファイルを保存するには、Docker コンテナとローカル ファイル システムの間でファイルまたはフォルダーをコピーします。
- 現在、Bridge for Linux は、Docker 実行可能ファイルを使用して実行中のコンテナでコマンドを実行することによってインストールされます。
- Bridge for Linux は Windows 統合認証をサポートしていません。
- Bridge for Linux は、Linux ドライバーが搭載されている Exchange コネクタのみをサポートします。

### フラット ファイルとファイルベースの抽出への接続

2025 年 2 月のリリース以降、Bridge for Linux を設定してリモート共有に接続できるようになりました。

静的なアップロードとして \[外部ファイルを含める\] を実行することもできるワークブックとは異なり、フラット ファイルに接続されているパブリッシュされたデータ ソースでは、すべての更新アクティビティに Tableau Bridge が必要です。

- Tableau Cloud では、スタンドアロンのパブリッシュされたデータ ソース内に物理的なフラット ファイルを埋め込むことはできません。
- パブリッシュするときは、データ ソースが完全な UNC パス (例: \\\\InternalServer\\Data\\file.xlsx) を指していることを確認します。スタンドアロン ソースのパブリッシュ中に \[外部ファイルを含める\] を選択すると、存在しない一時クラウド ディレクトリで Bridge がファイルを検索し、その結果、更新が失敗する可能性があります。

Bridge の更新を目的としてスタンドアロンのデータ ソースをパブリッシュする場合は、必ず \[外部ファイルを含める\] をオフにしてください。

![](/tableau/current/ja-jp/online/ja-jp/Img/to_bridge_liinux_map_drive_557x470.png "to")

#### リモート共有の構成

1. リモート共有にアクセス権限を作成して設定します。たとえば、`SharedWB_1` です。このコンピューター host1 の UNC パスは `//host1/SharedWB_1` になります。
2. Bridge クライアントを実行しているホスト コンピューターで、ローカル ファイル システムにリモート共有をマウントします。たとえば、`/mnt/remotes/H1_WB` です。
3. テキストファイルで、 `//<remote UNC>:/<local mount>` の形式を使用して UNC マップを作成します。たとえば、`//host1/SharedWB_1:/mnt/remotes/H1_WB` です。
4. Docker ファイルに次のコンテンツを含めて、Docker コンテナのリモート共有を設定します。以下のリモート共有の設定例は、上の図に対応しています。
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    Bridge クライアントは、UNC マップ ファイルを定期的に読み取り、変更を確認します。変更後に Bridge が再起動しないようにするには、マウントされたディレクトリと UNC マップ ファイルの場所を同じディレクトリに保ちます。
5. 以下を実行して設定を終了します。
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## 認証

Bridge クライアントを無人で実行できるようにするには、サイトで \[接続されたクライアント\] オプションを有効にする必要があります。有効にすると、Tableau 認証で多要素認証がサポートされます。接続されたクライアントがサイトで無効になっている場合、Bridge では、Tableau のユーザー名とパスワードの認証のみをサポートしています。

**OAuth**

- Tableau Bridge for Windows と Tableau Bridge for Linux は、Azure SQL、Azure Synapse、Dremio の OAuth をサポートしていません。
- Google Drive と OneDrive の埋め込みデータ ソースとパブリッシュされたデータ ソースを使用する OAuth はサポートしています。
- Amazon Athena コネクタで独自の ID プロバイダー (IdP) を使用する場合は、OAuth クライアント設定ファイルを設定する必要があります。[「Amazon Athena で独自の ID プロバイダーを使用する」](https://help.tableau.com/current/pro/desktop/ja-jp/amazon_athena_idp.htm)を参照してください。

**Windows 認証**

クライアントをサービス モードで実行するには、Windows ユーザー アカウントがローカル管理者グループのメンバーである必要があります。ユーザーがローカル管理者でない場合、Bridge クライアントをアプリケーション モードで実行できますが、Windows マシンにログインしたままにする必要があります。

**Kerberos**

Windows 版 Bridge は、「実行アカウント」を介した Windows 統合認証をサポートしており、ファイル接続と一部のデータベース接続の両方で利用できます。

**注:** Tableau Bridge では、初期 SQL を使用した SQL 擬装はサポートされていません。

## このセクションの他の記事