---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a20a156d29ab70a4888a7c89bfed321d7ab94b2cc3f0c91968b3c95edf23809
title: 抽出でのバックグラウンド タスク
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8d3041f3cb332dccf923ee3fd56507de3fc433935665b6afba4a3c0a488b8c1
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[メイン コンテンツに進む](#main-content)

# 抽出でのバックグラウンド タスク

\[抽出でのバックグラウンド タスク\] ビューには、サーバー上で実行される抽出特有のタスクが表示されます。このビューには、過去 30 日間の Tableau Cloud アクティビティのスナップショットが表示されます。

![時系列グラフには、過去 7 日間にサーバー上で実行された抽出の数が表示され、棒グラフには、成功した抽出と失敗した抽出の毎日の数が表示されています。](/tableau/current/ja-jp/online/ja-jp/Img/adminview_extract.png)

## このビューを理解する

この組み込みの管理ビューについて理解を深めるため、以下の点に留意してください。

- \[このサーバーで実行した抽出\] テーブルに、\[タイムライン\] に指定された期間で実行される抽出がリストされます。
- ステータスに基づいてテーブルをフィルターするには、\[成功\] または \[エラー\] をクリックできます。
- また、特定のタスクをクリックして選択したタスクの \[抽出にかかった時間\] グラフを更新することもできます。
- \[成功または失敗した抽出の数\] テーブルは、タスクのステータス (成功または失敗) を更新しますが、成功または失敗した抽出のカウントは変更されません。

### ステータス

タスクには、成功またはエラーのステータスがあります。

<table class="table--plain">
                    <thead>
                        <tr class="Head-Header1">
                            <th>アイコン</th>
                            <th>説明</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/current/online/ja-jp/Img/icon_adminview_error.png" alt="管理者ビューの失敗アイコン。">
                            </td>
                            <td><b>エラー</b> - サーバーでタスクを完了できませんでした。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/current/online/ja-jp/Img/icon_adminview_success.png" alt="管理者ビューの成功アイコン。">
                            </td>
                            <td><b>成功</b> - サーバーでタスクが完了しました。</td>
                        </tr>
                    </tbody>
                </table>

### タスクの詳細を見る

タスクの詳細を確認するには、カーソルを成功アイコンまたはエラー アイコンに合わせます。

![データ抽出ステータスに関する情報。](/tableau/current/ja-jp/online/ja-jp/Img/adminview_extract_details.png)

#### タスクの詳細にあるエラー

更新タスクがタイムアウト制限に達した場合、タスクの詳細に以下のいずれかのエラーが表示される可能性があります。

- _The query time resource limit (7200 seconds) was exceeded. (クエリ時間リソース制限 (7200 秒) を超えました。)_
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled. (com.tableau.nativeapi.dll.TableauCancelException: 操作がキャンセルされました。)_
- _The query time resource limit (8100 seconds) was exceeded. (クエリ時間リソース制限 (8100 秒) を超えました。)_

更新タスクのタイムアウト制限に関する詳細とこれらのエラーを解決するための提案については、[更新の抽出の時間制限](https://help.tableau.com/current/online/ja-jp/schedule_add.htm#timeout)を参照してください。