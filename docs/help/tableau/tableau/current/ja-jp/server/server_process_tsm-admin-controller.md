---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61d36fbced8cb0c47e1c462680edbc4c50e2c29e7dd42dbe077e927eea0603cb
title: Tableau Server 管理コントローラー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74f82644e994c58c2e975336ab888443b9ea8b979733ffc621b76e3df80d7bec
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[メイン コンテンツに進む](#main-content)

# Tableau Server 管理コントローラー

管理コントローラーのプロセスは TSM REST API をホストし、Tableau Server の展開を構成および管理します。クラスタ全体には管理コントローラーのインスタンスが 1 つしかないことがあります。

このプロセスは、インストール中にクラスタの最初のノードに自動的に構成されます。明示的に構成する必要はありません。

管理コントローラーは、_TSM コントローラー_や_TSM 管理コントローラー_とも呼ばれます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Administration Controller
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Administration Controller プロセスのステータスは [ステータス] ページに <span class="uicontrol">TSM&nbsp;コントローラー</span>として表示されます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Administration Controller プロセスが生成したログは <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code> にあります。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## 管理コントローラー プロセスが失敗した場合の処理

管理コントローラーに障害が発生した場合でも、Tableau Server クラスタは引き続き機能します。ただし、tsm コマンドと TSM Web UIは使用できなくなります。管理コントローラーが再起動し、実行中になるまで、構成やトポロジに対する変更や更新を行うことはできません。他の TSM サービスと同様、管理コントローラーが停止したり障害が発生した場合は、自動的に再起動されます。

ノードで管理コントローラーが起動していない場合は、次のコマンドを実行してサービスを手動で開始できます。

`sc start tabadmincontroller_0`

## 管理コントローラーを移動する

最初のノードに障害が発生した場合は、管理コントローラーとライセンス発行サービスを別のノードに移動して、Tableau Server が機能し続けることができるようにする必要があります。この方法の詳細については、[初期ノードの障害からの回復](https://help.tableau.com/current/server/ja-jp/distrib_ha_init_node_fail.htm)を参照してください。

## 管理コントローラーを再起動する

TSM 管理コントローラーを を再起動します。

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**注:** これらのコマンドは管理者としてコマンド プロンプトから実行する必要があります。PC の構成方法に応じ、`C:\Windows\System32` フォルダーでコマンドを実行する必要がある場合があります。

**注:** tabadmincontroller の再起動には数分かかる場合があります。コントローラーを完全に再起動させる前に次の手順で保留中の変更を適用しようとする場合、TSM はコントローラーに接続できなくなります。`tsm status -v` コマンドを使用して、コントローラーが実行されていることを確認できます。Tableau Server 管理コントローラーが「実行中」として表示されます。