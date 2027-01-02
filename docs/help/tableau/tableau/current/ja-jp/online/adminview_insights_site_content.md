---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 587ad0c944af8f49768871287b3f47ff8d041842371c3d9950997c180d7fc60c
title: サイト コンテンツのデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3eec0d91426acdcc9dde00abd0accabd12a3bc0bc32f2337ae57d771ad2102b4
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[メイン コンテンツに進む](#main-content)

# サイト コンテンツのデータ ソース

サイト コンテンツのデータ ソースは、サイト上のプロジェクト、データ ソース、フロー、ワークブック、ビューに関する必要不可欠なガバナンス情報を提供します。コンテンツ アイテムについて提供されるデータは、そのアイテム タイプに固有である場合があります。一意のフィールドを持つアイテム タイプは、そのアイテム タイプに対応するタイトルのフォルダーにあります。

2023 年 12 月以降、サイト コンテンツのデータ ソースにはサイトの Tableau Pulse 情報が含まれます。ビューの作成時、Tableau Pulse 専用のフィールドは \[メトリクス\] フォルダ―内にあります。

**注:** サイト コンテンツのデータ ソースに接続するユーザーには、各アイテムに設定されている権限に関係なく、サイト上のすべてのコンテンツ アイテムに関するデータが表示されます。管理者以外のユーザーに配布する場合は、このことに注意する必要があります。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、「[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)」を参照してください。

### 例: サイトにパブリッシュされている認定済みデータ ソースの割合はどれくらいですか?

次の手順に従って、サイトにパブリッシュされている認定済みデータ ソースの割合を表示するビューを作成します。

1. サイト コンテンツのデータ ソースに接続します。
2. \[データ\] ペインから \[移行済みデータ (カウント)\] を \[列\] シェルフにドラッグします。
3. \[データ\] ペインから \[データ ソースのコンテンツ タイプ\] を \[フィルター\] シェルフにドラッグし、\[すべて\] のチェックボックスを解除してから、\[パブリッシュ済み\] のチェックボックスを選択します。
4. \[データ\] ペインから \[認定済みデータ ソース\] を \[マーク\] カードの \[色\] にドラッグします。
5. \[列\] シェルフの \[CNT (移行済みデータ)\] フィールドを右クリックし、\[クイックテーブル計算\]、\[合計に対する割合\] の順に選択します。

### 例: タグ別にコンテンツを確認するにはどうすればよいですか?

次のステップに従って、サイトでタグ付けされているコンテンツが表示されるビューを作成します。

1. サイト コンテンツのデータ ソースに接続します。
2. 検索するタグ値を含むパラメーターを作成します。パラメーターは計算フィールドで使用されます。パラメーターの作成方法の詳細については、Tableau Desktop および Web 作成のヘルプの「[パラメーターの作成](https://help.tableau.com/current/pro/desktop/ja-jp/parameters_create.htm)」を参照してください。
3. ツールバーから \[分析\]、\[計算フィールドの作成\] の順にクリックします。
    
    1. この計算を使用して、パラメーター値がタグ全体と一致するコンテンツのみを返します。
        
        1. 名前:
            
            Tag Filter (Exact)
        2. 計算:
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **注:** すべてのタグが 1 つの文字列に結合され、二重パイプ (||) 文字で区切られます。
    2. この計算を使用して、\[Tags\] 文字列内の任意の場所にパラメーター値が表示されるコンテンツを返します。
        
        1. 名前:
            
            Tag Filter (Wildcard)
        2. 計算:
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. \[データ\] ペインから計算を \[フィルター\] シェルフにドラッグします。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドでサイト コンテンツを他の管理者インサイト データ ソースと結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「アイテム ID = アイテム ID」および「アイテム タイプ = アイテム タイプ」でサイト コンテンツを TS イベントに結合します
- 「所有者の電子メール = ユーザーの電子メール」または「所有者の電子メール = アイテムの親プロジェクトの所有者の電子メール」でサイト コンテンツを TS イベントに結合します

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表は、サイト コンテンツのデータ ソースに含まれるフィールドの一覧です。各データ行は一意のコンテンツ アイテムに対応しており、アイテム LUID は Tableau Cloud サイト内のコンテンツの一意の識別子です。

**注:** サイト コンテンツのデータ ソースには、仮想接続情報は含まれていません。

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
                            <td rowspan="3">Data Source</td>
                            <td>Data Source Content Type</td>
                            <td>文字列</td>
                            <td>データ ソースがパブリッシュされているか、または埋め込まれているかを示します。データ ソースではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>Data Source Database Type</td>
                            <td>文字列</td>
                            <td>データベース接続のタイプ (mysql、postgres、sqlproxy など)。データ ソースではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>Data Source Is Certified</td>
                            <td>ブール値</td>
                            <td>データ ソースが認定済みデータ ソースであるかどうかを示します。データ ソースではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td rowspan="14">Dates</td>
                            <td>Created At</td>
                            <td>日付/時刻</td>
                            <td>アイテムが作成された日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Created At (Local)</td>
                            <td>日付/時刻</td>
                            <td>アイテムが作成された日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Extracts Incremented At</td>
                            <td>日付/時刻</td>
                            <td>データ ソースが増分更新された日時 (UTC)。増分更新のみ。</td>
                        </tr>
                        <tr>
                            <td>Extracts Incremented At (Local)</td>
                            <td>日付/時刻</td>
                            <td>データ ソースが増分更新された日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Extracts Refreshed At</td>
                            <td>日付/時刻</td>
                            <td>データ ソースが最後に更新された日時 (UTC)。完全抽出更新のみ。</td>
                        </tr>
                        <tr>
                            <td>Extracts Refreshed At (Local)</td>
                            <td>日付/時刻</td>
                            <td>データ ソースが最後に更新された日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>First Published At</td>
                            <td>日付/時刻</td>
                            <td>アイテムが最初にパブリッシュされた日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>First Published At (Local)</td>
                            <td>日付/時刻</td>
                            <td>アイテムが最初にパブリッシュされた日時。設定したタイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Last Accessed At</td>
                            <td>日付/時刻</td>
                            <td>ビューへのアクセス、またはデータ ソースへの接続によって、アイテムが最後にアクセスされた日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Last Accessed At (Local)</td>
                            <td>日付/時刻</td>
                            <td>ビューへのアクセス、またはデータ ソースへの接続によって、アイテムが最後にアクセスされた日時。設定したタイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Last Published At</td>
                            <td>日付/時刻</td>
                            <td>アイテムが最後にパブリッシュされた日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Last Published At (Local)</td>
                            <td>日付/時刻</td>
                            <td>アイテムが最後にパブリッシュされた日時。設定したタイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Updated At</td>
                            <td>日付/時刻</td>
                            <td>アイテムが最後に更新された日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Updated At (Local)</td>
                            <td>日付/時刻</td>
                            <td>アイテムが最後に更新された日時。設定したタイムゾーン パラメータによって調整されます。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Hyperlinks</td>
                            <td>Item Hyperlink</td>
                            <td>文字列</td>
                            <td>サイト上のアイテムの完全な URL。(アイテムへのハイパーリンクを作成する場合に便利です)。</td>
                        </tr>
                        <tr>
                            <td>Site Hyperlink</td>
                            <td>文字列</td>
                            <td>Tableau Cloud サイトのルート URL</td>
                        </tr>
                        <tr>
                            <td rowspan="17">Item</td>
                            <td>Description</td>
                            <td>文字列</td>
                            <td>アイテムのテキスト説明。ビューのアイテムの場合は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>Has Incremental Extract</td>
                            <td>ブール値</td>
                            <td>このワークブックまたはデータ ソースに対して増分抽出を実行できるかどうかを示します。</td>
                        </tr>
                        <tr>
                            <td>Has Refresh Scheduled</td>
                            <td>ブール値</td>
                            <td>スケジュールに従って更新される抽出がワークブックまたはデータ ソースに含まれているかどうかを示します。</td>
                        </tr>
                        <tr>
                            <td>Has Refreshable Extract</td>
                            <td>ブール値</td>
                            <td>
                                <p>ワークブックまたはデータ ソースで更新可能な抽出があるかどうかを示します。</p>
                                <p>(例: REST API を介してパブリッシュされた .hyper ファイルは Tableau Cloud から更新できないため、それらの抽出には False というラベルが付けられます)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Is Data Extract</td>
                            <td>ブール値</td>
                            <td>ワークブックまたはデータ ソースに抽出が含まれているかどうかを示します。</td>
                        </tr>
                        <tr>
                            <td>Item ID</td>
                            <td>数値</td>
                            <td>アイテム ID。ID は各アイテム タイプおよびサイト内で一意です。</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>文字列</td>
                            <td>アイテムの LUID。LUID は各アイテム タイプおよびサイト内で一意です。主に REST API を介してコンテンツを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>文字列</td>
                            <td>アイテムの表示名</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project ID</td>
                            <td>数値</td>
                            <td>ワークブックやデータ ソースなどのアイテムを含む親プロジェクトのアイテム ID。このアイテムの親プロジェクトのアイテム ID。(例: ワークブックが存在するプロジェクトのアイテム ID)</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Level</td>
                            <td>文字列</td>
                            <td>このアイテムの親プロジェクトのプロジェクト レベル。(例: ワークブックが存在するプロジェクトのプロジェクト レベル)</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Name</td>
                            <td>文字列</td>
                            <td>アイテムの親プロジェクトの名前。例: ワークブックが存在するプロジェクトのアイテム名</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Owner Email</td>
                            <td>文字列</td>
                            <td>親プロジェクト所有者のメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Item Revision</td>
                            <td>数値</td>
                            <td>アイテムのリビジョン番号</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>文字列</td>
                            <td>このコンテンツのアイテムのタイプ。データ ソース、フロー、プロジェクト、ビュー、ワークブックのいずれか。</td>
                        </tr>
                        <tr>
                            <td>Owner Email</td>
                            <td>文字列</td>
                            <td>アイテム所有者のメール アドレス</td>
                        </tr>
                        <tr>
                            <td>タグ</td>
                            <td>文字列</td>
                            <td>アイテムに適用されているタグのリスト。すべてのタグが 1 つの文字列に結合され、二重パイプ (||) 文字で区切られます。</td>
                        </tr>
                        <tr>
                            <td>Top Parent Project Name</td>
                            <td>文字列</td>
                            <td>
                                <p>アイテムの最上位の親プロジェクト名。例: このアイテムのプロジェクト階層のプロジェクト レベル 0 にあるプロジェクトのアイテム名最上位プロジェクトの場合は NULL になります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td rowspan="4">-</td>
                            <td>Size (bytes)</td>
                            <td>数値</td>
                            <td>アイテムのサイズ (バイト単位) (GB の場合は÷1,000,000,000)</td>
                        </tr>
                        <tr>
                            <td>Size (MB)</td>
                            <td>数値</td>
                            <td>アイテムのサイズ (MB 単位) (GB の場合は÷1,000)</td>
                        </tr>
                        <tr>
                            <td>Total Size (bytes)</td>
                            <td>数値</td>
                            <td>アイテムの合計サイズ (バイト単位) (GB の場合は÷1,000,000,000)</td>
                        </tr>
                        <tr>
                            <td>Total Size (MB)</td>
                            <td>数値</td>
                            <td>アイテムの合計サイズ (MB 単位) (GB の場合は÷1,000)</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Metric</td>
                            <td>Adjustable Filter Options</td>
                            <td>文字列</td>
                            <td>調整可能なフィルター オプションとしてメトリクス定義に追加されたフィールド、またはメトリクスで選択されたフィルター オプション。</td>
                        </tr>
                        <tr>
                            <td>Has Definition Filters</td>
                            <td>文字列</td>
                            <td>定義フィルターが適用されているかどうかを示します。</td>
                        </tr>
                        <tr>
                            <td>Metric Definition Aggregation</td>
                            <td>文字列</td>
                            <td>追跡されているメジャーの集計。</td>
                        </tr>
                        <tr>
                            <td>Metric Definition Data Source ID</td>
                            <td>文字列</td>
                            <td>メトリクス定義が接続されているデータ ソース</td>
                        </tr>
                        <tr>
                            <td>Metric Definition ID for Related Metric</td>
                            <td>文字列</td>
                            <td>メトリクスが関連している定義</td>
                        </tr>
                        <tr>
                            <td>Metric Definition Number Format</td>
                            <td>文字列</td>
                            <td>メトリクス値の形式</td>
                        </tr>
                        <tr>
                            <td>Metric Time Granularity</td>
                            <td>文字列</td>
                            <td>データが集計される時間の詳細レベル</td>
                        </tr>
                        <tr>
                            <td rowspan="5">Project</td>
                            <td>Controlled Permissions Enabled</td>
                            <td>ブール値</td>
                            <td>プロジェクトのアセット権限の設定。true の場合、プロジェクト権限がロックされ、アセットがプロジェクト権限ルールを継承します。</td>
                        </tr>
                        <tr>
                            <td>Controlling Permissions Project LUID</td>
                            <td>文字列</td>
                            <td>ネストされたプロジェクトのパーミッションを制御するプロジェクトの LUID</td>
                        </tr>
                        <tr>
                            <td>Controlling Permissions Project Name</td>
                            <td>文字列</td>
                            <td>ネストされたプロジェクトの権限を制御するプロジェクトの名前</td>
                        </tr>
                        <tr>
                            <td>Nested Projects Permissions Enabled</td>
                            <td>ブール値</td>
                            <td>ネストされたプロジェクトのアセット権限の設定。true の場合、ネストされたプロジェクトの権限がロックされ、アセットが親プロジェクトから権限ルールを継承します。</td>
                        </tr>
                        <tr>
                            <td>Project Level</td>
                            <td>数値</td>
                            <td>階層内のプロジェクトのレベル。値はレベルごとに 1 ずつ増加します。0 = 最上位プロジェクト、1 = 親が最上位プロジェクトであるプロジェクト、2 = 親の親が最上位プロジェクトであるプロジェクトプロジェクトではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>文字列</td>
                            <td>ユーザーに関連付けられているサイトの LUID。主に REST API でサイトを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>文字列</td>
                            <td>Tableau Cloud サイトの名前</td>
                        </tr>
                        <tr>
                            <td>-</td>
                            <td>Storage Quota (bytes)</td>
                            <td>数値</td>
                            <td>Tableau Cloud サイトのストレージ容量 (バイト単位)。</td>
                        </tr>
                        <tr>
                            <td rowspan="4">View</td>
                            <td>View Title</td>
                            <td>文字列</td>
                            <td>ビューのタイトル。ビューではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>View Type</td>
                            <td>文字列</td>
                            <td>ビューの種類ストーリー、ダッシュボード、シートのいずれかです。ビューではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>View Workbook ID</td>
                            <td>数値</td>
                            <td>ビューの親ワークブックの ID。主にハイパーリンクと REST API に使用されます。ビューではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>View Workbook Name</td>
                            <td>文字列</td>
                            <td>ビューの親ワークブックの表示名。ビューではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>Workbook</td>
                            <td>Workbook Shows Sheets As Tabs</td>
                            <td>ブール値</td>
                            <td>ワークブックのシートをタブとして表示するかどうかを示します。ワークブックではないアイテムの場合、値は NULL になります。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">-</td>
                            <td>Admin Insights Published At</td>
                            <td>日付/時刻</td>
                            <td>管理者インサイトのデータ ソースが最後にパブリッシュされた日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Timezone</td>
                            <td>文字列</td>
                            <td>日付を表示するためのタイムゾーンを指定します。このフィールドは、UTC からのオフセット時間数を決定するために使用される整数値を表します。夏時間の調整は考慮されていません。</td>
                        </tr>
                    </tbody>
                </table>