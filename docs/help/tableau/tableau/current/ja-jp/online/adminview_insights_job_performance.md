---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e7c6a3cb05097953323c0c3fe14a2915f8816faacbad306c97a684b0a08dba5
title: ジョブ パフォーマンスのデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_job_performance.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_job_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23818a81459eeb9e0d47266bbfefb0737e4286dfe9bc1ab0fb981e7a49d033c2
description: Build custom views from the Job Performance data source covering extract refreshes and flow runs.
---
[メイン コンテンツに進む](#main-content)

# ジョブ パフォーマンスのデータ ソース

ジョブ パフォーマンスには、サイトのバックグラウンド ジョブ (抽出更新やフロー実行など) に関するイベントおよびランタイム情報が含まれます。2023 年 5 月以降、ジョブ パフォーマンスには、Bridge クライアント名、プール データ、更新の開始時刻と完了時刻など、Tableau Bridge の更新データが含まれます。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

### 例: サイトで抽出更新とフロー実行がいくつ発生するか?

次のステップに従って、サイトで発生する抽出更新とフロー実行の合計数を表示するビューを作成します。

1. ジョブ パフォーマンスのデータ ソースに接続します。
2. \[データ\] ペインから \[アイテム名\]、\[アイテム タイプ\]、\[所有者のメール\]、\[ジョブ タイプ\] を \[行\] シェルフにドラッグします。
3. \[行\] シェルフで \[アイテム名\] を右クリックして、\[並べ替え\] を選択します。
4. \[並べ替え\] ダイアログで、\[並べ替え\] の \[フィールド\] と \[フィールド名\] の \[ジョブ ID\] を選択します。ダイアログを閉じます。
5. \[データ\] ペインから \[開始日 (ローカル)\] を \[列\] シェルフにドラッグします。
6. \[列\] シェルフで \[開始日 (ローカル)\] を右クリックし、\[正確な日付\] を選択します。これにより、ディメンションがメジャーに変換されます。
7. \[データ\] ペインから \[ジョブ結果\] と \[実行期間 (日数)\] をそれぞれ \[マーク\] カードの \[色\] と \[サイズ\] にドラッグします。

### 例: ジョブがキューに入れられている平均時間はどれくらいか?

次のステップに従って、ジョブがキューに入れられている平均時間を表示するビューを作成します。

1. ジョブ パフォーマンスのデータ ソースに接続します。
2. \[データ\] ペインから \[開始日\] を \[列\] シェルフに、\[開始日 (ローカル)\] を \[行\] シェルフにドラッグします。
3. \[列\] シェルフで \[開始日\] フィールドを右クリックし、2 番目の値セット (つまり、2022 年 5 月 11 日) から \[日\] を選択します。これにより、フィールドがメジャーに変換されます。
4. \[行\] シェルフで \[開始日 (ローカル)\] を右クリックし、最初の値セット (つまり、9) から \[その他\]、\[時間\] の順に選択します。
5. \[マーク\] カードで、\[形状\] ドロップダウン メニューから \[四角\] を選択します。
6. \[データ\] ペインから \[ジョブがキューに入れられている時間\] を \[マーク\] カードの \[色\] にドラッグします。フィールドを右クリックし、\[メジャー\]、\[平均\] の順に選択します。
7. \[データ\] ペインから \[ジョブ ID\] を \[マーク\] カードの \[サイズ\] にドラッグします。フィールドを右クリックし、\[メジャー\]、\[カウント (個別)\] の順に選択します。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドでジョブ パフォーマンスと他の管理者インサイト データ ソースを結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「アイテム ID = アイテム ID」でジョブ パフォーマンスをサイト コンテンツに結合する

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表には、ジョブ パフォーマンスのデータ ソースに含まれるフィールドがリストされています。データの各行は、一意のバックグラウンド ジョブと関連コンテンツ アイテムに対応しており、ジョブのステータス、期間、エラーの詳細に関する情報を提供します。

**注:** ジョブ パフォーマンス データ ソースには、仮想接続情報は含まれません。

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>フォルダー</th>
                            <th>フィールド名</th>
                            <th>タイプ</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td rowspan="9">Bridge</td>
                            <td>エージェントはプールされているか?</td>
                            <td>文字列</td>
                            <td>Bridge クライアントがプールの一部であるかどうかを示します</td>
                        </tr>
                        <tr>
                            <td>Agent Name</td>
                            <td>文字列</td>
                            <td>更新を実行した Bridge クライアントの名前</td>
                        </tr>
                        <tr>
                            <td>Agent Timezone</td>
                            <td>文字列</td>
                            <td>Bridge クライアントのタイムゾーン</td>
                        </tr>
                        <tr>
                            <td>Agent Version</td>
                            <td>文字列</td>
                            <td>マシンに導入されている Bridge のバージョン</td>
                        </tr>
                        <tr>
                            <td>Bridge Error Message</td>
                            <td>文字列</td>
                            <td>失敗したリクエストに関連付けられているエラー メッセージ</td>
                        </tr>
                        <tr>
                            <td>Bridge Error Type</td>
                            <td>文字列</td>
                            <td>更新エラーのタイプ</td>
                        </tr>
                        <tr>
                            <td>Bridge Initiator User Name</td>
                            <td>文字列</td>
                            <td>スケジュールされたタスクまたは手動実行から更新リクエストを開始したユーザー</td>
                        </tr>
                        <tr>
                            <td>Bridge Job Result</td>
                            <td>文字列</td>
                            <td>Bridge の更新ジョブの結果。成功または失敗。</td>
                        </tr>
                        <tr>
                            <td>Pool Name</td>
                            <td>文字列</td>
                            <td>Bridge クライアントに関連付けられているプールの名前</td>
                        </tr>
                        <tr>
                            <td rowspan="14">Dates</td>
                            <td>Bridge Completed At</td>
                            <td>日付/時刻</td>
                            <td>Bridge の更新が完了した日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Bridge Completed At (Local)</td>
                            <td>日付/時刻</td>
                            <td>Bridge の更新が完了した日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Bridge Started At</td>
                            <td>日付/時刻</td>
                            <td>Bridge の更新が開始された日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Bridge Started At (Local)</td>
                            <td>日付/時刻</td>
                            <td>Bridge の更新が開始された日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Completed At</td>
                            <td>日付/時刻</td>
                            <td>ジョブが完了した日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Completed At (Local)</td>
                            <td>日付/時刻</td>
                            <td>ジョブが完了した日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Created At</td>
                            <td>日付/時刻</td>
                            <td>ジョブが作成された日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Created At (Local)</td>
                            <td>日付/時刻</td>
                            <td>ジョブが作成された日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Overflow Queued At</td>
                            <td>日付/時刻</td>
                            <td>ジョブがオーバーフロー キューに入れられた日時 (UTC)。これは、同時ジョブ容量にカウントされるジョブにのみ適用されます。他のジョブの場合は NULL です。</td>
                        </tr>
                        <tr>
                            <td>Overflow Queued At (Local)</td>
                            <td>日付/時刻</td>
                            <td>ジョブがオーバーフロー キューに入れられた日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Queued At</td>
                            <td>日付/時刻</td>
                            <td>ジョブがキューに入れられた日時 (UTC)。これは、同時ジョブ容量にカウントされないジョブにのみ適用されます。他のジョブの場合は NULL です。</td>
                        </tr>
                        <tr>
                            <td>Queued At (Local)</td>
                            <td>日付/時刻</td>
                            <td>ジョブがキューに入れられた日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Started At</td>
                            <td>日付/時刻</td>
                            <td>ジョブが開始された日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Started At (Local)</td>
                            <td>日付/時刻</td>
                            <td>ジョブが開始された日時。タイムゾーン パラメーターによって調整されます。夏時間は考慮されません。</td>
                        </tr>
                        <tr>
                            <td>Hyperlinks</td>
                            <td>Item Hyperlink</td>
                            <td>文字列</td>
                            <td>サイト上のアイテムの完全な URL</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Item</td>
                            <td>Item ID</td>
                            <td>文字列</td>
                            <td>ジョブに関連するアイテムの ID。ID は各アイテム タイプおよびサイト内で一意です。</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>文字列</td>
                            <td>アイテムの LUID。LUID は各アイテム タイプおよびサイト内で一意です。主に REST API を介してコンテンツを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>文字列</td>
                            <td>データ ソース、フロー、ワークブックの場合、ジョブが関連するアイテムの表示名。</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>文字列</td>
                            <td>ジョブが関連するアイテムのタイプ。データ ソース、フロー、ワークブック、ビューのいずれか。</td>
                        </tr>
                        <tr>
                            <td>Owner Email</td>
                            <td>文字列</td>
                            <td>アイテム所有者のメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Parent Project Name</td>
                            <td>文字列</td>
                            <td>このアイテムの親プロジェクトのアイテム名。</td>
                        </tr>
                        <tr>
                            <td>Parent Project Owner Email</td>
                            <td>文字列</td>
                            <td>アイテムが存在する親プロジェクト (存在する場合) の所有者のメール アドレス。</td>
                        </tr>
                        <tr>
                            <td rowspan="11">Job</td>
                            <td>Error Message</td>
                            <td>文字列</td>
                            <td>ID、ステータス、エラー メッセージなど、ジョブに関連付けられているランタイムの詳細</td>
                        </tr>
                        <tr>
                            <td>Final Job Result</td>
                            <td>文字列</td>
                            <td>バックグラウンド ジョブの最終的な結果 (成功または失敗)</td>
                        </tr>
                        <tr>
                            <td>Job ID</td>
                            <td>文字列</td>
                            <td>生成されたジョブの ID。ID はジョブ タイプおよびサイトごとに一意です。</td>
                        </tr>
                        <tr>
                            <td>Job LUID</td>
                            <td>文字列</td>
                            <td>ジョブの LUID 。LUID は各ジョブ タイプおよびサイトで一意です。主に REST API を介してコンテンツを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Job Result</td>
                            <td>文字列</td>
                            <td>バックグラウンド ジョブの結果 (成功または失敗)。</td>
                        </tr>
                        <tr>
                            <td>Job Type</td>
                            <td>文字列</td>
                            <td>ジョブのタイプ。抽出更新、増分更新、フロー実行、サブスクリプション、データ アラート、メトリクスのいずれか。</td>
                        </tr>
                        <tr>
                            <td>Subscriber Email</td>
                            <td>文字列</td>
                            <td>サブスクリプションを受信する個人のメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Subscriber ID</td>
                            <td>文字列</td>
                            <td>サブスクリプション作成者のユーザー ID</td>
                        </tr>
                        <tr>
                            <td>Subscription Subject</td>
                            <td>文字列</td>
                            <td>ユーザーがワークブックまたはビューをサブスクライブしたときに入力したメールの件名。</td>
                        </tr>
                        <tr>
                            <td>Was Manual Run</td>
                            <td>ブール値</td>
                            <td>サイトで [今すぐ実行] オプションをクリックすることにより、ジョブが手動で開始されたかどうか。</td>
                        </tr>
                        <tr>
                            <td>Was Overflow Queued</td>
                            <td>ブール値</td>
                            <td>ジョブが同時ジョブ容量にカウントされるかどうか。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/to_site_capacity.htm" class="xref">Tableau Cloud の容量</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Schedule</td>
                            <td>Schedule LUID</td>
                            <td>文字列</td>
                            <td>バックグラウンド タスクが関連付けられているスケジュールの LUID</td>
                        </tr>
                        <tr>
                            <td>Schedule Name</td>
                            <td>文字列</td>
                            <td>バックグラウンド タスクが関連付けられているスケジュールの名前</td>
                        </tr>
                        <tr>
                            <td rowspan="8">-</td>
                            <td>Admin Insights Published At</td>
                            <td>日付/時刻</td>
                            <td>管理者インサイトのデータ ソースが最後にパブリッシュされた日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Bridge Extract Upload Duration</td>
                            <td>数値</td>
                            <td>抽出のアップロードにかかった時間 (秒)</td>
                        </tr>
                        <tr>
                            <td>Bridge Refresh Duration</td>
                            <td>数値</td>
                            <td>更新が開始されてから経過した時間 (秒)</td>
                        </tr>
                        <tr>
                            <td>Job Duration</td>
                            <td>数値</td>
                            <td>ジョブの実行にかかった時間 (秒)。キュー内で待機していた時間を含みます。</td>
                        </tr>
                        <tr>
                            <td>Job Execution Duration</td>
                            <td>数値</td>
                            <td>ジョブ開始後の実行時間 (秒)。</td>
                        </tr>
                        <tr>
                            <td>Job Overflow Queued Duration</td>
                            <td>数値</td>
                            <td>オーバーフロー キュー内で待機していた時間 (秒)。これは、同時ジョブ容量にカウントされるジョブにのみ適用されます。他のジョブの場合は NULL です。</td>
                        </tr>
                        <tr>
                            <td>Job Queued Duration</td>
                            <td>数値</td>
                            <td>キュー内で待機していた時間 (秒)。これは、同時ジョブ容量にカウントされないジョブにのみ適用されます。他のジョブの場合は NULL です。</td>
                        </tr>
                        <tr>
                            <td>Timezone</td>
                            <td>数値</td>
                            <td>日付を表示するためのタイムゾーンを指定します。このフィールドは、UTC からのオフセット時間数を決定するために使用される整数値を表します。夏時間の調整は考慮されていません。</td>
                        </tr>
                    </tbody>
                </table>