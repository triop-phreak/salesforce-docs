---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b35b35e3e67ef87e067633e1ff4f3099ed7cab7fdd4cecfdabf9756fa56fa2f0
title: "Creators: Web 上のデータへの接続"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17a40add17ba913dab727ab37b0a9087251bc8e29824320373e652160edb5475
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# Creators: Web 上のデータへの接続

ワークブックを作成し、Web 上でビューを構築してデータを分析する前に、データに接続する必要があります。Tableau では、Tableau Desktop からパブリッシュされた Web 上のデータ ソースへの接続や、Tableau Cloud、Tableau Server、Tableau Public を介したデータへの直接接続がサポートされています。

2019.3 以降、Tableau Catalog は Tableau Server と Tableau Cloud の データ管理 の一部として使用できます。Tableau Catalog がお使いの環境で有効な場合は、\[探索\] からデータに移動して接続するだけでなく、Tableau Catalog から、データベースやテーブルなどのさまざまなタイプのデータに移動して接続することもできます。Tableau Catalog の詳細については、[Tableau Server](https://help.tableau.com/current/server/ja-jp/dm_catalog_overview.htm) または [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/dm_catalog_overview.htm) のヘルプの「Tableau Catalog について」を参照してください。2021.4 以降、データ管理 には、データへの中心的なアクセス ポイントである仮想接続が含まれています。詳細については、[Tableau Server](https://help.tableau.com/current/server/ja-jp/dm_vconn_overview.htm) または [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/dm_vconn_overview.htm) ヘルプの「仮想接続とデータ ポリシーについて」を参照してください。

## \[データに接続\] ページを開く

Web では接続するデータにアクセスするのに \[データに接続\] ページを使用します。Tableau Server または Tableau Cloud にサインインした後、次の 2 つの方法でこのページを開くことができます。

- \[ホーム\] > \[新規作成\] > \[ワークブック\]
- \[探索\] > \[新規作成\] > \[ワークブック\]

Tableau Public を使用している場合は、作成者プロフィールからこのページを開くことができます。

- \[マイ プロフィール\] > \[Viz の作成\]

\[データに接続\] ダイアログには、人気のある混合コンテンツのスクロール可能なリストが表示されます。データ管理 ライセンスを持っている場合は、仮想接続を使用してデータに接続することができます。また、データ管理 を持っていて Tableau Catalog を有効にしている場合は、データベース、ファイル、テーブルなどの外部アセットに接続することができます。

レスポンシブ検索フィールドには、テキストを入力すると更新される候補のリストが表示されます。データのタイプ、認証状況、または選択したデータのタイプに依存するその他のフィルターを使用して結果を絞り込むことができます。たとえば、データのタイプによっては、タグ、接続タイプ、データ品質に関する警告、またはその他の基準に基づいてフィルターできる場合があります。旧バージョンのダイアログの外観と機能は若干異なりますが、全体的な機能はほぼ同じです。

![データ ソース、仮想接続、データベースとファイル、またはテーブルに接続するオプションを使用して、Tableau Cloud 上のデータに接続します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/connect_to_data.png)

\[データに接続\] ページに表示されるタブは、使用している製品によって異なります。

Tableau Server では、\[このサイト上\]、\[ファイル\]、\[コネクタ\] のタブから選択してデータへの接続を行います。

### \[このサイト上\] のデータへの接続

1. \[このサイト上\] は、パブリッシュされたデータ ソースの参照や検索を行う場合に選択します。
2. \[名前\] でデータ ソースを選択し、\[接続\] ボタンをクリックします。

**注:** データ ソースへの接続に加えて データ管理 がある場合は、\[このサイト上\] を選択すると仮想接続を使用してデータに接続できます。Tableau Catalog を有効にすると、データベース、ファイル、およびテーブルにも接続できます。

### ファイルへの接続

Tableau は、Excel、テキストベースのデータ ソース (.xlsx、.csv、.tsv)、およびブラウザーで直接 1 つのファイル (.kml、.geojson、.topojson、.json、.zip にパッケージ化された Esri シェープファイルおよび Esri File Geodatabases) のみを必要とする空間ファイル形式のアップロードをサポートしています。\[データに接続\] ペインの \[ファイル\] タブで、ファイルをフィールドにドラッグ アンド ドロップするか、\[コンピューターからアップロード\] をクリックして、ファイルに接続します。アップロードできるファイルの最大サイズは 1 GB です。

### コネクタの使用

\[コネクタ\] タブより、クラウド データベースやエンタープライズのサーバーに格納されているデータに接続できます。作成する各データ接続に接続情報を入力する必要があります。たとえば、ほとんどのデータ接続では、サーバー名とサインイン情報を提供する必要があります。

[「サポートされるコネクタ」](https://help.tableau.com/current/pro/desktop/ja-jp/exampleconnections_overview.htm)には、Tableau をこれらの各コネクタ タイプに接続してデータ ソースを設定する方法についての情報が記載されています。\[コネクタ\] タブに必要なコネクタが表示されない場合、Tableau Desktop からデータに接続し、Web 作成用に Tableau Cloud や Tableau Server にデータ ソースをパブリッシュできます。Tableau Desktop で「[データ ソースをパブリッシュする](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm)」方法の詳細をご覧ください。

Tableau でデータへの接続に成功すると \[データ ソース\] ページが開かれ、分析用データの準備を行ったり、ビューの構築を開始できます。詳細については、[「Creators: Web 上のデータの準備」](https://help.tableau.com/current/pro/desktop/ja-jp/creator_data_prep.htm)を参照してください。

#### Tableau Server コネクタ

<table style="width: 100%;">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td>
                                        <p>Actian Matrix*</p>
                                        <p>Alibaba AnalyticDB for MySQL‡</p>
                                        <p>Alibaba Data Lake Analytics‡</p>
                                        <p>Alibaba MaxCompute‡</p>
                                        <p>Amazon Athena‡</p>
                                        <p>Amazon Aurora for MySQL‡</p>
                                        <p>Amazon EMR&nbsp;Hadoop Hive‡</p>
                                        <p>Amazon Redshift‡</p>
                                        <p>Apache Drill‡</p>
                                        <p>Aster Database*</p>
                                        <p>Azure Data Lake Storage Gen2‡</p>
                                        <p>Box‡</p>
                                        <p>Cloudera Hadoop‡</p>
                                        <p>Databricks‡</p>
                                        <p>Datorama by Salesforce‡</p>
                                        <p>Denodo‡</p>
                                        <p>Dremio by Dremio‡</p>
                                        <p>Dropbox‡</p>
                                        <p>Esri コネクタ‡</p>
                                        <p>Exasol‡</p>
                                    </td>
                                    <td>
                                        <p>Google BigQuery**‡</p>
                                        <p>Google BigQuery JDBC**‡</p>
                                        <p>Google Cloud SQL‡</p>
                                        <p>Google ドライブ‡</p>
                                        <p>Impala‡</p>
                                        <p>Kognito*</p>
                                        <p>Kyvos‡</p>
                                        <p>Hortonworks Hadoop Hive</p>
                                        <p>IBM BigInsights</p>
                                        <p>IBM DB2‡</p>
                                        <p>IBM PDA (Netezza)*</p>
                                        <p>Kyvos‡</p>
                                        <p>MariaDB‡</p>
                                        <p>MarkLogic*</p>
                                        <p>Microsoft Azure SQL データベース‡</p>
                                        <p>Microsoft Azure Synapse Analytics‡</p>
                                        <p>Microsoft SQL Server‡</p>
                                        <p>MonetDB*</p>
                                        <p>MongoDB&nbsp;BI&nbsp;Connector‡</p>
                                        <p>MySQL‡</p>
                                    </td>
                                    <td>
                                        <p>OData‡</p>
                                        <p>OneDrive‡</p>
                                        <p>Oracle‡</p>
                                        <p>Pivotal Greenplum Database‡</p>
                                        <p>PostgreSQL‡</p>
                                        <p>Progress OpenEdge*</p>
                                        <p>Presto‡</p>
                                        <p>Qubole Presto‡</p>
                                        <p>SAP HANA (仮想接続のみ)‡</p>
                                        <p>SAP Sybase ASE*</p>
                                        <p>SAP Sybase IQ*</p>
                                        <p>Salesforce‡</p>
                                        <p>SharePoint Lists‡</p>
                                        <p>SingleStore (旧 MemSQL)‡</p>
                                        <p>Snowflake‡</p>
                                        <p>Spark&nbsp;SQL‡</p>
                                        <p>Teradata***‡</p>
                                        <p>Vertica‡</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

\* Linux サーバーでは利用できません。

\*\* Google BigQuery では、Web からデータ ソースを作成するときに OAuth が必要です。サーバー管理者が [Google 用に OAuth を設定する](https://help.tableau.com/current/server/ja-jp/config_oauth_google.htm)方法の詳細をご覧ください。

\*\*\* Teradata Web 作成では、現在クエリ バンディング機能はサポートされていません。詳細については、「[Teradata](https://help.tableau.com/current/pro/desktop/ja-jp/examples_teradata.htm)」を参照してください。

‡データ管理 をお持ちの場合は仮想接続をサポートします。詳細については、Tableau Server ヘルプの「[仮想接続とデータ ポリシーについて](https://help.tableau.com/current/server/ja-jp/dm_vconn_overview.htm)」を参照してください。

#### Tableau Catalog サポートされるコネクタ

Tableau Catalog は、Tableau Server がサポートする一部のデータ コネクタとの接続をサポートしています。データ ソース、データベース、ファイル、または表がグレー表示されている場合は、Tableau Server から接続することができません。ただし、適切なパーミッションがある場合は、Tableau Desktop の \[接続\] ペインから接続することができます。

Tableau Cloud では、\[このサイト上\]、\[ファイル\]、\[コネクタ\]、\[ダッシュボード スターター\] のタブから選択してデータへの接続を行います。

### \[このサイト上\] のデータへの接続

1. \[このサイト上\] は、パブリッシュされたデータ ソースの参照や検索を行う場合に選択します。
2. \[名前\] でデータ ソースを選択し、\[接続\] ボタンをクリックします。

**注:** データ ソースへの接続に加えて データ管理 がある場合は、\[このサイト上\] を選択すると仮想接続を使用してデータに接続できます。Tableau Catalog を有効にすると、データベース、ファイル、およびテーブルにも接続できます。

### ファイルへの接続

Tableau はブラウザーからの Excel またはテキストベースのデータ ソース (.xlsx、.csv、.tsv) の直接アップロードをサポートしています。\[データに接続\] ペインの \[ファイル\] タブで、ファイルをフィールドにドラッグ アンド ドロップするか、\[コンピューターからアップロード\] をクリックして、Excel ファイルまたはテキスト ファイルに接続します。アップロードできるファイルの最大サイズは 1 GB です。

### コネクタの使用

\[コネクタ\] タブより、クラウド データベースやエンタープライズのサーバーに格納されているデータに接続できます。作成する各データ接続に接続情報を入力する必要があります。たとえば、ほとんどのデータ接続では、サーバー名とサインイン情報を提供する必要があります。

[「サポートされるコネクタ」](https://help.tableau.com/current/pro/desktop/ja-jp/exampleconnections_overview.htm)には、コネクタを使用してデータを Tableau に接続する方法についての情報が記載されています。\[コネクタ\] タブに必要なコネクタが表示されない場合、Tableau Desktop からデータに接続し、Web 作成用に Tableau Cloud や Tableau Server にデータ ソースをパブリッシュできます。Tableau Desktop で「[データ ソースをパブリッシュする](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm)」方法の詳細をご覧ください。

**注**: Tableau Cloud のデータに接続できない場合は、データベースが公にアクセス可能かどうかを確認してください。Tableau Cloud は、パブリック インターネットからアクセス可能なデータにのみ接続できます。データがプライベート ネットワークの背後にある場合、Tableau Bridge を使用して接続可能です。詳細については、[「パブリッシャー: Tableau Bridge を使用して Tableau Cloud のデータを最新の状態に維持する」](https://help.tableau.com/current/online/ja-jp/qs_refresh_local_data.htm)を参照してください。

#### Tableau Cloud コネクタ

<table style="width: 100%;">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td>
                                        <p>Alibaba AnalyticsDB for MySQL‡</p>
                                        <p>Alibaba Data Lake Analytics‡</p>
                                        <p>Amazon Athena‡</p>
                                        <p>Amazon Aurora for MySQL‡</p>
                                        <p>Amazon EMR&nbsp;Hadoop Hive‡</p>
                                        <p>Amazon Redshift‡</p>
                                        <p>Apache Drill‡</p>
                                        <p>Azure Data Lake Storage Gen2‡</p>
                                        <p>Azure Synapse Analytics (SQL Server 互換)</p>
                                        <p>Box‡</p>
                                        <p>Cloudera Hadoop‡</p>
                                        <p>Databricks‡</p>
                                        <p>Datorama by Salesforce‡</p>
                                        <p>Denodo‡</p>
                                        <p>Dremio by Dremio‡</p>
                                    </td>
                                    <td>
                                        <p>Dropbox*‡</p>
                                        <p>Esri コネクタ‡</p>
                                        <p>Exasol‡</p>
                                        <p>Google BigQuery*‡</p>
                                        <p>Google Cloud SQL (MySQL 互換)‡§</p>
                                        <p>Google ドライブ‡</p>
                                        <p>Hortonworks Hadoop Hive</p>
                                        <p>Impala‡</p>
                                        <p>Kyvos‡</p>
                                        <p>MariaDB‡</p>
                                        <p>Microsoft Azure SQL データベース‡</p>
                                        <p>Microsoft Azure Synapse Analytics‡</p>
                                        <p>Microsoft SQL Server‡</p>
                                        <p>MongoDB&nbsp;BI&nbsp;Connector‡</p>
                                        <p>MySQL‡</p>
                                    </td>
                                    <td>
                                        <p>OData‡</p>
                                        <p>OneDrive*‡</p>
                                        <p>Oracle‡</p>
                                        <p>Pivotal Greenplum Database‡</p>
                                        <p>PostgreSQL‡</p>
                                        <p>Presto‡</p>
                                        <p>Qubole Presto‡</p>
                                        <p>Salesforce‡</p>
                                        <p>SAP HANA (仮想接続のみ)‡</p>
                                        <p>SharePoint Lists‡</p>
                                        <p>SingleStore (旧 MemSQL)‡</p>
                                        <p>Snowflake‡</p>
                                        <p>Spark SQL‡</p>
                                        <p>Teradata**‡</p>
                                        <p>Vertica‡</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

\*Tableau Cloud で Google BigQuery、OneDrive、Dropbox 接続に OAuth 2.0 標準を使用する方法の詳細については、[「OAuth 接続」](https://help.tableau.com/current/online/ja-jp/protected_auth.htm)を参照してください。

\*\* Teradata Web 作成では、現在クエリ バンディング機能はサポートされていません。詳細については、「[Teradata](https://help.tableau.com/current/pro/desktop/ja-jp/examples_teradata.htm)」を参照してください。

‡データ管理 をお持ちの場合は仮想接続をサポートします。詳細については、Tableau Cloud ヘルプの「[仮想接続とデータ ポリシーについて](https://help.tableau.com/current/online/ja-jp/dm_vconn_overview.htm)」を参照してください。

§Tableau Cloud は、Google Cloud SQL を使用した SSL をサポートしていません。

#### Tableau Catalog サポートされるコネクタ

Tableau Catalog は、Tableau Cloud がサポートする一部のデータ コネクタとの接続をサポートしています。データ ソース、データベース、ファイル、または表がグレー表示されている場合は、Tableau Cloud から接続することができません。ただし、適切なパーミッションがある場合は、Tableau Desktop の \[接続\] ペインから接続することができます。

### ダッシュボード スターターを使用する

Tableau Cloud でダッシュボード スターターを使用して LinkedIn Sales Navigator、Oracle Eloqua、Salesforce、ServiceNow ITSM、QuickBooks Online のデータを作成および分析することができます。\[ダッシュボード スターター\] タブの事前作成されたデザインのリストよりオプションを選択し、\[ダッシュボードを使用\] をクリックします。詳細については、「[クラウドベースのデータ ソースのダッシュボード スターター](https://help.tableau.com/current/pro/desktop/ja-jp/starters.htm)」を参照してください。

### Tableau Bridge を使用した Web 作成

Tableau Cloud でデータ ビューを作成したり、Web 上で直接作業したりする場合、Tableau Bridge は幅広いデータベースやクラウド データ環境に対してクエリを完全にサポートします。

- **名前付きコネクタ**: Web 作成セッション中に、Tableau Cloud 接続ペインで公開されている、サポート対象の名前付きコネクタへの新しいデータ接続を直接確立できます。
- **名前なし/汎用コネクタ**: Web オーサリングは、機能的で既存の Bridge ベースのアーキテクチャを既に指しているコンテンツを変更する場合に、特定の名前なしデータベース コネクタと完全に互換性があります。そのような機能には以下が含まれます。
    
    - \[データ ソースの編集\] オプションは、名前が付いていないすべてのコネクタで使用できない場合があります。
    - 既存の機能しているクラウドワークブック内にある埋め込みデータソースの編集。

Tableau はすべてのシナリオで、Web 作成によるパブリッシュされたデータ ソースの編集をサポートしていません。制限は次のとおりです。

- **\[データ ソースの編集\]** オプションは、名前が付いていない (汎用の) コネクタを使用する、パブリッシュされたデータ ソースでは使用できない場合があります。ボタンがグレー表示されます。
- Bridge データ ソースへの複数の接続を含む、パブリッシュされたライブ データ ソースの編集は、現在サポートされておらずエラーが発生します。

詳細については、[「Bridge を使用した接続」](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)を参照してください。

データに接続するには、\[Tableau Public 上\]、\[ファイル\]、\[コネクタ\] のタブから選択します。

### Tableau Public 上のデータへの接続

1. \[Tableau Public 上\] は、パブリッシュされたデータ ソースの参照や検索を行う場合に選択します。
2. データ ソースで、\[接続\] ボタンをクリックします。

### ファイルへの接続

Tableau はブラウザーからの Excel またはテキストベースのデータ ソース (.xlsx、.csv、.tsv) の直接アップロードをサポートしています。\[データに接続\] ペインの \[ファイル\] タブで、ファイルをフィールドにドラッグ アンド ドロップするか、\[コンピューターからアップロード\] をクリックして、Excel ファイルまたはテキスト ファイルに接続します。アップロードできるファイルの最大サイズは 1 GB です。

データセットがない場合は、Tableau Public Web サイトで、無料の[サンプル データセット](https://public.tableau.com/ja-jp/s/resources?qt-overview_resources=1#qt-overview_resources)を確認してください。

### コネクタの使用

\[コネクタ\] タブから、クラウド データベースに格納されているデータに接続できます。作成する各データ接続に接続情報を入力する必要があります。たとえば、ほとんどのデータ接続では、サインイン情報を入力する必要があります。

[「サポートされるコネクタ」](https://help.tableau.com/current/pro/desktop/ja-jp/exampleconnections_overview.htm)には、コネクタを使用してデータを Tableau に接続する方法についての情報が記載されています。\[コネクタ\] タブに必要なコネクタが表示されない場合は、Tableau Desktop からデータに接続し、データ抽出を作成できます。

**注**: Tableau Public のデータに接続できない場合は、データベースが公にアクセス可能かどうかを確認してください。Tableau Public は、パブリック インターネットからアクセス可能なデータにのみ接続できます。

#### Tableau Public コネクタ

<table style="width: 100%;">
                            <colgroup><col>
                            </colgroup><tbody>
                                <tr>
                                    <td>
                                        <p>Google ドライブ</p>
                                        <p>OData</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## 接続後

Tableau でデータへの接続を行うと \[データ ソース\] ページが開かれ、分析用データの準備を行ったり、ビューの構築を開始できます。詳細については、[「Creators: Web 上のデータの準備」](https://help.tableau.com/current/pro/desktop/ja-jp/creator_data_prep.htm)を参照してください。

## Web 作成でデータを最新に保つ

**Tableau Cloud または Tableau Server のアップロード済みファイルを更新する**: Web 作成用のファイル (Excel またはテキスト) を手動でアップロードする場合、Tableau ではそのファイルを自動的に更新できません。データを更新するには、\[接続の編集\] を選択して新しいバージョンのファイルをアップロードします。

Tableau Public で Vz に移動し、\[更新の要求\] をクリックします。Tableau Desktop Public Edition で \[Keep this data in sync (このデータを同期)\] を選択して、データを自動的に最新の状態に保つこともできます。

**Tableau Cloud のファイルベースのパブリッシュされたデータ ソースを更新する**: Tableau Cloud にファイルベースのデータを使用するパブリッシュされたデータ ソース (Tableau Desktop からパブリッシュされたもの) がある場合は、Tableau Bridge を使用してデータを最新の状態に保つことができます。詳細については、[「Tableau Bridge を使用したデータの鮮度に関するオプションの拡張」](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)を参照してください。

パブリッシュされたデータ ソースを Web 作成を介して編集することは、すべてのシナリオでサポートされているわけではありません。制限は次のとおりです。

- \[データ ソースの編集\] オプションは、名前がない (汎用) コネクタを使用する、パブリッシュされたデータ ソースでは使用できません。ボタンは灰色で表示されます。
- ライブ PDS を編集すると、Web 作成で作成されたか Tableau Desktop からパブリッシュされたかにかかわらず、接続エラーが発生する可能性があります。Bridge を介してルーティングするのではなく、Tableau Cloud がデータベースへの直接接続を試みると、リクエストが失敗します。
- Bridge データ ソースへの複数の接続を含むライブ PDS の編集は、現在サポートされておらず、エラーが発生します。

Bridge での Web 作成中のエラーを理解する

Web 作成の失敗時に表示されるエラー メッセージは、Bridge 関連の問題を明確に示していない場合があります。一般的なシナリオとその意味は次のとおりです。

- ネットワークまたはログイン タイムアウト エラー (「ネットワーク関連またはインスタンス固有のエラーが発生しました」または「ログイン タイムアウトの期限が切れました」など) は、Bridge を介したルーティングではなく、Tableau Cloud が直接接続の試行にフォールバックしたことを示している可能性があります。Bridge クライアントが接続され、正しいプールに割り当てられていることを確認してください。
- NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL エラーは、サイト用に構成された名前付きプールに Bridge エージェントが割り当てられていないことを示します。これを解決するには、アクティブな Bridge クライアントを割り当てます。
- \[データ ソースの編集\] ボタンがグレー表示になっている場合、データ ソースは名前がないコネクタを使用しており、このコネクタに対しては、Web 作成による編集が現在サポートされていません。