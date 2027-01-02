---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b37c8a6a7560af57134372d17f394f6787c8290fbca4f5b2500df14cdd1f4f36
title: サブスクリプションのデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57d91477ae044a73ecc2290034a35daf641222c22e82cff8965ad8c602339360
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[メイン コンテンツに進む](#main-content)

# サブスクリプションのデータ ソース

サブスクリプションのデータ ソースは、作成者と受信者の名前、コンテンツ アイテム、ジョブ ステータス、スケジュールなど、サイト上のサブスクリプションに関する詳細を提供します。サイト管理者はこのデータを使用して、サブスクリプションを通じてコンテンツにアクセスするユーザーの閲覧エクスペリエンスを向上させることができます。

2024 年 2 月以降、サブスクリプションのデータ ソースにはサイトの Tableau Pulse 情報が含まれます。「サブスクライバー グループ名」と「サブスクライバー グループ LUID」フィールドがユーザー フォルダーに含まれるようになりました。ユーザーがグループのメンバーとしてあるメトリクスをフォローしている場合、これらのフィールドにグループ名と LUID が表示されます。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

### 例: ユーザーはどれくらいの頻度でサブスクリプションを受け取るか?

次のステップに従って、ユーザーがサブスクリプションを受信する頻度を表示するビューを作成します。

1. サブスクリプションと TS イベントのデータ ソースに接続します。
2. \[データ\]、\[ブレンド関係の編集\] の順に選択します。
3. \[ブレンド関係\] ダイアログで、プライマリ データ ソースを \[サブスクリプション\] に設定し、\[カスタム\] ラジオ ボタンを選択します。
4. \[追加\] をクリックします。
5. \[フィールド マッピングの追加または編集\] ダイアログで、\[サブスクライバーのメール\] を \[アクター ユーザー名\] にマッピングし、\[OK\] をクリックします。
6. \[OK\] をクリックして \[ブレンド関係\] ダイアログを終了します。
7. \[データ\] ペインから \[サブスクライバー メール\] を \[件名\] に、\[最終送信日 (ローカル)\] を \[行\] シェルフにドラッグします。
8. \[データ\] ペインから \[イベント数\] を \[列\] シェルフにドラッグします。
9. \[アイテム LUID\]、\[アイテム タイプ\]、\[アクター ユーザー名\] が \[データ\] ペインのリンク フィールドであることを確認します。壊れたリンクがある場合は、フィールド名の横にあるアイコンをクリックして、2 つのデータ ソースをリンクします。
10. \[データ\] ペインから \[サブスクリプション ステータス\] を \[マーク\] カードの \[色\] にドラッグします。

### 例: 最も人気のある Pulse メトリクスは何か?

次のステップに従って、最も人気のある Tableau Pulse メトリクスを表示するビューを作成します。

1. サブスクリプションのデータ ソースに接続します。
2. \[データ\] ペインから \[アイテム タイプ\] を \[フィルター\] シェルフにドラッグし、\[メトリクス\] チェックボックスをオンにします。
3. \[アイテム LUID\] と \[アイテム名\] を \[行\] シェルフにドラッグします。
4. \[CNT (サブスクライバー ユーザー LUID)\] を \[列\] シェルフにドラッグします。
5. ツールバーから \[降順に並べ替える\] ボタンを選択して、X 軸を並べ替えます。
    
    **注:** Viz にはサブスクライブしているユーザーが個別に表示されます。サブスクライブしているユーザーをグループ別に表示するには、「サブスクライバー グループ名」と「サブスクライバー グループ LUID」フィールドを使用します。
6. メニューから \[分析\]、\[計算フィールドの作成\] の順にクリックします。
    
    1. 名前:
        
        Is Group Follow
    2. 計算:
        
        NOT ISNULL(Subscriber Group LUID)
7. \[データ\] ペインで \[グループ フォロー\] を \[マーク\] カードの \[色\] にドラッグします。
8. \[サブスクライバー グループ名\] を \[マーク\] カードの \[詳細\] にドラッグします。
    
    > [!TIP]
    > 
    > **ヒント:** 他のユーザーが追加したメトリクスでなはく、自分で選択したメトリクスをフォローしているユーザーを把握すると、実際に人気を集めているメトリクスを特定することができます。
9. メニューから \[分析\]、\[計算フィールドの作成\] の順にクリックします。
    
    1. 名前:
        
        User Self-Followed
    2. 計算:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. \[データ\] ペインで \[ユーザーが自分でフォロー\] を \[マーク\] カードの \[色\] にドラッグします。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドでサブスクリプションを他の管理者インサイト データ ソースと結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「サブスクライバー メール = アクターのユーザー名」で、サブスクリプションと TS イベントを結合します。

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表には、サブスクリプションのデータ ソースに含まれるフィールドがリストされています。データの各行は、サブスクリプションと受信者の組み合わせに対応します。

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
                            <td rowspan="5">Content</td>
                            <td>Item LUID</td>
                            <td>文字列</td>
                            <td>サブスクリプションに含まれるアイテムの LUID。</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>文字列</td>
                            <td>サブスクリプションに含まれるアイテムのタイプ (ワークブックまたはビュー)。</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>文字列</td>
                            <td>サブスクリプションに含まれるアイテムの表示名</td>
                        </tr>
                        <tr>
                            <td>Item Owner Email</td>
                            <td>文字列</td>
                            <td>アイテム所有者のメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Item Hyperlink</td>
                            <td>文字列</td>
                            <td>サイト上のアイテムの完全な URL</td>
                        </tr>
                        <tr>
                            <td rowspan="14">Subscription</td>
                            <td>Data Conditions</td>
                            <td>文字列</td>
                            <td>サブスクリプションを送信するときの条件 (「常に」または「データが利用可能なとき」)</td>
                        </tr>
                        <tr>
                            <td>Has Image Attached</td>
                            <td>ブール値</td>
                            <td>サブスクリプション メールに画像が添付されているかどうかを示します</td>
                        </tr>
                        <tr>
                            <td>Has PDF Attached</td>
                            <td>ブール値</td>
                            <td>サブスクリプション メールに PDF が添付されているかどうかを示します</td>
                        </tr>
                        <tr>
                            <td>Is Extract Refresh Triggered</td>
                            <td>ブール値</td>
                            <td>サブスクリプションに関連付けられているデータ抽出が更新されたかどうかを示します</td>
                        </tr>
                        <tr>
                            <td>Schedule LUID</td>
                            <td>文字列</td>
                            <td>スケジュールの UUID</td>
                        </tr>
                        <tr>
                            <td>Schedule Name</td>
                            <td>文字列</td>
                            <td>スケジュールの名前</td>
                        </tr>
                        <tr>
                            <td>Subject</td>
                            <td>文字列</td>
                            <td>サブスクリプションの件名</td>
                        </tr>
                        <tr>
                            <td>Subscription LUID</td>
                            <td>文字列</td>
                            <td>サブスクリプションの LUID</td>
                        </tr>
                        <tr>
                            <td>Subscription Status</td>
                            <td>文字列</td>
                            <td>サブスクリプションのステータス (アクティブまたは一時停止)。</td>
                        </tr>
                        <tr>
                            <td>Subscription ID</td>
                            <td>数値</td>
                            <td>サブスクリプションの ID</td>
                        </tr>
                        <tr>
                            <td>Created At</td>
                            <td>日付/時刻</td>
                            <td>サブスクリプションが作成された日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Created At (Local)</td>
                            <td>日付/時刻</td>
                            <td>サブスクリプションが作成された日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Last Sent</td>
                            <td>日付/時刻</td>
                            <td>サブスクリプションが最後に送信された日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Last Sent (Local)</td>
                            <td>日付/時刻</td>
                            <td>サブスクリプションが最後に送信された日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td rowspan="6">User</td>
                            <td>Created By User Email</td>
                            <td>文字列</td>
                            <td>サブスクリプションを作成したユーザーのメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Created By User LUID</td>
                            <td>文字列</td>
                            <td>サブスクリプションを作成したユーザーの LUID</td>
                        </tr>
                        <tr>
                            <td>Subscriber Email</td>
                            <td>文字列</td>
                            <td>サブスクリプションを受信するユーザーのメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Subscriber User LUID</td>
                            <td>文字列</td>
                            <td>サブスクリプションを受信するユーザーの LUID</td>
                        </tr>
                        <tr>
                            <td>Subscriber Group Name</td>
                            <td>文字列</td>
                            <td>ユーザーがグループのメンバーとしてメトリクスをフォローしている場合は、そのグループの名前。</td>
                        </tr>
                        <tr>
                            <td>Subscriber Group LUID</td>
                            <td>文字列</td>
                            <td>ユーザーがグループのメンバーとしてメトリクスをフォローしている場合は、そのグループの LUID。</td>
                        </tr>
                        <tr>
                            <td rowspan="6">Schedule</td>
                            <td>Day of Month</td>
                            <td>文字列</td>
                            <td>このスケジュールが実行される月の日付</td>
                        </tr>
                        <tr>
                            <td>Day of Week</td>
                            <td>文字列</td>
                            <td>このスケジュールが実行される曜日</td>
                        </tr>
                        <tr>
                            <td>Schedule Type</td>
                            <td>文字列</td>
                            <td>スケジュールの実行頻度 (毎時、毎日、毎週、または毎月) を示します。</td>
                        </tr>
                        <tr>
                            <td>Minute Interval</td>
                            <td>文字列</td>
                            <td>スケジュールの実行頻度 (分)。</td>
                        </tr>
                        <tr>
                            <td>Start At Minute</td>
                            <td>文字列</td>
                            <td>スケジュールが開始する時刻</td>
                        </tr>
                        <tr>
                            <td>End At Minute</td>
                            <td>文字列</td>
                            <td>スケジュールが終了する時刻</td>
                        </tr>
                        <tr>
                            <td rowspan="6">Task</td>
                            <td>Task LUID</td>
                            <td>文字列</td>
                            <td>タスクの LUID</td>
                        </tr>
                        <tr>
                            <td>Task ID</td>
                            <td>数値</td>
                            <td>タスクの ID</td>
                        </tr>
                        <tr>
                            <td>Task Type</td>
                            <td>文字列</td>
                            <td>このタスクに関連付けられているバックグラウンド ジョブのタイプ (抽出、サブスクリプション、Bridge の更新など)。</td>
                        </tr>
                        <tr>
                            <td>Consecutive Failure Count</td>
                            <td>数値</td>
                            <td>タスクが失敗した回数</td>
                        </tr>
                        <tr>
                            <td>Historical Queue Time</td>
                            <td>数値</td>
                            <td>タスクがキューに入っていた時間 (秒単位)。</td>
                        </tr>
                        <tr>
                            <td>Historical Run Time</td>
                            <td>数値</td>
                            <td>タスクが完了するまでの時間 (秒単位)。キュー時間は含まれません。</td>
                        </tr>
                        <tr>
                            <td rowspan="4">-</td>
                            <td>Admin Insights Published At</td>
                            <td>日付/時刻</td>
                            <td>管理者インサイトのデータ ソースが最後にパブリッシュされた日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Number of Recipients</td>
                            <td>数値</td>
                            <td>受信者の個別のカウント</td>
                        </tr>
                        <tr>
                            <td>Number of Subscriptions</td>
                            <td>数値</td>
                            <td>サブスクリプションの個別のカウント</td>
                        </tr>
                        <tr>
                            <td>Timezone</td>
                            <td>文字列</td>
                            <td>日付を表示するためのタイムゾーンを指定します。このフィールドは、UTC からのオフセット時間数を決定するために使用される整数値を表します。夏時間の調整は考慮されていません。</td>
                        </tr>
                    </tbody>
                </table>