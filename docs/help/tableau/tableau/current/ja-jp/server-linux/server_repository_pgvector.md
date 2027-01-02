---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b20a4cbf704fb54409242adad738aad1dc2163bf6ad92c80dced6565f399115
title: Tableau Server と PostgreSQL の pgvector 拡張機能について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37173013ad0256d60bcfbf2473fe37a84162be84e9411c147ffd0a9133226b2b
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server と PostgreSQL の pgvector 拡張機能について

バージョン 2026.3.0 以降、Tableau Server では、pgvector 拡張機能と呼ばれるオープンソースの PostgreSQL 拡張機能を必要とするサービスがインストールされます。この拡張機能は、PostgreSQL を実行しているコンピューターのオペレーティング システム レベルでインストールする必要があり、存在する場合は、インストールまたはアップグレードの際に Tableau Administration Service によって PostgreSQL で有効にされます。このトピックでは、Tableau Server のインストールまたはアップグレード時に必要な手順がある場合、その概要を説明します。

## Tableau Server のインストールまたはアップグレードの一般的なガイドライン

ほとんどのインストールまたはアップグレードのシナリオでは、追加の手順やアクションは必要ありません。特別な操作を行う必要があるのは、次のような場合のみです。

- 新規インストールまたはアップグレードにおいて、外部リポジトリとして Azure またはスタンドアロンの PostgreSQL インストールを使用する場合。
    
    - 外部リポジトリに Azure を使用する
        
        Azure を使用する場合は、Tableau Server をインストールする前に、pgvector 拡張機能がオペレーティング システム レベルで利用可能であり、PostgreSQL サーバーの許可リストにアクセスできることを確認する必要があります。詳細については、[「pgvector オープンソース GitHub リポジトリ」](https://github.com/pgvector/pgvector)のドキュメントおよび Azure のドキュメントを参照してください。
        
        または
    - 外部リポジトリに PostreSQL のスタンドアロン インスタンスを使用する
        
        スタンドアロンの外部リポジトリを使用する場合、使用している PostgreSQL の種類とバージョンによって手順が異なります。使用している特定の種類の PostgreSQL のドキュメントと、[「pgvector オープンソース GitHub リポジトリ」](https://github.com/pgvector/pgvector)のドキュメントを参照してください。

その他のインストールおよびアップグレードのシナリオでは、追加の手順は必要ありません。組織の通常の手順に従ってください。

- [Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)
- [PostgreSQL 外部リポジトリでの Tableau Server のインストール](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_new_install.htm)
- [Tableau Server のアップグレードの概要](https://help.tableau.com/current/server-linux/ja-jp/upgrade.htm)
- [新しいメジャー バージョンの PostgreSQL を外部リポジトリとして使用する Tableau Server のアップグレード](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_upgrade_postgres.htm)

## 製品の互換性

以下の表は、Tableau Server がサポートする PostgreSQL のバージョンを示しています。この表を使用して、外部リポジトリー用にインストールする PostgreSQL のバージョンを判別します。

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

## 実行可能なユーザー

Tableau Server 管理者が、Tableau Server のアップグレードと構成を行うことができます。