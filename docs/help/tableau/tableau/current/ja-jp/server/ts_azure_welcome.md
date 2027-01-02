---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e1b4e4f5b223cc7a537d372e4c1f282d025d99af97ab029909910a7275efaf3
title: Microsoft Azure に Tableau Server をインストールする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a5049ee3f9354e7a60638280c846edf4798246d5441fca1c8a260d5b717e614
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Microsoft Azure に Tableau Server をインストールする

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server を Microsoft Azure 仮想マシン (VM) にインストールする際は、Tableau Server のアドバンス機能がローカル環境にまだあります。MIcrosoft Azure VM 上で Tableau Server を実行することは、高価なサーバー群を購入、維持せずに拡張および拡大できる柔軟性が必要な場合には素晴らしい選択です。たとえば、可用性が高くなるように Tableau Server を構成し、多くの組織が利用している一般的なエンタープライズ アプリケーション (たとえば Active Directory) と統合することができます。

Tableau Server on Linux については、[「Microsoft Azure に Tableau Server をインストールする」](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_welcome.htm "新しいブラウザー タブでトピックを開く")を参照してください。

Tableau Server は多くのネイティブな Azure 機能を利用できます。

- [Azure SQL データベース](https://docs.microsoft.com/ja-jp/azure/sql-database/): Microsoft SQL Server エンジンを使用するリレーショナルデータベース アズ ア サービス。
- [Azure Synapse Analytics](https://docs.microsoft.com/ja-jp/azure/sql-data-warehouse/): (旧称 Azure SQL Data Warehouse) 大規模並列処理 (MPP) クラウドベースの分散型データベース システム。
- [Apache Spark on Azure HDInsight](https://docs.microsoft.com/ja-jp/azure/hdinsight/hdinsight-apache-spark-overview): ビッグデータ分析アプリケーション用のオープンソース並行処理フレームワーク。
- [Azure Active Directory](https://docs.microsoft.com/ja-jp/azure/active-directory/): クラウドベースのディレクトリおよび ID 管理サービス。

さらに、Tableau Server で使用するデータを以下の Microsoft 機能で保管できます。Tableau はネイティブなデータ [コネクタ](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#exampleconnections_overview.htm)を提供して、以下の Microsoft データ ソースにあるデータに接続できるようにします。

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_sql_dw.htm): 企業のクラウド データ ウェアハウス。
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/ja-jp/examples_access.htm): Microsoft Office に含まれているリレーショナルデータベース管理システム。
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ja-jp/examples_msas.htm): Microsoft SQL Server にあるオンライン分析、トランザクション処理 (OLAP) およびデータ マイニング ツール。
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/ja-jp/examples_excel.htm): Microsoft Office に含まれているスプレッドシート。
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/ja-jp/examples_powerpivot.htm): Microsoft Excel のアドインで、様々なソースからのデータを単一のワークブックにインポートして、PivotTables および PivotCharts を作成し、データを分析できるようにします。
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ja-jp/examples_sqlserver.htm): 構造化されたクエリ言語 (SQL) を使用するリレーショナル データベース管理システム。

## このセクションの他の記事