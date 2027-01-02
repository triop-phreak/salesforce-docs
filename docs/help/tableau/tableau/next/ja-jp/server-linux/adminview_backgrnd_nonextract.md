---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a29409b4ff0bc4846c0065dcbc3b0e7c044c343a991965defcbc856328db4591
title: 抽出以外のバックグラウンド タスク
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5041a92baeef05077e7872eab93828fddbae12069ad767985879dc1b11614c3
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[メイン コンテンツに進む](#main-content)

# 抽出以外のバックグラウンド タスク

\[抽出以外のバックグラウンド タスク\] ビューには、サーバーで実行されていて、かつ、抽出更新に関係のないタスクが表示されます。たとえば、、編集済みの OAuth 接続、サブスクリプション通知などです。

![時系列のグラフには、過去 24 時間以内に完了したバックグラウンド タスクと中止されたバックグラウンド タスクの合計が表示され、包括的な表には各タスクとその実行頻度が項目別に示されます。](/tableau/next/ja-jp/server-linux/ja-jp/Img/adminview_nonextract.png)

テーブルに、指定された期間で実行されるタスクがリストされます。ステータスに基づいてテーブルをフィルターするには、\[成功\] または \[エラー\] をクリックします。選択したタスクの \[このサイトで実行されたバックグラウンド タスク\] グラフを更新するには、\[このサイトで成功または失敗したタスクの数\] で特定のタスクをクリックします。

タスクには、成功またはエラーのステータスがあります。タスクの詳細を確認するには、カーソルを成功アイコンまたはエラー アイコンに合わせます。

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
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/icon_adminview_error.png" alt="管理者ビューの失敗アイコン。">
                            </td>
                            <td><b>エラー</b> - サーバーでタスクを完了できませんでした。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/icon_adminview_success.png" alt="管理者ビューの成功アイコン。">
                            </td>
                            <td><b>成功</b> - サーバーでタスクが完了しました。</td>
                        </tr>
                    </tbody>
                </table>

タスクに関して表示可能な内容は、タスクの ID、ステータス、優先度、タスクの作成時期、開始時期、完了時期です。また、ジョブのランタイムも表示でき、バックグラウンド ジョブの合計ランタイム (ジョブのランタイムに加え、初期化やクリーンアップなどのバックグラウンド ジョブのオーバーヘッドを含む) も表示されます。さらに、どのバックグラウンダーでジョブを実行しているかを確認することもできます。

## このセクションの他の記事