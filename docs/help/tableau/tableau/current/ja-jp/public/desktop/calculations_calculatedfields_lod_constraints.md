---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 869e14b37e8d3a153139f68513a3956df227db555f9d8d96c8866acf510a5016
title: 詳細レベル表現に対するデータ ソースの制約
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_lod_constraints.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_lod_constraints.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d8ba1617ceb2e225c35bf1246f0726bfb2e5832d840dddc19ad2b56645f453d
description: Understand data source constraints and version limits for Level of Detail expressions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# 詳細レベル表現に対するデータ ソースの制約

一部のデータ ソースでは、より新しいバージョンでのみ詳細レベル表現をサポートしています。一部のデータ ソースは、詳細レベル表現をまったくサポートしていません。

さらに、一部のデータ ソースは、複雑さの制限があります。Tableau は、これらのデータベースに関する計算を無効にしませんが、計算があまりにも複雑な場合、クエリのエラーが発生する可能性があります。

<table class="table--stripes">
                    <tbody>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><b>データ ソース</b>
                            </td>
                            <td class="BodyD-Column1-Body1"><b>サポート</b>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td>
                            <td class="BodyD-Column1-Body1">Hive 0.13 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Aster Database</td>
                            <td class="BodyD-Column1-Body1">バージョン 4.5 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Cloudera Hadoop</td>
                            <td class="BodyD-Column1-Body2">Hive 0.13 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Cloudera Impala</td>
                            <td class="BodyD-Column1-Body1">Impala 1.2.2 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">キューブ (多次元データ ソース)</td>
                            <td class="BodyD-Column1-Body2">サポートされていません。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">DataStax Enterprise</td>
                            <td class="BodyD-Column1-Body1">サポートされていません。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Firebird</td>
                            <td class="BodyD-Column1-Body1">バージョン 2.0 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">汎用 ODBC</td>
                            <td class="BodyD-Column1-Body2">制限。特定のデータ ソースに依存。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Google Big Query</td>
                            <td class="BodyD-Column1-Body1">標準 SQL はサポートされていますが、レガシー SQL はサポートされていません。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td>
                            <td class="BodyD-Column1-Body2">
                                <p>Hive 0.13 以降でサポート。</p>
                                <p>HIVE バージョン 1.1 では、交差結合を生成する詳細レベル表現は、信頼性が高くありません。</p>
                                <p>交差結合は、結合する明示的なフィールドがない場合に発生します。たとえば、詳細レベル表現 <code>{fixed [Product Type] : sum(sales)}</code> では、ビューが 1 つのディメンション [<span class="uicontrol">Ship Mode</span>] のみを含んでいる場合、交差結合が作成されます。交差結合では、1 番目のテーブルの各行と 2 番目のテーブルの各行を組み合わせた行を生成します。</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">IBM DB2</td>
                            <td class="BodyD-Column1-Body2">バージョン 8.1 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">MarkLogic</td>
                            <td class="BodyD-Column1-Body1">バージョン 7.0 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Microsoft Access</td>
                            <td class="BodyD-Column1-Body2">サポートされていません。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Microsoft Jet ベースの接続 (Microsoft Excel、Microsoft Access、およびテキスト用のレガシー コネクタ)</td>
                            <td class="BodyD-Column1-Body1">サポートされていません。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Microsoft SQL Server</td>
                            <td class="BodyD-Column1-Body2">SQL&nbsp;Server 2005 以降。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Mongo DB</td>
                            <td class="BodyD-Column1-Body2">サポートされていません。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td>
                            <td class="BodyD-Column1-Body2">バージョン 7.0 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Oracle</td>
                            <td class="BodyD-Column1-Body1">バージョン 9i 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td>
                            <td class="BodyD-Column1-Body2">バージョン 3.1 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Pivotal Greenplum</td>
                            <td class="BodyD-Column1-Body1">バージョン 3.1 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">PostgreSQL</td>
                            <td class="BodyD-Column1-Body2">バージョン 7 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">SAP Sybase IQ</td>
                            <td class="BodyD-Column1-Body2">バージョン 15.1 以降でサポート。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Splunk</td>
                            <td class="BodyD-Column1-Body2">サポートされていません。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Vertica</td>
                            <td class="BodyD-Column1-Body1">バージョン 6.1 以降でサポート。</td>
                        </tr>
                    </tbody>
                </table>