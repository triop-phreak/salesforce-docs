---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e80e807dd3aba478d73a8076b30ac89a319e529ce1b6f655a96de4bd0c9c978
title: ユーザーの表示状態の管理
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f0c92b1aa767f61ac220764251b8ac05289e8c233f875a75c0635cd11e72e32
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サイト ユーザーの表示状態の管理

既定では、パーミッションにより許可されている場合にはすべてのサイト ユーザーが別名、プロジェクトの所有権、他のユーザーによるコメントを表示することができます。\[ユーザーの表示状態\] 設定を使用すると、管理者は、Viewer (ビューアー) や Explorer のサイト ロールを持つユーザーにサイト上の他のユーザーやグループが表示されるかを管理することができます。これは複数のクライアントにより使用されているサイトで重要な場合があります。サイト ロールの詳細については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm)を参照してください。

## ユーザーの表示状態の制限

\[ユーザーの表示状態\] を **\[Limited (制限)\]** に設定すると、特定のコラボレーション ツールに影響が及び、Tableau Cloud および Tableau Server のユーザー情報が非表示になります。ユーザーの表示状態を制限すると、Viewer (ビューアー) および Explorer (サイト管理者 Explorer を除く) の機能が無効になるか、他の領域からユーザー情報が削除されます。\[ユーザーの表示状態\] が \[Limited (制限)\] に設定されている場合でも、Creator と管理者にはユーザー情報が表示されます。

Explorers と Viewer (ビューアー) (サイト管理者 Explorer を除く) でのユーザーの表示状態を制限するには、以下の操作を行います。

- サイトの \[設定\] ページに移動します
- \[ユーザーの表示状態\] 設定で \[Limited (制限)\] を選択します

\[ユーザーの表示状態\] を \[Limited (制限)\] に設定する場合に影響があるサイト領域のリストを次に示します。この機能がすべてのユーザーで無効になるという記載がなければ、管理者以外の Explorer または Viewer (ビューアー) のみが影響を受けます。

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td style="font-weight: bold;">領域</td>
                            <td style="font-weight: bold;">影響</td>
                        </tr>
                        <tr>
                            <td>検索</td>
                            <td>ユーザー情報が表示されない</td>
                        </tr>
                        <tr>
                            <td>コンテンツ所有者</td>
                            <td>ユーザー情報が表示されない (Explorer と Viewer (ビューアー) は自分を表示できないが、[マイ コンテンツ] でコンテンツを確認できる)</td>
                        </tr>
                        <tr>
                            <td>プロフィール写真</td>
                            <td>ユーザー情報が表示されない</td>
                        </tr>
                        <tr>
                            <td>サブスクリプション</td>
                            <td>
                                <p>ユーザー情報が表示されない</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>推奨事項</td>
                            <td>類似ユーザーが表示されない (すべてのユーザー)</td>
                        </tr>
                        <tr>
                            <td>タグの追加/編集</td>
                            <td>Explorer と Viewer (ビューアー) はタグを表示できるが、削除や変更ができない</td>
                        </tr>
                        <tr>
                            <td>"このビューを表示したユーザー"</td>
                            <td>無効</td>
                        </tr>
                        <tr>
                            <td>「データに聞く」(Ask Data) の使用状況分析</td>
                            <td>無効</td>
                        </tr>
                        <tr>
                            <td>パーミッション ダイアログ</td>
                            <td>無効</td>
                        </tr>
                        <tr>
                            <td>名前付き共有</td>
                            <td>無効 (すべてのユーザー)</td>
                        </tr>
                        <tr>
                            <td>アラート</td>
                            <td>
                                <p>無効 (すべてのユーザー)</p>
                                <p>既存のアラートが一時停止する</p>
                            </td>
                        </tr>
                        <tr>
                            <td>コメント</td>
                            <td>無効 (すべてのユーザー)</td>
                        </tr>
                        <tr>
                            <td>パブリック カスタム ビュー</td>
                            <td>
                                <p>無効 (すべてのユーザー)</p>
                                <p>既存のパブリック カスタム ビューがプライベートとして表示される</p>
                            </td>
                        </tr>
                        <tr>
                            <td>アクセス権の要求</td>
                            <td>無効 (すべてのユーザー)</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>
                            </td>
                            <td>
                                <p>Desktop でのワークブックのパブリッシュが無効になっている</p>
                                <p>ユーザー フィルターにユーザー情報が表示されない</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse</td>
                            <td>フォロワーを表示および管理するためのボタンがメトリクスに表示されない</td>
                        </tr>
                        <tr>
                            <td>Tableau Catalog (<span class="mc-variable Variables.DM_sku variable">データ管理</span> に付属)</td>
                            <td>
                                <p>ユーザー情報が表示されない</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

\[ユーザーの表示状態\] を \[制限つき\] に設定すると、Tableau Server の REST API およびメタデータ API の呼び出しは上記の表の説明に従って動作します。既知のユーザー ID を参照する API 呼び出しを行うことは引き続き可能です。

サイトのユーザーは、ビューを操作して、フィルターの適用などのビューを変更できます。そのユーザーが変更したビューを他のユーザーと共有する場合、またはユーザーがその変更されたビュー (指標またはプライベートカスタムビューなど) から何かを作成した場合、そのユーザーの名前が URL に表示されます。この変更されたビューの URL は、そのユーザーの名前を表示できるユーザーにのみ配布されるようにしてください。

**注:** ユーザーが複数のサイトのメンバーである場合、Tableau Cloud のサインイン ページにメールを入力すると、ユーザーがメンバーになっているすべてのサイトの名前が返されます。

### ユーザーの表示状態の制限に関するベスト プラクティス

管理者は、次の方法でユーザーとグループの情報が表示されないことも確認できます。

- 適切な関係者にコンテンツの提供のみを行うパーミッションを構成する。詳細については、[パーミッション](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm)を参照してください。
    - ユーザーの表示状態が制限されていると、ユーザー ID 情報は検索しても表示されませんが、検索しているユーザーにコンテンツに対する表示パーミッションがある場合には、所有者の名前で検索を行うとユーザーがパブリッシュしたコンテンツが返される場合があります。
    - 同じプロジェクト内でタイトルが重複したワークブックをパブリッシュするユーザーには、そのタイトルのワークブックが既に存在するという警告が表示されることがあります。
- 必要に応じて行レベルのセキュリティを適用します。
- ダッシュボード内のメタデータにユーザー情報が含まれていないことを確認します。
- ユーザーがアクセスできる計算にユーザー メタデータが含まれていないことを確認します (ユーザー フィルターなど)。

## ユーザーの表示状態を \[完全\] に戻す

管理者が \[ユーザーの表示状態\] を \[完全\] に戻したとき、\[ユーザーの表示状態\] を \[Limited (制限)\] に設定してすべてのユーザーに対して無効にした機能 (コメントやアラートなど) はオフのままです。管理者は、サイトの \[設定\] ページでこれらの機能をもう一度有効にすることができます。

\[ユーザーの表示状態\] を \[完全\] に設定したとき、以前の機能設定は保持されず、影響を受ける機能は自動的にオンになりません。