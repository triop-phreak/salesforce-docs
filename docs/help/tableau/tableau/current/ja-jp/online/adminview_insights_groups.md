---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0318032ea911ff3c7d631b896f9205c991067fa31cffba1f7fbc434fde2f2fc1
title: グループのデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06fe1aab71afb0eb9d703980adfb2471bd3d72507d91b9b853633d8a62e71ac7
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[メイン コンテンツに進む](#main-content)

# グループのデータ ソース

グループのデータ ソースにより、サイト上のユーザーのグループ メンバーシップが明らかになります。グループとユーザーのペアの一意の組み合わせごとに 1 行のデータがあります。メンバーがいないグループ、およびグループに属していないユーザーは、「NULL」として表される NULL 値のデータ行として含まれます。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

### 例: あるグループに所属するユーザーは誰か?

次のステップに従って、グループ内のユーザーを表示するビューを作成します。

1. グループのデータ ソースに接続します。
2. \[データ\] ペインから \[グループ名\] を \[行\] シェルフにドラッグします。
3. (オプション) ビューで、調べたいグループを選択し、\[保持のみ\] を選択します。
4. \[データ\] ペインから、\[ユーザー メール\] を \[行\] シェルフにドラッグして、\[グループ名\] フィールドの右側に配置します。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドでグループを他の管理者インサイト データ ソースと結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「ユーザー LUID = ユーザー LUID」でグループを TS ユーザーに結合します

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表には、グループのデータ ソースに含まれるフィールドがリストされています。データの各行は、グループとユーザーのペアの一意の組み合わせに対応します。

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
                            <td rowspan="4">Group</td>
                            <td>Group Is Licensed On Site</td>
                            <td>ブール値</td>
                            <td>[サインイン時にライセンスを付与する] が有効かどうか</td>
                        </tr>
                        <tr>
                            <td>Group LUID</td>
                            <td>文字列</td>
                            <td>ユーザーに関連付けられているグループの LUID。REST API でグループを参照する場合に主に役立ちます。</td>
                        </tr>
                        <tr>
                            <td>Group Minimum Site Role</td>
                            <td>文字列</td>
                            <td>グループに関連付けられている最小限のサイト ロール。[サインイン時にライセンスを付与する] が有効になっていない場合は NULL になります。</td>
                        </tr>
                        <tr>
                            <td>Group Name</td>
                            <td>文字列</td>
                            <td>グループの名前</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>文字列</td>
                            <td>ユーザーに関連付けられているサイトの LUID。REST API でサイトを参照する場合に主に役立ちます。</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>文字列</td>
                            <td>ユーザーに関連付けられているサイトの名前</td>
                        </tr>
                        <tr>
                            <td rowspan="2">User</td>
                            <td>User Email</td>
                            <td>文字列</td>
                            <td>
                                <p>ユーザーのアカウントに関連付けられているメール アドレス</p>
                            </td>
                        </tr>
                        <tr>
                            <td>User LUID</td>
                            <td>文字列</td>
                            <td>ユーザーの LUID。REST API でユーザーを参照する場合に主に役立ちます</td>
                        </tr>
                        <tr>
                            <td rowspan="3">-</td>
                            <td>Admin Insights Published At</td>
                            <td>日付/時刻</td>
                            <td>管理者インサイトのデータ ソースが最後にパブリッシュされた日時 (UTC)</td>
                        </tr>
                        <tr>
                            <td>Count of Distinct Groups</td>
                            <td>数値</td>
                            <td>サイト上のグループの個別のカウント</td>
                        </tr>
                        <tr>
                            <td>Count of Distinct Users</td>
                            <td>数値</td>
                            <td>サイト上のユーザーの個別のカウント</td>
                        </tr>
                    </tbody>
                </table>