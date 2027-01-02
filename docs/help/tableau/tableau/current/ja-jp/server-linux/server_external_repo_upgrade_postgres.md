---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76f24c5307cb0c8c894632f9d66e86fef5be173ac1be9a5a84a2cd83d1bae53d
title: 新しいメジャー バージョンの PostgreSQL を外部リポジトリとして使用する Tableau Server のアップグレード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d227279614fc6a4e889a3391cfa9c980d6d7b439b3fffd243d591768c202bc2
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 新しいメジャー バージョンの PostgreSQL を外部リポジトリとして使用する Tableau Server のアップグレード

**重要:** バージョン 2026.3 以降、Tableau Server には、PostgreSQL (リポジトリ) データベースに pgvector 拡張機能を必要とするサービスがインストールされます。このサービスは、Tableau Server バージョン 2026.2 の時点ですでにインストールされていますが、外部リポジトリを使用している場合は、pgvector 拡張機能を個別にインストールして構成する必要がある場合があります。詳細については、「[Tableau Server と PostgreSQL の pgvector 拡張機能について](https://help.tableau.com/current/server-linux/ja-jp/server_repository_pgvector.htm)」を参照してください。

PostgreSQL メジャー バージョンに関する Tableau Server の要件に変更があった場合、Tableau Server を正常にアップグレードするために従う必要のある手順がいくつかあります。たとえば、Tableau Server 2020.4 では、PostgreSQL バージョン 12 をリポジトリとして使用する必要があります。バージョン 2020.4 より前の Tableau Server では PostgreSQL バージョン 9.x を使用していましたが、PostgreSQL のメジャー バージョンを変更する必要があります。Tableau Server を以前のバージョンから 2020.4 以降にアップグレードする場合は、次のセクションで説明する手順に従ってアップグレードします。

このトピックでは、PostgreSQL と Tableau サーバーの製品互換性についても説明します。

## アップグレードする前に

既存の Amazon RDS 上の PostgreSQL DB インスタンス、または既存の PostgreSQL DB 用の Azure Database において、PostgreSQL のバージョンを更新するためにインプレース アップグレードを実行することはできません。代わりに、新しいインスタンスを作成して、アップグレード中に Tableau Server に新しいインスタンスを指定する必要があります。新しいインスタンスを作成して、アップグレードを準備するには、次の情報を使用します。

1. PostgreSQL データベースの新しいインスタンスを作成します。
    1. [AWS Relational Database Service (RDS) での PostgreSQL DB インスタンスの作成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_RDS.htm)
    2. 詳細については、[Azure で Azure Database PostgreSQL インスタンスを作成する](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_Azure.htm)を参照してください。
    3. [Google Cloud での PostgreSQL インスタンスの作成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_gcp.htm)
    4. [PostgreSQL データベースをスタンドアロン インストールで作成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_standalone.htm)
2. SSL 接続は、**必須ではありません**が、推奨されています。Tableau Server と外部リポジトリ間の通信に SSL 接続を設定する場合は、次を実行します。
    - **Amazon RDS:** [「SSL を使用して DB インスタンスへの接続を暗号化する」](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL)を参照してください。
    - **Azure Database:** [「PostgreSQL 用 Azure Database の TLS 接続の構成」](https://docs.microsoft.com/ja-jp/azure/postgresql/concepts-ssl-connection-security)を参照してください。
    - **Google Cloud インスタンス:** 「[SSL/TLS 証明書の構成](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)」を参照してください。
    - **スタンドアロン PostgreSQL インスタンス:** 「[SSL の構成](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_configure_standalone.htm#configure-ssl)」を参照してください。
3. ステップ 1 で作成した新しいインスタンスの構成ファイルを作成します。
    
    以下の構成設定を使用し、json ファイルを作成します。
    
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
        
        - **Amazon RDS**: "rails" をユーザー名として使用します。これは RDS インスタンスを作成するときに指定したユーザーです。
            
            > [!IMPORTANT]
            > 
            > masterUsername には "rails" を使用する必要があります。外部リポジトリが Tableau Server で正しく動作するには、この設定が必要です。
        - **Azure Database、Google Cloud インスタンス、または PostgreSQL インスタンス:** 要件を満たすユーザー名を選択します。管理者のユーザー名は **postgres** を使用することをお勧めします。別のユーザー名を使用する場合は、ユーザー名が **pg** または **azure** で始まらないようにしてください。また、ユーザー名は、**rails**、**tblwgadmin**、**tableau**、**readonly**、または **tbladminviews** にすることはできません。
    - **masterPassword:** PostgreSQL DB インスタンスを作成するときに指定したものと同じパスワードです。
    - **host:** PostgreSQL データベース インスタンスのエンドポイントです。
    - **port:** PostgreSQL DB インスタンスを作成するときに指定したデータベース ポートです。PostgreSQL の既定のポートは 5432 です。

## Tableau Server のアップグレード

**注:** Tableau Server で外部リポジトリを使用している場合は、コマンドライン オプションを使用して Tableau Server をアップグレードする必要があります。

以下は、アップグレード スクリプトの実行時に外部リポジトリ パラメーターを指定する方法の概要です。

Tableau Server のアップグレード プロセスの詳細な手順については、[「以前のバージョンからのアップグレード」](https://help.tableau.com/current/server-linux/ja-jp/sug_plan.htm)を参照してください。

1. Tableau Server で、管理者としてコマンド プロンプトを開きます。
    
    **注:** セットアップ プログラムは新しいインストールのパスを更新するため、新しいコマンド ウィンドウを開く必要があります。
2. 新しいインストール場所の scripts フォルダーに移動します。
    
    既定のディレクトリは次のとおりです。
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. アップグレード スクリプトを実行し、構成ファイルと SSL 証明書を指定します。
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## 製品の互換性

以下の表は、Tableau Server がサポートする PostgreSQL のバージョンを示しています。この表を使用して、外部リポジトリー用にインストールする PostgreSQL のバージョンを判別します。

  
**Amazon RDS のサポート:** Amazon RDS を使用する外部リポジトリは、Tableau Server バージョン 2019.3 以降でサポートされています。  
**Azure Database のサポート:** Azure Database インスタンスを使用する外部リポジトリは、Tableau Server バージョン 2020.4 以降でサポートされています。

**Google Cloud のサポート:** Google Cloud SQL インスタンス を使用する外部リポジトリは、Tableau Server バージョン 2021.4 以降でサポートされています。  
**スタンドアロン PostgreSQL インスタンスのサポート:** PostgreSQL データベースのスタンドアロン インストールを使用する外部リポジトリは、Tableau Server バージョン 2021.2 以降でサポートされています。

Google Cloud Platform のサポート: Google Cloud Platform で PostgreSQL インスタンスを使用する外部リポジトリは、Tableau Server バージョン 2021.4 以降でサポートされています。

**注:** Tableau Server バージョンの最大互換バージョンは、最小メジャー バージョンまたはそれに対するマイナー アップデートです。たとえば、PostgreSQL の最小互換バージョンが 17.7 の場合、最大互換バージョンは 17.x で、<x> は 7 と同じかそれ以上です。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server のバージョン</th>
                            <th>PostgreSQL の互換性のある最低バージョン</th>
                        </tr>
                        <tr>
                            <td>
                                <p>2022.3.0 ～ 2022.3.7</p>
                                <p>2023.1.0 ～ 2023.1.4</p>
                            </td>
                            <td>13.7</td>
                        </tr>
                        <tr>
                            <td>2022.1.17 - 2022.1.19<p>2022.3.8 ～ 2022.3.19</p><p>2023.1.5 ～ 2023.1.15</p><p>2023.3.0 ～ 2023.3.8</p></td>
                            <td>13.11</td>
                        </tr>
                        <tr>
                            <td>2022.3.20 ～ 2022.3.x<p>2023.1.16 ～ 2023.1.x</p><p>2023.3.9 ～ 2023.3.x</p></td>
                            <td>13.14</td>
                        </tr>
                        <tr>
                            <td>2019.3 ～ 2019.3.8</td>
                            <td>15.6</td>
                        </tr>
                        <tr>
                            <td>2024.2.9 ～ 2024.2.13<p>2025.1.0 ～ 2025.1.6</p></td>
                            <td>15.10</td>
                        </tr>
                        <tr>
                            <td>2024.2.14 ～ 2024.2.16<p>2025.1.7 ～ 2025.1.9</p></td>
                            <td>15.13</td>
                        </tr>
                        <tr>
                            <td>
                                <p>2024.2.17</p>
                                <p>2025.1.10</p>
                                <p>2025.3 ～ 2025.3.5</p>
                            </td>
                            <td>15.14</td>
                        </tr>
                        <tr>
                            <td>2025.3.6</td>
                            <td>15.16</td>
                        </tr>
                        <tr>
                            <td>
                                <p>2026.2.x ～ 2026.3.x</p>
                            </td>
                            <td>17.7</td>
                        </tr>
                    </tbody>
                </table>

レガシーとの互換性

次の表には、2 つの列が含まれています。

1. PostgreSQL バージョン (Tableau サーバーに同梱) は、ローカル リポジトリ用に Tableau Server とともにインストールされるバージョンです。
2. 外部リポジトリでサポートされている PostgreSQL のすべてのバージョン。

**注:**  
\-バージョン 10 より前の PostgreSQL バージョンの場合、最初の 2 つの数字がメジャー バージョンを表し、最後の数字がマイナー バージョンを表しています。たとえば、バージョン 9.4.1 では、9.4 はメジャー バージョンを示し、.1 はマイナー バージョンを示します。  
\-PostgreSQL バージョン 10 以降では、最初の数字がメジャー バージョンを表し、最後の数字がマイナー バージョンを表しています。たとえば、バージョン 11.1 では、11 はメジャー バージョンを示し、.1 はマイナー バージョンを示します。  
\-Tableau Server に同梱の Postgres バージョンとメジャー バージョンが同じで、マイナー バージョンがより新しい PostgreSQL バージョン、使用が明示的に許可されている古い Postgres　SQL バージョンは、外部リポジトリで使用できます。

<table style="width: 100%;" class="simple-table">
                                <colgroup><col>
                                <col>
                                <col>
                                </colgroup><tbody>
                                    <tr style="height: 35px;">
                                        <td>Tableau Server バージョン</td>
                                        <td>PostgreSQL バージョン (Tableau サーバーに同梱)</td>
                                        <td>外部リポジトリでサポートされている PostgreSQL の代替バージョン</td>
                                    </tr>
                                    <tr>
                                        <td>2019.3 - 2019.3.3</td>
                                        <td>9.6.11</td>
                                        <td>
                                            <p>9.6.x (x が 12 以上)</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2019.3.4 - 2019.3.10</td>
                                        <td>9.6.15</td>
                                        <td>9.6.x (x が 16 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2019.3.11 - 2019.3 14</td>
                                        <td>9.6.17</td>
                                        <td>9.6.15 または 9.6.x (x が 18 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2019.4 - 2019.4.1</td>
                                        <td>9.6.14</td>
                                        <td>9.6.x (x が 15 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2019.4.2 - 2019.4.6</td>
                                        <td>9.6.15</td>
                                        <td>9.6.x (x が 16 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2019.4.7 - 2019.4.13</td>
                                        <td>9.6.17</td>
                                        <td>9.6.15 または 9.6.x (x が 18 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2020.1 - 2020.1.6</td>
                                        <td>9.6.15</td>
                                        <td>9.6.x (x が 16 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2020.1.7 - 2020.3.2</td>
                                        <td>9.6.17</td>
                                        <td>9.6.15 または 9.6.x (x が 18 以上)</td>
                                    </tr>
                                    <tr>
                                        <td>2020.4 - 2021.4</td>
                                        <td>12.8</td>
                                        <td>
                                            <p>12.8 または 12.x (x が 9 以上)</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2022.1 以降</td>
                                        <td>13.3</td>
                                        <td>13.3 または 13.x (x が 4 以上)</td>
                                    </tr>
                                </tbody>
                            </table>

## 実行可能なユーザー

Tableau Server 管理者が、Tableau Server のアップグレードと構成を行うことができます。