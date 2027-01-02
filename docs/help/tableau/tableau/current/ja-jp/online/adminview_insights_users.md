---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 741cb3f50e40ffabffd190f994f43c4ca6f98103f03f06c2cfb70e2b02b33875
title: TS ユーザーのデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_users.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb25c047363a9600598f676bdababf56695f48f241226490b099793a5f57e7e4
description: Build custom views from the TS Users data source covering site roles, licenses, and product usage.
---
[メイン コンテンツに進む](#main-content)

# TS ユーザーのデータ ソース

TS Users には、残っているライセンス、サイト ロール、ユーザーが所有しているワークブックなど、ユーザーに関するデータが含まれます。2023 年 5 月以降、TS ユーザーには、Tableau Desktop、Tableau Prep、Web 作成、サイト ロール固有の機能に関する製品のアクティベーションと使用データが含まれます。

ユーザーのサイト ロールが \[ライセンスなし\] に変更されても、そのユーザーの情報は TS ユーザーのデータ ソースに残ります。ただし、ユーザーがサイトから削除されると、そのユーザーの情報も 36 時間以内に TS ユーザーから削除されます。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

### 例: 使用中のライセンス数は?

次のステップに従って、ライセンス ユーザー数を表示するビューを作成します。

1. TS ユーザーのデータ ソースに接続します。
2. \[データ\] ペインから \[メジャー ネーム\] を \[行\] シェルフに、\[メジャー バリュー\] を \[列\] シェルフにドラッグします。
3. \[行\] シェルフの \[メジャー名\] フィールドを右クリックして、\[フィルターの表示\] を選択します。
4. \[メジャー ネーム\] フィルターのドロップダウン メニューをクリックし、\[カスタマイズ\]、\[適用ボタンを表示\] の順に選択します。
5. フィルターで、\[許可されている合計ライセンス数\] および \[使用中の合計ライセンス数\] のチェック ボックスを選択し、\[適用\] をクリックします。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドで TS ユーザーを他の管理者インサイト データ ソースと結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「ユーザー LUID = ユーザー LUID」で TS ユーザーをグループに結合します
- 「ユーザー ID = アクター ユーザー ID」で TS ユーザーを TS イベントに結合します
- 「ユーザーのメール = 所有者のメール」または「ユーザーのメール = アイテムの親プロジェクトの所有者のメール」で TS ユーザーをサイト コンテンツに結合します

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表には、TS ユーザーのデータ ソースに含まれるフィールドがリストされています。データの各行は、Tableau Cloud サイトのユニーク ユーザーに対応します。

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
                            <td rowspan="9">License Utilization</td>
                            <td>Allowed Creators</td>
                            <td>数値</td>
                            <td>許可された Creator ライセンスの合計数</td>
                        </tr>
                        <tr>
                            <td>Allowed Explorers</td>
                            <td>数値</td>
                            <td>購入された Explorer ライセンスの合計数</td>
                        </tr>
                        <tr>
                            <td>Allowed Viewers</td>
                            <td>数値</td>
                            <td>購入された Viewer ライセンスの合計数</td>
                        </tr>
                        <tr>
                            <td>Occupied Creator Licenses</td>
                            <td>計算フィールド</td>
                            <td>使用中の Creator ライセンスの数</td>
                        </tr>
                        <tr>
                            <td>Occupied Explorer Licenses</td>
                            <td>計算フィールド</td>
                            <td>使用中の Explorer ライセンスの数</td>
                        </tr>
                        <tr>
                            <td>Occupied Viewer Licenses</td>
                            <td>計算フィールド</td>
                            <td>使用中の Viewer ライセンスの数</td>
                        </tr>
                        <tr>
                            <td>Total Allowed Licenses</td>
                            <td>数値</td>
                            <td>
                                <p>許可されたライセンスの合計数</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Total Occupied Licenses</td>
                            <td>計算フィールド</td>
                            <td>使用中のライセンスの合計数</td>
                        </tr>
                        <tr>
                            <td>Total Remaining Licenses</td>
                            <td>計算フィールド</td>
                            <td>残っているライセンスの合計数</td>
                        </tr>
                        <tr>
                            <td rowspan="3">Site</td>
                            <td>Site Luid</td>
                            <td>文字列</td>
                            <td>ユーザーに関連付けられているサイトの LUID。Tableau Server APIでサイトを参照する場合に主に役立ちます。</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>文字列</td>
                            <td>Tableau Cloud サイトの名前</td>
                        </tr>
                        <tr>
                            <td>Site Version</td>
                            <td>文字列</td>
                            <td>サイトをホストする Tableau Cloud ポッドで実行されている Tableau Server のバージョン</td>
                        </tr>
                        <tr>
                            <td rowspan="4">Traffic to Content - Historical</td>
                            <td>Total Traffic - Data Sources</td>
                            <td>数値</td>
                            <td>
                                <p>ユーザーのデータ ソースへのアクセスの合計回数</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Total Traffic - Views</td>
                            <td>数値</td>
                            <td>ユーザーのビューへのアクセスの合計回数</td>
                        </tr>
                        <tr>
                            <td>Unique Visitors - Data Sources</td>
                            <td>数値</td>
                            <td>
                                <p>ユーザーのデータ ソースにアクセスしたユニーク ユーザーの数</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Unique Visitors - Views</td>
                            <td>数値</td>
                            <td>ユーザーのビューにアクセスしたユニーク ユーザーの数</td>
                        </tr>
                        <tr>
                            <td rowspan="8">User</td>
                            <td>User Creation Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーのアカウントが作成された日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>User Email</td>
                            <td>文字列</td>
                            <td>ユーザーのアカウントに関連付けられているメール アドレス</td>
                        </tr>
                        <tr>
                            <td>User Friendly Name</td>
                            <td>文字列</td>
                            <td>ユーザーのアカウントに関連付けられているユーザー フレンドリーな名前</td>
                        </tr>
                        <tr>
                            <td>User ID</td>
                            <td>数値</td>
                            <td>ユーザーの内部 ID</td>
                        </tr>
                        <tr>
                            <td>User License Type</td>
                            <td>文字列</td>
                            <td>
                                <p>ユーザーに関連付けられているユーザーベースのライセンス (Viewer、Explorer、または Creator)。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>User LUID</td>
                            <td>文字列</td>
                            <td>ユーザーの LUID。Tableau Server APIでユーザーを参照する場合に主に役立ちます。</td>
                        </tr>
                        <tr>
                            <td>User Name</td>
                            <td>文字列</td>
                            <td>ユーザーのアカウントに関連付けられているユーザー名。</td>
                        </tr>
                        <tr>
                            <td>User Site Role</td>
                            <td>文字列</td>
                            <td>ユーザーのサイト ロール。ユーザーがサイト上で持つことができる最大アクセス レベルを決定します。</td>
                        </tr>
                        <tr>
                            <td rowspan="4">User Activity - Historical</td>
                            <td>Access Events - Data Sources</td>
                            <td>数値</td>
                            <td>ユーザーがパブリッシュされたデータ ソースにアクセスした回数。</td>
                        </tr>
                        <tr>
                            <td>Access Events - Views</td>
                            <td>数値</td>
                            <td>ユーザーがビューにアクセスした回数。</td>
                        </tr>
                        <tr>
                            <td>Publish Events - Data Sources</td>
                            <td>数値</td>
                            <td>ユーザーがデータ ソースをパブリッシュした回数。</td>
                        </tr>
                        <tr>
                            <td>Publish Events - Workbooks</td>
                            <td>数値</td>
                            <td>ユーザーがワークブックをパブリッシュした回数。</td>
                        </tr>
                        <tr>
                            <td rowspan="13">User Activity - Most Recent Event</td>
                            <td>Data Source - Last Access Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーがパブリッシュされたデータ ソースに最後にアクセスした日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Data Source - Last Publish Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーがパブリッシュされたデータ ソースを最後にパブリッシュした日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Last Login Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが最後にログインした日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> から Tableau Cloud に最後に接続した日時 (UTC)。ログインベースのライセンス管理 (LBLM) を使用して <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> を有効化する場合にのみ記録されます。</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date (Local)</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> から Tableau Cloud に最後に接続した日時。タイムゾーン パラメーターによって調整されます。ログインベースのライセンス管理 (LBLM) を使用して <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> を有効化する場合にのみ記録されます。</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - 最後の製品バージョン</td>
                            <td>文字列</td>
                            <td>Tableau Cloud への接続に最後に使用された <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> のバージョン。ログインベースのライセンス管理 (LBLM) を使用して <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> を有効化する場合にのみ記録されます。</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep - Last Access Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが Tableau Prep から Tableau Cloud に最後に接続した日時 (UTC)。ログインベースのライセンス管理 (LBLM) を使用して Tableau Prep を有効化した場合にのみ記録されます。</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep - Last Access Date (Local)</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが Tableau Prep から Tableau Cloud に最後に接続した日時。タイムゾーン パラメーターによって調整されます。ログインベースのライセンス管理 (LBLM) を使用して Tableau Prep を有効化した場合にのみ記録されます。</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep - Last Product Version</td>
                            <td>文字列</td>
                            <td>Tableau Cloud への接続に最後に使用された Tableau Prep のバージョン。ログインベースのライセンス管理 (LBLM) を使用して Tableau Prep を有効化した場合にのみ記録されます。</td>
                        </tr>
                        <tr>
                            <td>View - Last Access Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーがビューに最後にアクセスした日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Web Authoring - Last Access Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが Web 作成環境に最後にアクセスした日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>Web Authoring - Last Access Date (Local)</td>
                            <td>日付/時刻</td>
                            <td>ユーザーが Web 作成環境に最後にアクセスした日時。タイムゾーン パラメーターによって調整されます。</td>
                        </tr>
                        <tr>
                            <td>Web Authoring - Last Publish Date</td>
                            <td>日付/時刻</td>
                            <td>ユーザーがワークブックを最後にパブリッシュした日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td rowspan="7">User Content</td>
                            <td>Certified Data Sources</td>
                            <td>数値</td>
                            <td>ユーザーが所有する認証済みデータ ソースの数。</td>
                        </tr>
                        <tr>
                            <td>Data Sources</td>
                            <td>数値</td>
                            <td>ユーザーが所有するパブリッシュされたデータ ソースの数</td>
                        </tr>
                        <tr>
                            <td>Projects</td>
                            <td>数値</td>
                            <td>ユーザーが所有するプロジェクトの数。</td>
                        </tr>
                        <tr>
                            <td>Size of Data Sources (MB)</td>
                            <td>数値</td>
                            <td>ユーザーが所有するすべてのパブリッシュされたデータ ソースの合計サイズ (メガバイト)。</td>
                        </tr>
                        <tr>
                            <td>Size of Workbooks (MB)</td>
                            <td>数値</td>
                            <td>ユーザーが所有するすべてのワークブックの合計サイズ (メガバイト)。</td>
                        </tr>
                        <tr>
                            <td>Views</td>
                            <td>数値</td>
                            <td>ユーザーが所有するビューの数。</td>
                        </tr>
                        <tr>
                            <td>Workbooks</td>
                            <td>数値</td>
                            <td>ユーザーが所有するワークブックの数。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">User Metrics</td>
                            <td>Days Since Last Login</td>
                            <td>数値</td>
                            <td>ユーザーが最後にログインしてから経過した日数。</td>
                        </tr>
                        <tr>
                            <td>User Account Age</td>
                            <td>数値</td>
                            <td>ユーザーのアカウントが作成されてから経過した日数</td>
                        </tr>
                        <tr>
                            <td>-</td>
                            <td>Admin Insights Published At</td>
                            <td>日付/時刻</td>
                            <td>管理者インサイトのデータ ソースが最後にパブリッシュされた日時 (UTC)</td>
                        </tr>
                    </tbody>
                </table>