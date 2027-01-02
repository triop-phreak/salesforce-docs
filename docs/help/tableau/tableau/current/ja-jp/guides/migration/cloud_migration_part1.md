---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c3c97fe86511b53acf7639a7c16a29b6badcab4814f50dfd3c5551f98f3a2c6
title: 移行計画
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aef34a83786d557caa21a46ebf22384d00fec2c7145db49e8dda330515386c53
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# 移行計画

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

このトピックでは、移行前に実施すべき 2 つの重要な計画タスク (データ接続戦略と認証メカニズムの確立) について説明します。機能の違いをまとめたリストについては、Tableau Server ヘルプ トピック_「Tableau Server から Tableau Cloud への移行に関する技術的考慮事項_ ([Windows](https://help.tableau.com/current/server/ja-jp/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/migrate_server_to_cloud_overview.htm))」を参照してください。[「Tableau Cloud への移行に関する技術準備評価」](https://exchange.tableau.com/products/921)を実施して、Tableau Cloud に移行する前に対応が必要なユースケースがあるかどうかを確認します。

## Tableau Cloud について

Tableau Cloud を初めて利用する場合は、オンラインの[セルフガイド コース](https://www.tableau.com/ja-jp/learn/training/elearning)にサインアップして、プラットフォームについての詳細を学習することをお勧めします。これらのコースは、Tableau Cloud の入門編として役立ち、移行を計画する際に必要なコンテキストを提供します。

現在、Tableau Server の管理に慣れている場合は、Tableau Cloud でも多くのタスクがほぼ同じであることがわかるでしょう。ただし、Tableau Cloud への移行に伴い、ソフトウェアの展開と管理に関連するタスクは、マネージド サービスとして Tableau が担当します。アップグレードは私たちにお任せください。詳細については、ブログ記事「[分析を Tableau Cloud に移行するべきか?](https://www.tableau.com/ja-jp/blog/should-i-move-my-analytics-cloud)」を参照してください。Tableau Cloud を使用すれば、スムーズなデータ接続やユーザーへのベスト プラクティスの提供、分析コミュニティの育成に、よりいっそう力を入れて取り組むことができます。Tableau Cloud サイトの管理に関する詳細、および管理者として開始するための一連のリソースについては、「[Tableau Cloud サイト管理](https://www.tableau.com/ja-jp/learn/get-started/online-admin)」のページを参照してください。

## Tableau Cloud のためのデータ戦略計画

Tableau Cloud は多数のデータ ソースに接続できますが、移行を開始する前にデータ接続計画を作成することが不可欠です。このセクションでは、それを行うための最良の方法を順を追って説明し、Tableau Cloud がデータに接続する 2 つの方法について説明します。

この時点での目標は、Tableau Cloud へ移行しても、現在のデータ要件をサポートできるかどうかを検証することです。

### 大掃除: お持ちのコンテンツは有益なものですか?

さまざまなデータ タイプを評価したり、データ ソース、ワークブック、プロジェクトのすべてを Tableau Cloud に移行する方法を評価したりする前に、この移行を大掃除のチャンスとして活用することをお勧めします。Tableau Server を 1 年または 2 年以上稼動しているほとんどの組織では、ワークブック、データ ソース、プロジェクト、フローなどの古いコンテンツがある程度たまっています。移行する前に、次の手順を実行することをお勧めします。

- Tableau Server の_古いコンテンツ_の管理ビュー ([Windows](https://help.tableau.com/current/server/ja-jp/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/adminview-stale-content.htm)) で、使用されなくなったコンテンツを特定できます。通常、アーカイブされた古いコンテンツを Tableau Cloud に移動することに意味はありません。手放しましょう。
- Tableau Server をしばらく運用していると、ほとんどの組織では、コンテンツ階層とパーミッション構造はおそらく有機的に「進化」し、少し乱雑になっているでしょう。移行を計画するときは、Tableau Cloud サイトでプロジェクト、グループ、パーミッションの構造を新しく最適化する戦略を立ててください。
- Tableau Data Management のお客様であれば、ツールを使用して、移行の保留中にデータのクリーニング、結合、処理を管理できます。

### ダッシュボードのパフォーマンスの最適化

パフォーマンスに関しては、Tableau Server 上でダッシュボードが遅い場合は、Tableau Cloud でも同様に遅くなる可能性が高いというのが経験則です。移行する前に、ダッシュボードのパフォーマンスの問題を[「ワークブックのパフォーマンスを最適化する」](https://help.tableau.com/current/pro/desktop/ja-jp/performance_tips.htm)の手順で解決してください。移行する前に調整を行うことで、Tableau Cloud でも同様に向上したパフォーマンスを享受できます。

### リストを作成し、データ ソース戦略を作成する

既存のコンテンツをクリーンアップしたら、データ ソースのインベントリを作成します。この作業の目標は、組織内のユーザーが現在使用しているデータ ソースをどのようにサポートするかを決定することです。

各データ ソースについて、以下を実行します。

- 次のセクションで、Tableau Cloud コネクタの表と照合します。サポートされている場合は、直接進める道があります。表にない場合は、以下を実行します。
- 「[ブリッジを使用した接続](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)」を確認して、データ型が Tableau Bridge でサポートされているかどうかを判断します。
- データ ソースが静的ファイルの場合、Tableau Cloud はブラウザーまたは Tableau Desktop からの Excel またはテキスト ベースのデータ ソース (.xlsx、.csv、.tsv) の直接アップロードをサポートしています。アップロードできるファイルの最大サイズは 1 GB です。多くの場合、ユーザーは一般的な共有ディレクトリにあるこれらの種類のファイルに接続しています。その場合、これらのファイルを、たとえば Google ドライブ、Dropbox、OneDrive などのパブリック クラウドのスペースにアップロードできます。または、Bridge を使用できます。その後、管理者 (またはユーザー) は、Tableau Cloud を設定して、ライブ データ接続でこれらのスペースに接続することができます。
- [「Tableau Cloud への移行に関する技術準備評価」](https://exchange.tableau.com/products/921)を実施して、Tableau Cloud に移行する前に対応が必要なユースケースがあるかどうかを確認します。

#### サポート済み Tableau Cloud コネクタ

Tableau Cloud では、次のコネクタがサポートされています。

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

## ユーザー アカウントと認証

2 つ目の重要な計画ステップは、Tableau Cloud ユーザーに使用する認証メカニズムを特定することです。

Tableau Cloud の既定のユーザー アカウントは TableauID と呼ばれます。TableauID では、Tableau Cloud への安全なアクセスを確保するために多要素認証 (MFA) が必要です。Tableau Cloud ドキュメントの「[多要素認証と Tableau Cloud について](https://help.tableau.com/current/online/ja-jp/security_auth.htm#mfa_requirement)」を参照してください。

組織が ID プロバイダー (IdP) を使用して認証を有効にしている場合は、Tableau Cloud でその認証を使用することも可能です。Salesforce 認証と Google OpenID をネイティブでサポートしています。Azure、Okta、OneLogin、AD FS、PingOne、または標準の SAML 2.0 認証をサポートする任意の IdP に対して SAML を構成することもできます。

続行する前に、Tableau Cloud の[認証](https://help.tableau.com/current/online/ja-jp/security_auth.htm)オプションを確認して、計画を立てます。

組織が Azure AD、Okta、または OneLogin を使用して ID を管理している場合、Tableau Cloud でユーザーとグループを自動的にプロビジョニングすることもできます。「[外部 ID プロバイダーを介したユーザー プロビジョニングおよびグループ同期の自動化](https://help.tableau.com/current/online/ja-jp/scim_config_online.htm)」を参照してください。

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. **現在位置**: 移行を計画する
2. [Tableau Cloud サイトの作成と設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2.htm)
3. [仮想接続の移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2-5.htm)
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part3.htm)
5. [Tableau Cloud の更新スケジュールの再作成](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part4.htm)
6. [移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm)
7. [Tableau Cloud への残りのユーザーの追加](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part6.htm)
8. [エンドユーザーの移行チェックリスト](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part7.htm)