---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f61f34fa8767e3ab6b12935fa407afc6796466872a341a828c33c03ea78480e
title: Tableau Server 管理エージェント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c29f855f4f0274a43f39d2b7063b21d0c73aa744e054cf99980b3fa231fa8d5b
description: Understand the Tableau Server Administration Agent process.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server 管理エージェント

管理エージェントは、構成またはトポロジーへの変更がないか調整サービスを監視して、新しい構成を各サービス (構成) へ提供するか、新しいサービスを展開して古いものを削除します (トポロジー)。。管理エージェントは、各サービスのステータスをチェックし、それを Coordination サービスに報告します。このプロセスは、インストール中に、クラスタのノードごとに自動的に構成されます。明示的に構成する必要はなく、それを行うこともできません。

管理エージェントは、_Tableau サービスマネージャーエージェント_とも呼ばれます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Administration Agent
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Administration Agent プロセスのステータスは [ステータス] ページに表示されません。ステータスを表示するには、TSM CLI を使用します。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Administration Agent プロセスが生成したログは <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

管理エージェントプロセスが失敗した場合の処理同じノードで実行されている他のすべての Tableau Server プロセスは、\[Tableau サービスマネージャー\] ステータスページに"使用不可"と表示されます。Tableau Server は正常に動作しますが、クラスタに設定/トポロジー変更を加えることはできません。管理エージェントプロセスが失敗しても、パーソナルコンピューター自体が正常である場合は自動的に再起動します。ノードで管理エージェントが起動していない場合は、次のコマンドを実行してサービスを手動で開始できます。

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`