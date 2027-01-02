---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78c1e8eb5104598474c1d035098f8e2c6c389f6fa2572e0514e2675d04433c68
title: 抽出でのバックグラウンド タスク
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b4655a32338dd24ec728fb42c862a47fdaae13250a05738d192794810f2f990
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[メイン コンテンツに進む](#main-content)

# 抽出でのバックグラウンド タスク

\[抽出でのバックグラウンド タスク\] ビューには、サーバー上で実行される抽出特有のタスクが表示されます。

![時系列グラフには、過去 7 日間にサーバー上で実行された抽出の数が表示され、棒グラフには、成功した抽出と失敗した抽出の毎日の数が表示されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_extract.png)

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
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/icon_adminview_error.png" alt="管理者ビューの失敗アイコン。">
                            </td>
                            <td><b>エラー</b> - サーバーでタスクを完了できませんでした。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/icon_adminview_success.png" alt="管理者ビューの成功アイコン。">
                            </td>
                            <td><b>成功</b> - サーバーでタスクが完了しました。</td>
                        </tr>
                    </tbody>
                </table>

### タスクの詳細を見る

タスクの詳細を確認するには、カーソルを成功アイコンまたはエラー アイコンに合わせます。

![データ抽出ステータスに関する情報。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_extract_details.png)