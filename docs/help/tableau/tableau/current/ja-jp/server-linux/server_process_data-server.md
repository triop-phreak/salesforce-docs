---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c54dec9694f5124e9efaf6aecac6084e017df1053d064b67214a5ac4c2d314c9
title: Tableau Server の Data Server
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 161548ebb6671b90a740e38e9cd63930a75fe9d38ddac7fd38e02f780d18aaaf
description: Understand the Tableau Server Data Server process for published data sources.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の Data Server

データ サーバーは、Tableau Server 上のパブリッシュされたデータ ソースへの接続を管理します。Data Server の可用性を高くするには、1 つ以上の Data Server プロセスをクラスタの複数のノードで実行するように構成します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Data Server
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Data Server のステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Data Server プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

Data Server のプロセスが失敗するとどうなりますか? Data Server プロセスを介して実行されているクエリではエラーが発生し、ビューのレンダリング、抽出更新、またはアラートの失敗に繋がります。失敗した操作の再試行を含むその後の要求は、機能している Data Server が再ルーティングされた要求を受け入れることができる限り成功します。

Tableau Server の機能は Data Server に依存していませんが、実行中の Data Server がないと、サーバー上のワークブックではパブリッシュされたデータ ソースに対してクエリを実行したり、接続したりする機能が失われます。それらのデータ ソースで Data Server を使用しないビューは、引き続き正常に機能します。