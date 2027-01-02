---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbdd5dfea27f0e07a6d0ca63de095c62200ba35b2a748618f0c5b4a0592d2aa3
title: Viz の読み込み時間のデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ed8cd418fbef6920e70484bb741055cdd9f333be09973791c005aaec5eb0b4f
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[メイン コンテンツに進む](#main-content)

# Viz の読み込み時間のデータ ソース

Viz の読み込み時間には、コンテンツ作成者がビューを読み込むときにユーザー エクスペリエンスをより深く理解できるように、サイトでのビューの読み込み時間に関する情報が含まれています。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

### 例: 読み込みに最も時間がかかるビューはどれですか?

次のステップに従って、読み込み時間を表示するビューを作成し、読み込みに最も時間がかかるビューを特定できるようにします。

1. Viz の読み込み時間のデータ ソースに接続します。
2. \[データ\] ペインから \[アイテム名\] を \[行\] シェルフに、\[所要時間\] を \[列\] シェルフにドラッグします。
3. \[データ\] ペインから \[ステータス コードのタイプ\] を \[フィルター\] シェルフにドラッグし、\[成功\] チェックボックスをオンにします。
4. \[列\] シェルフで \[ディメンション\] を右クリックし、\[メジャー (カウント)\]、\[中央値\] の順に選択します。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドで Viz の読み込み時間と他の管理者インサイト データ ソースを結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「アイテム リポジトリ URL = アイテム リポジトリ URL」で、TS イベントとサイト コンテンツに Viz の読み込み時間を結合する
- 「アイテム タイプ = アイテム タイプ」で、TS イベントとサイト コンテンツに Viz の読み込み時間を結合する

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表には、Viz の読み込み時間のデータ ソースに含まれるフィールドがリストされています。データの各行は、コンテンツ アイテムのリクエストと、秒単位で測定された読み込み時間に対応します。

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
                            <td rowspan="6">Item</td>
                            <td>Item Hyperlink</td>
                            <td>文字列</td>
                            <td>サイト上のアイテムの完全な URL</td>
                        </tr>
                        <tr>
                            <td>Item Luid</td>
                            <td>文字列</td>
                            <td>リクエストされたアイテム (データ ソースまたはビュー) の LUID。</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>文字列</td>
                            <td>アイテムの表示名</td>
                        </tr>
                        <tr>
                            <td>Item Owner Email</td>
                            <td>文字列</td>
                            <td>アイテム所有者のメール アドレス</td>
                        </tr>
                        <tr>
                            <td>Item Repository URL</td>
                            <td>文字列</td>
                            <td>リクエストに関連するアイテム (データ ソースまたはビュー) の一意の名前。名前に含まれる ASCII 文字から派生したもので、アイテムを参照するための URL で使用します。</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>文字列</td>
                            <td>アイテムのタイプ。データ ソースとビューのいずれか。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Project</td>
                            <td>Project Name</td>
                            <td>文字列</td>
                            <td>
                                <p>アイテムが含まれるプロジェクトの名前。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Project Owner User Name</td>
                            <td>文字列</td>
                            <td>プロジェクト所有者のメール アドレス</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Request</td>
                            <td>HTTP Request URI</td>
                            <td>文字列</td>
                            <td>リクエスト URI</td>
                        </tr>
                        <tr>
                            <td>HTTP User Agent</td>
                            <td>文字列</td>
                            <td>クライアントによって指定されるエージェント文字列</td>
                        </tr>
                        <tr>
                            <td>Request ID</td>
                            <td>文字列</td>
                            <td>リクエストのプライマリ キー</td>
                        </tr>
                        <tr>
                            <td>Request Time</td>
                            <td>日付/時刻</td>
                            <td>リクエストが開始された日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Request Time (local)</td>
                            <td>日付/時刻</td>
                            <td>リクエストが開始された日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Status Code</td>
                            <td>数値</td>
                            <td>クライアントに返されるステータス</td>
                        </tr>
                        <tr>
                            <td>Status Code Type</td>
                            <td>文字列</td>
                            <td>ステータス コードのタイプ。値 1 = 情報応答、2 = 成功、3 = リダイレクト、4 = クライアント エラー、5 = サーバー エラー。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Workbook</td>
                            <td>Workbook Name</td>
                            <td>文字列</td>
                            <td>ビューの場合、リクエストされたアイテムが含まれる親ワークブックの名前。</td>
                        </tr>
                        <tr>
                            <td>Workbook Owner User Name</td>
                            <td>文字列</td>
                            <td>ビューの場合、リクエストされたアイテムが含まれる親ワークブックの所有者のメール アドレス。</td>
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