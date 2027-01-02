---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 730361202253b1b3a7a3caca171f960798b964911533866c447683a6ecc5b5c5
title: Tableau Prep Conductor
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a0f761f9a51660f9d3ef6084daaed173da237c9ee236195e4fc852c22b8b55b
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor を使用すると、Tableau Server で利用可能なスケジュール調整機能および追跡機能を活用して、フローを自動的に実行してフロー出力を更新できます。Tableau Prep Conductor は、Tableau Server バージョン 2019.1 で導入された Tableau データ管理 の一部であり、フローの実行をスケジュールするために有効にする必要があります。

Tableau Server での Tableau Prep Conductor プロセスの詳細については [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/ja-jp/server_process_prep_conductor.htm)を参照してください。

**注**: バージョン 2020.4 以降、スケジュールに従ってフローを実行する場合や REST API を使用してフローを実行する場合は、データ管理 ライセンスが必要です。  
フローをパブリッシュして Web 上で手動で実行したり、Creator としてサーバー上で直接フローを作成および編集したりする場合は、データ管理 は必要ありません。  

Tableau Prep Builder で作成されたフローは、その実行をスケジュールする前に Tableau Server にパブリッシュする必要があります。

フローのパブリッシュは、Tableau Desktop でデータ ソースやワークブックをパブリッシュすることに類似しています。フローでファイルをパッケージ化するか、データ ソースへの直接接続を指定して、データの変更に応じてフロー入力を更新できます。フローがデータベースに接続する場合は、認証タイプを指定し、データにアクセスするための認証資格情報を設定します。

フローをパブリッシュして他のユーザーと共有したり、Web 上で編集を続けたりすることもできます。たとえば、不完全なフローを Tableau Server にパブリッシュしてから、編集モードで Web 上でフローを開き、作業を続行します。また、入力ステップ (適切に構成されている) のみでフローを作成して同僚と共有すると、その同僚は、フローをコンピューターにダウンロードし、独自のフローを作成してパブリッシュできます。

フローを実行するには、フローに出力ステップが含まれていて、エラーや互換性のない機能が含まれていないようにする必要があります。フローのパブリッシュの詳細については、[「Tableau Server または Tableau Cloud へのフローのパブリッシュ」](https://help.tableau.com/current/prep/ja-jp/prep_conductor_publish_flow.htm)を参照してください。非互換性の詳細については、[「Tableau Prep とのバージョン互換性」](https://help.tableau.com/current/prep/ja-jp/prep_conductor_compatibility.htm)を参照してください。

フローの正常性を追跡するのは簡単です。無効な計算や失敗した接続などのエラーが原因でフローが実行されない場合は、Tableau Server でエラーをすぐに修正できます。接続を編集するか、フローを編集してエラーを修正してから、もう一度パブリッシュして中断したところから再開できます。

次の表は、Tableau Prep Conductor が有効になっているときに データ管理 がある場合とない場合のフロー管理機能を示しています。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th><span class="mc-variable Variables.DM_sku variable">データ管理</span> と Tableau Prep Conductor が有効になっている場合</th>
                            <th><span class="mc-variable Variables.DM_sku variable">データ管理</span> がない場合</th>
                        </tr>
                        <tr>
                            <td>
                                <ul>
                                    <li>
                                        <p><span class="uicontrol">[Content (コンテンツ)]</span> ページでの最近のアクティビティなど、フローに関する詳細を表示および監視します。</p>
                                    </li>
                                    <li>
                                        <p>フローを編集します (バージョン 2020.4 以降)。</p>
                                    </li>
                                    <li>
                                        <p><span class="uicontrol">[実行履歴]</span> タブにフロー実行の結果とエラーを表示します。</p>
                                    </li>
                                    <li>
                                        <p><span class="uicontrol">[管理ビュー]</span> を使用して、フローのパフォーマンス履歴を追跡する新しいビューなど、サーバーとサイトのアクティビティを監視します。</p>
                                    </li>
                                    <li>
                                        <p>REST API を使用してフローを実行します。</p>
                                    </li>
                                    <li>
                                        <p>失敗したフロー実行の詳細なアラートを表示します。</p>
                                    </li>
                                    <li>
                                        <p>フローの実行に失敗したことやその理由を通知するメールをフロー所有者に送信するように、メール通知アラートを設定します。</p>
                                        <p>アラートの設定の詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/prep_conductor_monitor_flow.htm">フローの正常性とパフォーマンスの監視</a>」を参照してください。</p>
                                    </li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p><span class="uicontrol">[Content (コンテンツ)]</span> ページでの最近のアクティビティなど、フローに関する詳細を表示します。</p>
                                    </li>
                                    <li>
                                        <p>フローを編集します (バージョン 2020.4 以降)。</p>
                                    </li>
                                    <li>
                                        <p><span class="uicontrol">[接続]</span> タブで接続を表示および編集します。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Server での Tableau Prep Conductor の有効化

Tableau Server へのフローのパブリッシュを開始できるようになる前に、サーバーレベルおよびサイトレベルの設定を構成または確認し、Tableau Server でフローのパブリッシュ、スケジュール、およびモニタリングを行えるよう準備する必要があります。

以下のトピックを確認して、Tableau Prep Conductor のライセンス発行を理解し、Tableau Prep Conductor を有効にする方法をご覧ください。

- [Tableau Server での Tableau Prep Conductor の有効化および構成](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_config_server_overview.htm): このトピックでは Tableau Prep Conductor を有効および構成する方法について順を追って説明し、Tableau Server でフローのパブリッシュ、スケジュール、管理、および維持を許可する準備をします。
- [データ管理 のライセンス](https://help.tableau.com/current/server-linux/ja-jp/dm_license.htm)

## このセクションの他の記事