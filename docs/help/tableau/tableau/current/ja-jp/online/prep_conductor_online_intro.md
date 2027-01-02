---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db1ce87894585b4d2862cfdbc113ffb59a48a3acb1568fd22f3dee7bff894d42
title: Tableau Prep Conductor
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/ja-jp/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92b71f632517a8c9678e502b9767be32ed4deacb762155c7c4b933b1f5be83a2
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor を使用すると、Tableau Cloud で利用可能なスケジュール調整機能および追跡機能を活用して、フローを自動的に実行してフロー出力を更新できます。Tableau Prep Conductor は データ管理 の一部であり、フローの実行をスケジュールするために有効にする必要があります。

**注**: スケジュールに従ってフローを実行するか、メール通知を設定する場合にのみ データ管理 が必要になります。フローを公開し、Web 上で手動で実行するために データ管理 ライセンスは必要ありません。作成者は、フローの作成と編集をサーバー上で直接行うこともできます。Web 上でのフローの作成の詳細については、[Web 上の Tableau Prep](https://help.tableau.com/current/online/ja-jp/prep_web_auth.htm)を参照してください。

Tableau Prep Builder で作成されたフローは、その実行をスケジュールする前に Tableau Cloud にパブリッシュする必要があります。フローのパブリッシュは、データ ソースやワークブックのパブリッシュに似ています。フローでファイルをパッケージ化するか、データ ソースへの直接接続を指定して、データの変更に応じてフロー入力を更新できます。フローがデータベースに接続する場合は、認証タイプを指定し、データにアクセスするための認証資格情報を設定します。

フローをパブリッシュして他のユーザーと共有したり、Web 上で編集を続けたりすることもできます。たとえば、不完全なフローを Tableau Cloud にパブリッシュしてから、編集モードで Web 上でフローを開き、作業を続行します。また、入力ステップ (適切に構成されている) のみでフローを作成して同僚と共有すると、その同僚は、フローをコンピューターにダウンロードし、独自のフローを作成してパブリッシュできます。

フローを実行するには、フローに出力ステップが含まれていて、エラーや互換性のない機能が含まれていないようにする必要があります。フローのパブリッシュの詳細については、[「Tableau Server または Tableau Cloud へのフローのパブリッシュ」](https://help.tableau.com/current/prep/ja-jp/prep_conductor_publish_flow.htm)を参照してください。非互換性の詳細については、[「Tableau Prep とのバージョン互換性」](https://help.tableau.com/current/prep/ja-jp/prep_conductor_compatibility.htm)を参照してください。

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
                                    <li>フローを編集します (バージョン 2020.4 以降)。</li>
                                    <li>
                                        <p><span class="uicontrol">[実行履歴]</span> タブにフロー実行の結果とエラーを表示します。</p>
                                    </li>
                                    <li>
                                        <p><span class="uicontrol">[管理ビュー]</span> を使用して、フローのパフォーマンス履歴を追跡する新しいビューなど、サーバーとサイトのアクティビティを監視します。</p>
                                    </li>
                                    <li>
                                        <p>REST API を使用してフローを実行します</p>
                                    </li>
                                    <li>
                                        <p>失敗したフロー実行の詳細なアラートを表示します。</p>
                                    </li>
                                    <li>
                                        <p>フローの実行に失敗したことやその理由を通知するメールをフロー所有者に送信するように、メール通知アラートを設定します。</p>
                                        <p>アラートの設定の詳細については、<a href="https://help.tableau.com/current/online/ja-jp/prep_conductor_monitor_flow.htm">「フローの状態およびパフォーマンスの監視」</a>を参照してください。</p>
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

## Tableau Cloud での Tableau Prep Conductor の有効化

データ管理 を購入してライセンスを取得した後、Tableau Cloud で Prep Conductor を有効にする必要があります。詳細については、[](https://help.tableau.com/current/online/ja-jp/prep_conductor_configure_online)[Tableau Prep Conductor の Tableau Cloud サイトでの有効化](https://help.tableau.com/current/online/ja-jp/prep_conductor_configure_online.htm)および[データ管理 のライセンス](https://help.tableau.com/current/online/ja-jp/dm_license.htm)を参照してください。

## このセクションの他の記事