---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50f7ece7d5977ccb391bc6811012a45e21d78df249f9231a2add3d9b575f3421
title: Tableau Server VizData サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e1996e363cd6449ed28fb93700b284a5599d22994f7ae75351d2dc9523cb979
description: Understand the Tableau Server VizData Service for published data sources.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server VizData サービス

VizData サービス (vizdataservice) は、Tableau Server にパブリッシュされたデータ ソースへの接続を処理する新しいサービスです。Tableau Server にパブリッシュされたデータ ソースに対するクエリはすべて、VizData サービスによって処理されます。Prep のフローと Data Catalog のクエリは、Data Server によって処理されます。

VizData サービスの高可用性を確保するには、Tableau Server クラスター内の複数のノードで 1 つ以上の VizData サービス プロセスを構成します。

**注:** 2024.2.3 以降、Tableau Server のインストールには、VizData Service のインスタンスが少なくとも 1 つ必要です。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     VizData Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 VizData Service のステータスは [ステータス] ページに表示されます。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 VizData Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code> にあります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

VizData サービスが失敗するとどうなりますか? インスタンスによって処理されているパブリッシュされたデータ ソースへの要求は失敗します (ワークブック ビューをレンダリングできません) が、後続の要求は実行中の他の VizData サービス インスタンスにルーティングされます。失敗した VizData サービスを含むノードがまだ実行中の場合、失敗したプロセスは数秒以内に Tableau Server によって自動的に再起動されます。

`control_vizdataservice_node*.log` には、サービスの開始と有効化に関する情報が含まれています。

`vizdataservice_node*.log` には、発生したエラーまたは問題が含まれています。

VizData サービスは、Tableau Server でパブリッシュされたデータ ソースに対してクライアントがクエリを実行したり、接続したりするときに、データ サーバーから VizData サービスへのクライアント トラフィックの一部を置き換えます。VizData サービス プロセスが失敗すると、VizData サービスを通じて実行されるクエリも失敗します。ワークブックでは、パブリッシュされたデータ ソースに対してクエリを実行したり、接続したりすることができなくなります。

### 推奨事項

データ サーバーと同じインスタンスを持つノードで VizData Service のインスタンスを構成し、1 つのノードで両方のサービスを有効にして、さまざまなクライアントの Tableau Server でデータ ソースをパブリッシュするための接続を提供および管理することをお勧めします。

データ サービスを展開する各ノードで VizData サービス のインスタンスを構成することをお勧めします。また、このサービスは、Tableau Server にパブリッシュされたデータ ソースへの接続も提供および管理します。VizData サービスのインスタンスをさらに他のノードに追加すると、プロセスが複製され、VizData サービスでワークブックのダウンタイムが発生する可能性が低くなります。

最終的には、VizData サービスがデータ サーバーに代わって、Tableau Server にパブリッシュされたデータ ソースへの接続を行います。当面の間、VizData サービスは、後方互換性のためにデータ サーバー サービスと共存します。