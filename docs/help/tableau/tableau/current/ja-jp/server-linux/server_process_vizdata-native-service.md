---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04ad96dd64bb6b82267c9896055c889adf5212afb2a8138c494ba635c3a881dd
title: Tableau Server VizData ネイティブ サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f92712a3c1f495d2aa2d9f6c80e6cc735d6007a30526e716c741062bfaa41ece
description: Understand the Tableau Server VizData Native Service.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server VizData ネイティブ サービス

VizData ネイティブ サービスは、Tableau Server 上で VizData サービスと通信し、パブリッシュされたデータ ソース接続とセッションを管理するコア サービスです。このサービスは Tableau Server によって内部的に管理され、管理者が構成することはできません。VizData ネイティブ サービスのインスタンスは、VizData サービスのインスタンスを持つすべてのノード上で 1 対 1 のマッピングで自動的に構成されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     VizData Native Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 VizData Native Service のステータスは [ステータス] ページに表示されます。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 VizData Native Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code> にあります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

VizData ネイティブ サービスに障害が発生した場合、プロセスは、Tableau Server によって数秒以内に自動的に再起動されます。エラーや問題は、`nativeapi_vizdatanativeservice_*.txt` に記録されます。

`control_vizdatanativeservice_node*.log` には、サービスの開始と有効化に関する情報が含まれています。

VizData ネイティブ サービスのインスタンスは、VizData サービスのインスタンスの数に合わせて各ノードで自動的にスケールアップまたはスケールダウンされ、Tableau によって内部的に管理されます。管理者がサービスに関連して設定できることは何もありません。

パブリッシュされたデータ ソース接続を正常に保つには、VizData サービスと VizData ネイティブ サービスの両方が正常な状態で実行されて、要求に応答する必要があります。既定では、更新またはクリーン インストール後にデータ サーバーがインストールされているノードに両方のサービスが追加されます。