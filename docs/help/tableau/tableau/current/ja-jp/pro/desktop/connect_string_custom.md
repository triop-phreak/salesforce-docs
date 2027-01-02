---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 164881e14884b185754e12d4f629254341375c9df495b6a35ab440cda516ad5f
title: ネイティブ コネクタの接続文字列をカスタマイズする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/connect_string_custom.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/connect_string_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e262e78839fe7265a07fb673d1eac26e4b80de23189a9d9537ac47b07ba2b50
description: Customize a native connector's connection string using a TDC file and odbc-connect-string-extras.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ネイティブ コネクタの接続文字列をカスタマイズする

ネイティブ コネクタを使用して作成した接続に対して変更を加えたい場合があります。これを行うには、odbc-connect-string-extras カスタマイズを使用して接続に構成の変更を渡す TDC (Tableau データソース カスタマイズ) ファイルを作成します。

この記事は、ODBC ドライバーを使用するコネクタに適用されます。

> [!IMPORTANT]
> 
> **重要**: TDC ファイルは、接続の機能をカスタマイズしたり、データへの接続に関連する問題を診断して解決したりするために活用できます。Tableau は、これらのファイルに加えられる可能性のあるすべての変更を十分にテストすることはできません。TDC ファイルの作成と使用には手動による編集が必要であり、本番環境に展開する前に十分にテストすることが重要です。

## 接続文字列を変更する

Tableau が ODBC ドライバーを使用して接続する場合、接続文字列を作成してそれをドライバー マネージャーに渡します。接続文字列はドライバーを識別するもので、ドライバーのすべてのパラメーターが含まれます。

接続文字列の例を以下に示します。

DRIVER=BagelDB Driver;SERVER=bageldb.lan;UID=creamcheese;PWD=bagel;

BagelDB Driver の DRIVER 値を BagelDB Driver 2.0 で上書きし、ポート番号を追加するとします。ドライバー マネージャーに渡される接続文字列は次のように変更されます。

DRIVER=BagelDB Driver 2.0;SERVER=bageldb.lan;UID=creamcheese;PWD=bagel;PORT=54321

TDC と **odbc-connect-string-extras** タグを使用して接続文字列パラメーターを変更することができます。一般に、上書きできる唯一のパラメーターは DRIVER です。その他のパラメーターは接続文字列の末尾に追加されます。以下の「TDC ファイルを使用する」を参照し、その方法を確認してください。

**注**: セキュリティ上の制限により、Tableau Online での **odbc-connect-string-extras** カスタマイズのサポートは限定的となっています。一部のパラメーターはサポートされていない可能性があります。

### 許可リストを使用してセキュリティ上のリスクを軽減する

> [!IMPORTANT]
> 
> **重要**: 次の手順は Tableau Server 管理者が Tableau Server 上で実行する必要があります。また、セキュリティ ガイドラインに準拠していることを確認するため、組織の IT 部門がこの手順を評価する必要があります。

**odbc-connect-string-extras** カスタマイズはセキュリティ上のリスクをもたらす可能性があります。Tableau Server 管理者は、許可リスト (セキュリティ リストとも呼ばれます) で承認済みパラメーターのリストを指定することにより、このリスクを管理できます。

- リストにない odbc-connect-string-extras で指定されたパラメーターはすべて除外されます。
- リストでパラメーターが指定されていない場合は、すべてのパラメーターが許可されます。

許可リストは、間にスペースのないコンマ区切りのリストです。

たとえば、パラメーター **UseDeclareFetch** と **App** を許可リストに追加するには、次のコマンドを実行します。

tsm configuration set -k native\_api.ODBCConnectStringSecurityList -v UseDeclareFetch,App --force-keys

tsm pending-changes apply

Tsm コマンドの実行についての詳細は、Tableau Server ヘルプの「[tsm コマンド ライン リファレンス](https://help.tableau.com/current/server/ja-jp/tsm.htm)」を参照してください。

### TDC ファイルを使用する

TDC ファイルは、ベンダー名、ドライバー名、および複数のタイプのカスタマイズ (接続文字列と接続機能の両方) を含めることができる `<connection-customization>` セクションを含む XML ファイルです。ネイティブ コネクタの場合、ベンダー名とドライバー名は、コネクタのクラス名と一致する必要があります。値については、以下の「ネイティブ コネクタ クラス リスト」を参照してください。有効なカスタマイズ セクションを既に含む既存のすべてのワークブックまたはデータ ソース ファイルは、TDC ファイルではなく、埋め込みカスタマイズのみを使用します。

TDC ファイルを作成したら、それを `Datasources` フォルダーに保存して、接続で使用できるようにする必要があります。Tableau Server にパブリッシュするワークブックを作成する場合や、Tableau Prep または Tableau Bridge を使用する場合は、TDC ファイルをこれらの製品の `Datasources` ディレクトリにも保存する必要があります。詳細については、「[tdc ファイルとプロパティ ファイルのインストール](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm#Publishing)」を参照してください。

**注**: カスタマイズされた odbc-extras を使用してデータ ソースまたはワークブックを作成すると、その情報が接続属性に埋め込まれます。これにより、Tableau Server に TDC ファイルをインストールしなくても、ワークブックまたはデータ ソースを Tableau Server にパブリッシュすることができます。

TDC ファイルでは、**odbc-connect-string-extras** カスタマイズを使用して、接続文字列に属性を追加したり、DRIVER 属性を上書きしたりすることができます。

### TDC ファイルを作成する

1. Notepad や Notepad++ などのプレーン テキスト エディターを開きます。
2. 以下に記載されているサンプルの情報をコピーしてテキスト ファイルに貼り付け、クラス、ベンダー名、ドライバー名の値を指定します。ネイティブ Tableau コネクタの場合は、クラス、ベンダー名、ドライバー名に同じ値を使用します。
3. ファイルに.tdc 拡張子(例: `mybagel.tdc`) を付け、各 Tableau 製品の `Datasources` フォルダーに保存します。詳細については、「[tdc ファイルとプロパティ ファイルのインストール](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm#Publishing)」を参照してください。
4. 接続のカスタマイズを入力します。

<connection-customization class='bagelDB' enabled='true' version='19.1'>  
<vendor name='bagelDB' />  
<driver name='bagelDB' />  
 <customizations>  
   <customization name='odbc-connect-string-extras' value='DRIVER=BagelDB Driver 2.0;PORT=54321' />  
 </customizations>  
</connection-customization>

## ネイティブ コネクタ クラスのリスト

以下のリスト (<connector>:<class> の形式でリストされています) からコネクタを見つけて、TDC ファイルのカスタマイズに必要なクラス値を取得します。

- Actian Matrix :ParAccel
- Actian Vector: vectorwise
- Amazon Aurora: aurora
- Amazon EMR (Hive): awshadoophive
- Amazon Redshift: redshift
- Spark SQL: spark
- Aster Database: asterncluster
- Azure SQL Data Warehouse: azure\_sql\_dw
- Cloudera Hadoop: hadoophive
- Denodo: denodo
- Exasol : exasolution
- Firebird : firebird
- Google BigQuery JDBC: googlebigquery
- Google Cloud SQL: googlecloudsql
- Hortonworks Hadoop Hive: hortonworkshadoophive
- IBM: BigInsights bigsql
- IBM DB2: db2
- IBM PDA (Netezza): netezza
- Kognitio: kognitio
- MapR Hadoop Hive: maprhadoophive
- MariaDB: mariadb
- MarkLogic: marklogic
- MemSQL: memsql
- Microsoft SQL Server: sqlserver
- MonetDB: monetdb
- MongoDB BI Connector: mongodb
- MySQL: mysql
- Oracle Essbase: essbase
- Other Databases (ODBC): genericodbc
- Pivotal Greenplum Database: greenplum
- PostgreSQL: postgres
- Presto: presto
- Progress OpenEdge: progressopenedge
- SAP HANA: saphana
- SAP Sybase ASE: sybasease
- SAP Sybase IQ:
- Snowflake: snowflake
- Splunk: splunk
- Teradata: teradata
- Tibco Data Virtualization: composite
- Vertica: vertica

### 関連項目

[その他のデータベース (ODBC)](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases.htm) – ODBC コネクタを使用してデータに接続する方法を説明します。

[例: ODBC 接続をカスタマイズする](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_customize.htm) - 機能と ODBC 接続文字列をカスタマイズする方法をステップバイステップのプロセスで説明します。

[Tableau および ODBC](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_tableau.htm) – ODBC に関する背景情報を提供し、Tableau が ODBC ドライバーの機能をどのように判断するかについてを説明し、よくある質問を一覧表示します。

[Tableau 機能のカスタマイズの参考資料](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_capabilities.htm) – データ ソースによりサポートされている Tableau 機能の定義に使用できるカスタマイズを一覧表示します。

[ODBC/SQL カスタマイズの参考資料](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_sql.htm) – ODBC ドライバー レポートによりサポートされている ODBC および SQL 標準の一部を表すカスタマイズを一覧表示します。