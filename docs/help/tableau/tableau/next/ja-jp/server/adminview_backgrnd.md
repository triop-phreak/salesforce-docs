---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35eb4291e9daf7a0c3e89dce0b7ea3250ad21b0acc9b908f251c4f39d22d0b76
title: 抽出でのバックグラウンド タスク
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6764741996a007868cae4a8a945b965b96f747040865ea8dbaf4261b8d4f62c
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[メイン コンテンツに進む](#main-content)

# 抽出でのバックグラウンド タスク

\[抽出でのバックグラウンド タスク\] ビューには、サーバー上で実行される抽出特有のタスクが表示されます。

![時系列グラフには、過去 7 日間にサーバー上で実行された抽出の数が表示され、棒グラフには、成功した抽出と失敗した抽出の毎日の数が表示されています。](/tableau/next/ja-jp/server/ja-jp/Img/adminview_extract.png)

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
                                <img src="https://help.tableau.com/v0.0/server/ja-jp/Img/icon_adminview_error.png" alt="管理者ビューの失敗アイコン。">
                            </td>
                            <td><b>エラー</b> - サーバーでタスクを完了できませんでした。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/v0.0/server/ja-jp/Img/icon_adminview_success.png" alt="管理者ビューの成功アイコン。">
                            </td>
                            <td><b>成功</b> - サーバーでタスクが完了しました。</td>
                        </tr>
                    </tbody>
                </table>

### タスクの詳細を見る

タスクの詳細を確認するには、カーソルを成功アイコンまたはエラー アイコンに合わせます。

![データ抽出ステータスに関する情報。](/tableau/next/ja-jp/server/ja-jp/Img/adminview_extract_details.png)