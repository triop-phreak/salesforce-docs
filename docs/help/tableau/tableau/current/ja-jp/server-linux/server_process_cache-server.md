---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acf69efda9312045e1d92484ecf41e8cf4b2cc40f2465d14188339ecb699cbce
title: Tableau Server のキャッシュ サーバー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71bda3e9ae965786f57f23741c829624925d923013ee01e95aaf0fe022534ee9
description: Understand the Tableau Server Cache Server process for query caching.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のキャッシュ サーバー

キャッシュ サーバーにより、共有されている外部クエリのキャッシュが提供されます。今後の要求を高速で実行するために以前のクエリの情報を保持するキーと値のペアのキャッシュです。キャッシュ サーバーの可用性を高くするには、1 つまたは複数のキャッシュ サーバー プロセスをクラスタの複数のノードで構成します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                    Cache Server
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Cache Server  のステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Cache Server  プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

キャッシュ サーバー プロセスが停止するとどうなりますか? 比較的軽い影響があります。Tableau Server は引き続き動作しますが、キャッシュされた結果を利用できないため、操作に時間がかかる場合があります。クエリが再実行される際に、再起動されたキャッシュ サーバーで再読み込みが行われ、最終的にエンド ユーザーでの速度が向上します。実際には、キャッシュ サーバーには可用性の影響はありませんが、エンド ユーザーでのさまざまなシナリオのパフォーマンスに影響があります。

ユーザーのパフォーマンスに対する影響を軽減するには、クラスタ全体でこのタイプのプロセスを複数実行します。各ノードが 2 個以下になるように制限して、最大 6 個のキャッシュ サーバー インスタンスをインストールすることをお勧めします。当社のテストでは、Tableau Server インストールに合計 6 個を超えるキャッシュ サーバー インスタンスをインストールしてもパフォーマンスの向上が見られず、パフォーマンスに悪影響を与える可能性があることが示されています。

エラーが発生したキャッシュ サーバー プロセスは、コンピューター自体に他の点で問題がない限り自動的に再起動し、キャッシュ サーバー プロセスは再起動します。