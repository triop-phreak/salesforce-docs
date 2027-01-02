---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1deae18134249a0975913c07e8576aebcc18f506373bccad07e013359e027cd9
title: Tableau Content Migration Tool を開始する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/ja-jp/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 975759010bb2871c8c65d1410d439ba3ef57ec4ceeaf1b14eb41ef6261f6ff62
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Content Migration Tool の使用開始

この記事は、Tableau Content Migration Tool の使用を開始するときに役立ちます。Content Migration Tool をインストールする前に準備する必要がある情報に関するその他の記事へのリンクと、移行計画を設計し、既存のインストールをアップグレードする手順が含まれています。

## インストール前

### インストール要件

Content Migration Tool は、Windows オペレーティング システムにのみインストールできます。インストール前に、Content Migration Tool がインストールされるコンピューターから Tableau ソース サイト (移行元のサイト) と 展開先サイト (移行先のサイト) に接続できる必要があります。展開元サイトと展開先サイトの両方に、有効な [Advanced Management](https://help.tableau.com/current/online/ja-jp/itm_intro.htm) ライセンスが必要です。Content Migration Tool のインストールとアップグレードの詳細については、「[Tableau Content Migration Tool のインストール](https://help.tableau.com/current/online/ja-jp/cmt-install.htm)」を参照してください。

### Tableau Cloud との互換性

Content Migration Tool バージョン 2022.2.1 以降では、すべての Tableau Cloud の展開でコンテンツの移行がサポートされています。最新の機能と修正を活用できるように、[Tableau Advanced Management](https://www.tableau.com/ja-jp/support/releases/advanced-management) のダウンロード ページから最新バージョンをインストールすることをお勧めします。

### Tableau Server との互換性

Content Migration Tool では、Tableau Server バージョン 2019.3 以降のコンテンツの移行がサポートされています。

この表は、インストールされているContent Migration Toolのバージョンに基づいて使用可能な Tableau Server のバージョンを示しています。

 
| CMT バージョン | Tableau Server バージョン |
| --- | --- |
| 2025.2x | 2023.3x ～ 2025.1.x |
| 2025.1x | 2023.3x ～ 2025.1.x |
| 2024.3x | 2022.3x ～ 2024.2.x |
| 2024.2x | 2022.3x ～ 2024.2.x |
| 2024.1x | 2022.1x ～ 2024.1.x |
| 2023.3.x | 2021.4.x ～ 2023.3.x |
| 2023.2.x | 2021.3.x ～ 2023.2.x |
| 2023.1.x | 2021.2.x ～ 2023.1.x |
| 2022.4.x | 2021.1.x ～ 2022.4.x |
| 2022.3.x | 2020.4.x ～ 2022.3.x |
| 2022.2.x | 2020.3.x ～ 2022.2.x |
| 2022.1.x | 2020.2.x ～ 2022.1.x |
| 2021.4.x | 2020.1.x ～ 2021.4.x |
| 2021.3.x | 2019.4.x ～ 2021.3.x |
| 2021.2.x | 2019.3.x ～ 2021.2.x |
| 2021.1.x | 2019.3.x ～ 2021.1.x |
| 2020.4.x | 2019.3.x ～ 2020.4.x |
| 2020.3.x | 2019.3.x ～ 2020.3.x |

**注:** Tableau Server 展開がある場合、Tableau Server インストールと Tableau Cloud サイトのプロジェクト間でコンテンツを移行できます。両方のサイトには有効な Advanced Management ライセンスが必要です。

### Tableau コンテンツとの互換性

Content Migration Toolでは、過去 8 つのバージョンの Tableau で保存されたワークブックとパブリッシュされたデータ ソースを移行できます。既存のデータ ソースは移行できますが、移行中に変更および修正できるのは、以下の表に示す接続のタイプを使用するデータ ソースのみです。詳細については、[移行計画: ワークブック](https://help.tableau.com/current/online/ja-jp/cmt-plan_workbooks.htm)と[移行計画: パブリッシュ済みデータ ソース](https://help.tableau.com/current/online/ja-jp/cmt-plan_datasources.htm)に記載されている「データ ソースの変換」を参照してください。

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Actian Matrix</p>
                                <p>Actian Vectorwise</p>
                                <p>Amazon Athena</p>
                                <p>Amazon Aurora</p>
                                <p>Amazon EMR</p>
                                <p>Amazon Redshift</p>
                                <p>Apache Drill</p>
                                <p>Aster Database</p>
                                <p>Box</p>
                                <p>Cloudera Hadoop</p>
                                <p>タブ区切りテキスト ファイル</p>
                                <p>EXASOL</p>
                                <p>Firebird</p>
                                <p>Google アナリティクス</p>
                                <p>Google BigQuery</p>
                                <p>Google Cloud SQL</p>
                            </td>
                            <td>
                                <p>Google ドライブ</p>
                                <p>HortonWorks Hadoop Hive</p>
                                <p>HP Vertica</p>
                                <p>IBM DB2</p>
                                <p>IBM&nbsp;Netezza</p>
                                <p>Map R Hadoop Hive</p>
                                <p>Microsoft Access</p>
                                <p>Microsoft Analysis Services</p>
                                <p>Microsoft Excel</p>
                                <p>Microsoft Excel Direct</p>
                                <p>Microsoft OneDrive</p>
                                <p>Microsoft SQL Server</p>
                                <p>MySQL</p>
                                <p>OData</p>
                                <p>Oracle</p>
                                <p>Oracle Essbase</p>
                            </td>
                            <td>
                                <p>Pivotal Greenplum Database</p>
                                <p>PostgreSQL</p>
                                <p>Progress OpenEdge</p>
                                <p>Salesforce</p>
                                <p>SAP HANA</p>
                                <p>SAP Sybase ASE</p>
                                <p>SAP Sybase IQ</p>
                                <p>Snowflake</p>
                                <p>Spark SQL</p>
                                <p>統計ファイル</p>
                                <p>Tableau 抽出</p>
                                <p>Tableau のパブリッシュされたデータ ソース</p>
                                <p>Teradata</p>
                                <p>テキスト ファイル</p>
                                <p>Web データ コネクタ</p>
                                <p>その他のデータベース (ODBC)</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## インストール後

### コンテンツ移行に伴う制限事項

開始する前に、Content Migration Tool を使用するコンテンツ移行に伴う制限事項について理解しておいてください。詳細については、[移行に関する制限事項](https://help.tableau.com/current/online/ja-jp/cmt-migration_limitations.htm)を参照してください。

### 移行計画を作成する

Content Migration Toolでは、単一サイト上のプロジェクト間、同じ Tableau Server インスタンス上の新しいサイト、異なる Tableau Server インスタンスに存在するサイトにコンテンツを移行する方法について説明します。作成したプランは保存し、今後の移行に再利用できます。詳細については、「[移行計画の概要](https://help.tableau.com/current/online/ja-jp/cmt-depl_plan_overview.htm)」を参照してください。