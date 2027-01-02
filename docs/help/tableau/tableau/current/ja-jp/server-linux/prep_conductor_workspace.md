---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98a9dfa0d3ad5cf63911ef85d9e9835c1bad4703c0b50698a6145e80d7e7677e
title: フローのワークスペースについて
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e33fbea197752e309ce8c2bb349fafb0c5ead9ddc92cad37dfa480efe0f0500f
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# フローのワークスペースについて

フローをパブリッシュした後、Tableau Server でタスクまたはリンクされたタスク (バージョン 2021.3 以降) をスケジュールすると、フローを定期的に自動で実行して、出力データを最新の状態に保つことができます。フローはいつでも手動で実行できます (データ管理 は必要ありません)。

Tableau Prep Conductor は、Tableau Server で Tableau Desktop からのワークブックやデータ ソースを管理するための機能と同じような、フロー管理の機能を多く活用します。たとえば、抽出更新と同じように、スケジュールされたフロー タスクやオンデマンド フローの実行はバックグラウンド タスクとしてキューに入れられます。ただし、フローの操作に関しては、いくつかの違いがあります。

## フローの \[概要\] ページ

フローの \[概要\] ページは、メインのランディング ページです。このページでは、フローに関するデータを表示し、フローのスケジュール、監視、保守を行うことができます。データ管理 がない場合は、別のオプションがあります。

リスト内のフローをクリックして、フローの \[概要\] ページを開きます。\[コンテンツ\] > \[探索\] > \[すべてのフロー\] から、またはフローを含むプロジェクトを開くことで、そこに移動できます。

![Tableau Prep フローの \[概要\] ページ。](Img/prep_parameters_flow_overview.png)

1. ヘッダーには、フロー名、フロー所有者、フローの最後更新日がリストされます。バージョン 2020.4 以降では、\[編集\] をクリックすると既存のフローを編集できます。
    
    フローをお気に入りに追加したり、\[その他のアクション\] ![3 つのドットで表される \[その他のオプション\] メニュー オプション。](Img/prep_server_rmoremenu.png) メニューから、フローの編集、実行、ダウンロード、権限設定、フロー所有者の変更、以前のバージョンのフローへの復元などを行うこともできます。
2. フローの説明を表示および編集し、タグを設定して、他の人がそのフローを検索して見つけられるようにします。
3. フローの出力ステップを、フローに適用されたパラメーター (バージョン 2021.4 以降)、最終更新のステータス、出力が割り当てられたスケジュール、および最後のフロー実行におけるエラーとともに表示します。\[実行\] ![フロー実行ボタンは、円の中に右向きの矢印ポイントとして表示されます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_server_run_button.png) ボタンをクリックして、すべての出力ステップまたは個々の出力ステップをオンデマンドで実行します。
    
    <table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td><span class="uicontrol">パラメーター</span>
                                    </td>
                                    <td>
                                        <p>フローにパラメーターが含まれている場合、フローで最後に実行されたパラメーター値が表示され、生成されたすべての出力が <span class="uicontrol">[出力]</span> 列に表示されます。フローが実行されると、パラメーター値を入力するように求められます。</p>
                                        <p>システム パラメーター (バージョン 2023.2 以降) はフロー実行時に自動的に生成され、システム パラメーターのタイプが <span class="uicontrol">[パラメーター]</span> 列に表示されます。フローに最後に適用されたシステム パラメーター値を確認するには、フローを編集します。</p>
                                        <p>フローでパラメーターを使用する方法の詳細については、Tableau Prep ヘルプの<a href="https://help.tableau.com/current/prep/ja-jp/prep_parameters.htm" target="_blank">「フローでパラメーターを作成して使用する」</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><span class="uicontrol">ステータス</span>
                                    </td>
                                    <td>フローが正常に実行されると、データ ソースである出力がリンクになり、クリックして <span class="uicontrol">[データ ソース]</span> ページを開き、データソースに関する詳細情報を表示したり、フロー入力接続を編集したりできます。</td>
                                </tr>
                                <tr>
                                    <td><span class="uicontrol">スケジュール</span>
                                    </td>
                                    <td>
                                        <p><span class="uicontrol">[スケジュール]</span> フィールドで、出力ステップを割り当てているスケジュールされたタスクを表示します。フロー出力は、1 つまたは複数のタスクに割り当てることができます。</p>
                                        <p>スケジュールがまだ割り当てられていない場合は、<span class="uicontrol">[新しいタスクの作成]</span> をクリックして、出力ステップをスケジュールに追加します。フローをすぐに実行して特定の出力ステップを更新するには、行の左側にある <span class="uicontrol">[実行]</span> <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_server_run_button.png" alt="フロー実行ボタンは、円の中に右向きの矢印ポイントとして表示されます。"> ボタンをクリックします。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><span class="uicontrol">エラー</span>
                                    </td>
                                    <td>
                                        <p>フローにエラーがある場合、フローの実行は失敗します。接続エラーは、フローの <span class="uicontrol">[接続]</span> タブに移動し、入力接続を編集することで直接解決できます。</p>
                                        <p>その他のフロー エラーを解決するには、フローを編集してからパブリッシュし直して、フローの実行をもう一度試行します。以前のバージョンの Tableau Prep Builder を使用している場合は、<span class="uicontrol">[その他のアクション]</span> <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_server_rmoremenu.png" alt="3 つのドットで表される [その他のオプション] メニュー オプション。"> メニューから、Tableau Prep Builder でフローをダウンロードして開き、パブリッシュし直してフローの実行をもう一度試すこともできます。</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
4. フローのイメージを表示します。

### データ管理 のないフロー概要ページ

サーバーに データ管理 がインストールされていなくても、フローを Tableau Server にパブリッシュできますが、フローを管理するためのオプションは少ししか表示されません。

![Tableau Prep 接続。](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_webauth_no_dm_addon.png)

## フロー接続ページ

フローの入力場所と出力場所、接続タイプ、認証設定、入力ステップと出力ステップ、および接続エラーを表示します。フローをパブリッシュするときは認証を設定できます。詳細については、[「フローのパブリッシュ」](https://help.tableau.com/current/prep/ja-jp/prep_conductor_publish_flow.htm)を参照してください。

データベース入力タイプの場合、入力接続の \[その他のアクション\]![3 つのドットで表される \[その他のオプション\] メニュー オプション。](Img/prep_server_rmoremenu.png) メニューをクリックすると、接続を編集してサーバー名、ポート、ユーザー名、パスワードを変更することができます。

![Tableau Prep の接続タイプとそのソースの表。](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_serverconnections.png)

## フローのスケジュールされたタスクのページ (データ管理必須)

フローが割り当てられているスケジュール、それらのスケジュールに含まれている出力、およびフローに適用されているパラメーターを表示します (バージョン 2021.4 以降)。管理者は、スケジュールのリンクをクリックして \[スケジュール\] ページを開くと、そのスケジュールに割り当てられているフローのリストを表示できます。フローをスケジュールに割り当てる方法の詳細については、[Tableau Cloud](https://help.tableau.com/current/online/ja-jp/prep_conductor_online_schedule_flow_task.htm) または [Tableau Server](https://help.tableau.com/current/server/ja-jp/prep_conductor_schedule_flow_task.htm) ヘルプの「フロー タスクのスケジュールを設定する」を参照してください。

スケジュール上の出力や、リンクされたタスク (バージョン 2021.3 以降) に割り当てられたタスクを表示するには、\[スケジュールの種類\] 列のリンクをクリックします。

このページから、新しいタスクを追加したり、既存のタスクを管理したりすることもできます。既存のタスクに対してアクションを実行するには、タスク カードのチェック ボックスを選択し、\[アクション\] ドロップダウン メニューをクリックしてタスクを実行、編集、または削除します。

設定した回数連続してフローを実行できなかった場合、フローは自動的に中断されます。

そのステータスは、\[概要\] タブとこのタブで確認できます。中断されたタスクは、このメニューから再開できます。

中断されたフロー タスクのしきい値を設定する方法については、[「ステップ 5: オプションのサーバー構成」](https://help.tableau.com/current/server/ja-jp/prep_conductor_config_server_optional.htm)を参照してください。中断されたフロー タスクの詳細については、[エラーを表示して解決する](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_monitor_flow.htm#View_Errors)を参照してください。

**注:** フローの \[スケジュールされたタスク\] ページは、バージョン 2021.3 で再設計されました。サーバーのバージョンによって、ビューが異なる場合があります。

![\[スケジュールされたタスク\] タブが選択された \[フロー\] ページ](Img/prep_parameters_scheduled_tasks.png)

## スケジュール ページ

\[スケジュール\] ページで、スケジュールに割り当てられたフローと、フロー実行の詳細を表示できます。スケジュールにリンクされたタスクが含まれている場合 (バージョン 2021.3 以降)、リンクされたタスクに含まれるフローの数が表示されます。

スケジュールをオンデマンドで実行し、スケジュールに割り当てられたすべてのフローを実行できます。1 つまたは複数のフローを選択してから、\[アクション\] メニューを使用して、フローのスケジュールまたは優先度を変更したり、スケジュールから選択したフローを削除したり、中断されたフローを再開したりすることもできます。

スケジュールの設定方法については、[「ステップ 3: フロー タスクのスケジュールを作成する」](https://help.tableau.com/current/server/ja-jp/prep_conductor_create_schedule_definitions.htm)を参照してください。

![優先度、ステータス、最終実行、次回のスケジュールされた実行、エラーなどのフローの詳細を表示する表。](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_server_schedules_page.png)

## フロー実行履歴 (データ管理必須)

フローの実行履歴のリストを表示、検索、および並べ替えます。このページには、実行タイプ、各フロー実行に含まれるフローに適用されるパラメーター値 (バージョン 2021.4 以降)、生成された行の期間と数など、フロー実行に関する詳細も含まれています。

フロー出力にエラーがある場合、エラーにカーソルを合わせるとメッセージを表示できます。該当する場合は、エラー メッセージ内の \[接続に移動\] リンクをクリックし、\[接続\] ページに移動して接続エラーを修正します。フローを直接編集してエラーを修正することも、\[フローのダウンロード\] をクリックして Tableau Prep Builder でフロー エラーをダウンロードして修正し、フローをもう一度パブリッシュして Tableau Prep Conductor で管理を継続することもできます。

**注:** フローの実行履歴は、フローが削除されない限り保持されます。

![\[実行履歴\] タブが選択され、\[エラー\] 列にエラーに関するメッセージが表示されています。](Img/prep_parameters_run_history.png)

## フロー リビジョン履歴

フローを以前のバージョンに戻す必要がある場合は、そのフローの \[その他のアクション\] ![3 つのドットで表される \[その他のオプション\] メニュー オプション。](Img/prep_server_rmoremenu.png) メニューで、\[リビジョン履歴\] を選択します。\[リビジョン履歴\] ダイアログで、元に戻したいフロー バージョンをリストから選択します。

![リビジョンを復元するオプションを備えた \[リビジョン履歴\] の表。](Img/prep_server_revisionhistory.png)

## 実行可能なユーザー

サーバー管理者は、データ管理 ライセンス キーを認証できます。

サーバー管理者は、Tableau Prep Conductor を有効にできます。

Creator は、フローを手動で作成、編集、および実行できます。データ管理 がインストールされている場合、Creator はスケジュールに従ってフローを実行できます。