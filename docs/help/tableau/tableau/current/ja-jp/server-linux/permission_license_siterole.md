---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50114f8bccb98c7a65bd0d99f11da916667996db75098795d57a305ff82beb30
title: パーミッション、サイト ロール、ライセンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/permission_license_siterole.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/permission_license_siterole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b695f722132601cb01a33f0c57918541d5981a3a0137c6dad506b04808a4879
description: Understand how site roles, licenses, and permissions interact in Tableau.
---
[メイン コンテンツに進む](#main-content)

# パーミッション、サイト ロール、ライセンス

ユーザーを Tableau Cloud に追加するには、使用可能なライセンスが必要です。(ユーザーをライセンスなしで追加および構成して、最初にサインインしたときにのみライセンスを使用するようにすることもできます。詳細については、[サインイン時にライセンスを付与](https://help.tableau.com/current/server-linux/ja-jp/grant_role.htm)を参照してください)。ユーザーは、所属するサイトごとに 1 つのサイト ロールを持っており、そのライセンスによって制限が設けられています。ユーザーにはサイト上のコンテンツに対するパーミッションがあり、サイト ロールで許可される内容により制限されます。

ライセンスとサイト ロールはユーザーに適用されます。パーミッション機能はコンテンツに適用されます。

**ライセンス**は、Tableau Server または Tableau Cloud サイトで作成されるとき (または初めてサインインするとき) にユーザーに割り当てられます。ユーザーは **Creator**、**Explorer**、または **Viewer** としてライセンスが付与されます。

- ライセンス レベルは、ユーザーがそのサーバーに対して持つ最大の_サイト ロール_に基づいて消費されます。
    - サーバー管理者、サイト管理者 Creator、Creator のサイト ロールは、Creator ライセンスを使用します。
    - サイト管理者 Explorer、Explorer (パブリッシュ可能)、Explorer のサイト ロールには、少なくとも Explorer ライセンスを使用します。
    - Viewer サイト ロールは、少なくとも Viewer ライセンスを使用します。
    - ライセンスのないユーザーはサーバーに存在することはできますが、サインイン時にサイト ロールが付与されて追加されない限りログインすることはできません。
- Tableau Server では、ユーザーが複数のサイトに所属する場合でも、サーバーごとに 1 つのライセンスのみを使用します。ユーザーが複数のサイトに所属する場合、必要なライセンス レベルは最も高いサイト ロールによって決まります(たとえば、ユーザーが 1 つのサイトで Creator サイト ロールを持っており、他の 2 つのサイトで Viewer サイト ロールを持っている場合、Creator ライセンスが消費されます)。

**サイト ロール**は、ユーザーがメンバーとなっているサイトごとに割り当てられます。

- サイト ロールによって、ユーザーがそのサイトで持つ最大の機能が決まります(たとえば、Viewer のサイト ロールを持つユーザーは、特定のデータ ソースをダウンロードする機能が明示的に付与されている場合でも、データ ソースをダウンロードすることはできません)。
- サイト ロールは元々、そのロールに含まれている機能を付与するわけではありません。ただし、管理者サイト ロールは例外です。管理者は常に、そのライセンス レベルに適用されるすべての機能を持ちます。

**パーミッション**は、プロジェクトへの保存、ワークブックの Web 編集、データ ソースへの接続などの_機能_で構成され、特定のコンテンツ (プロジェクト、データ ソース、ワークブック、ビュー、またはフロー) のグループまたはユーザーに適用されます。詳細については、[パーミッションの機能とテンプレート](https://help.tableau.com/current/server-linux/ja-jp/permissions_capabilities.htm)を参照してください。

- パーミッションの機能は、他とは独立してグループまたはユーザーに付与されるのではなく、コンテンツに照らして付与されます。ユーザーは、異なるコンテンツ資産に対して異なる機能を持つことができます。
- パーミッションは、ユーザーのサイト ロールとそのユーザーまたは所属しているグループのパーミッション ルールの相互作用に基づいて評価されます。
- Web 作成などの一部のアクションでは、機能の組み合わせが必要になる場合があります。詳細については、[特定のシナリオでのパーミッション設定](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm#Permissi)を参照してください。

## サイト ロールで許可される最大の機能

これらのテーブルは、各サイト ロールで使用できる機能を示しています。サイト ロールを持つユーザーが他の方法で同様のアクションを実行できる場合もあります。たとえば、Viewer には \[カスタマイズの共有\] 機能が付与されていないため、ワークブック上の他のユーザーにカスタム ビューを表示させることはできませんが、ビューの URL をコピーしてカスタム ビューを共有することはできます。各サイト ロールで実行可能な内容の詳細については、「[各サイト ロールで許可されている一般的な機能](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm#site-role-capabilities-summary)」を参照してください。

各機能の詳細については、[パーミッションの機能とテンプレート](https://help.tableau.com/current/server-linux/ja-jp/permissions_capabilities.htm)を参照してください。

### プロジェクト

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> パブリッシュ</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### ワークブック

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_filter_icon.png" alt="フィルター アイコン。"> フィルター</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_viewcomments_icon.png" alt="コメント表示アイコン。"> コメントの表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_addcomments_icon.png" alt="コメント追加アイコン。"> コメントの追加</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloadimage_icon.png" alt="すべてのデータのダウンロード アイコン。"> 画像/PDF のダウンロード</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloadsumdata_icon.png" alt="合計データのダウンロード アイコン。"> サマリー データのダウンロード</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_explain_data_icon.png" alt="「データの説明を見る」アイコン。"> 「データの説明を見る」の実行 <a href="#dagger">†</a></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_sharecustomized_icon.png" alt="カスタマイズの共有アイコン。"> カスタマイズの共有</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloadfulldata_icon.png" alt="すべてのデータのダウンロード アイコン。"> すべてのデータのダウンロード</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_webedit_icon.png" alt="Web 編集アイコン。"> Web 編集</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_full_data_query.png" alt="完全データ クエリ アイコン。"> 完全データ クエリ <a href="#ddagger">‡</a></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloadwkbksaveas_icon.png" alt="ワークブックをダウンロードし、コピーを保存するアイコン。"> ワークブックのダウンロード/コピーを保存</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_ai_access.png" alt=""> AI へのアクセス</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_api_access_icon.png" alt="移動アイコン。"> API へのアクセス</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_metrics_icon.png" alt=""> メトリクスの作成/更新 <a href="#section">§</a></td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"> 移動</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_extract_refresh.jpg" alt="抽出更新パーミッション機能のアイコン"> 抽出の更新</p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

† Tableau 2021.3 より前は、「データの説明を見る」の可用性は、tsm configuration set オプションの ExplainDataEnabled を使用してサーバー レベルでのみ制御されていました。2021.3 以降では、「データの説明を見る」の可用性は、「データの説明を見る」の実行機能を使用してサイト設定およびワークブックで制御できます。表示モードでの「データの説明を見る」の可用性は、\[「データの説明を見る」の設定\] ダイアログ ボックスのワークブックで制御されます。

‡ 完全データ クエリ (FDQ) はすべてのサイト ロールに付与できます。API または人工知能 Access と連携して、ツールに完全データをクエリする機能を付与します。FDQ は、フル データのダウンロードと同じではありません。

§ Tableau 2021.3 より前は、\[メトリクスの作成/更新\] 機能は、\[フル データのダウンロード\] 機能によって制御されていました。

### データ ソース

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_connect_icon.png" alt="接続アイコン。"> 接続</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloaddatasource_icon.png" alt="データ ソースのダウンロード アイコン。"> データ ソースのダウンロード</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_pulse_metric_icon.png" alt="メトリクス定義の作成アイコン"> メトリクス定義の作成</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_extract_refresh.jpg" alt="抽出更新パーミッション機能のアイコン"> 抽出の更新</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### データの役割

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"> 移動</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### フロー

スケジュールに従ってフローを実行するには、データ管理 ライセンスが必要です。フロー設定の詳細については、[「Web 上でのフローの作成と操作」](https://help.tableau.com/current/server/ja-jp/web_author_flows.htm)を参照してください。Explorer (パブリッシュ可能) ライセンスのユーザーは、Tableau Server および Tableau Cloud でフローを実行できます。バージョン 2020.4 以降、Explorer ライセンス ユーザーは、管理者によって \[フロー実行\] のパーミッションが付与されていても、フローを実行することはできません。

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloaddatasource_icon.png" alt="データ ソースのダウンロード アイコン。"> フローのダウンロード</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_webedit_icon.png" alt="Web 編集アイコン。"> Web 編集</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_connect_icon.png" alt="接続アイコン。"> フローの実行</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"> 移動</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### 「データに聞く」レンズ

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"> 移動</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### メトリクス (2024.2 で廃止)

> [!TIP]
> 
> **ヒント:** このセクションでは、従来のメトリクス機能について説明しています。この機能は、Tableau Cloud では 2024 年 2 月に廃止され、Tableau Server ではバージョン 2024.2 で廃止されました。Tableau Pulse のメトリクスに対するパーミッションの詳細については、[「Tableau Pulse 用にサイトをセットアップする」](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#permissions)を参照してください。

**従来のメトリクス機能の廃止**

Tableau の従来のメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。2023 年 10 月に、Tableau は Tableau Cloud および Tableau Server バージョン 2023.3 に従来のメトリクスを埋め込む機能を廃止しました。Tableau Pulse では、メトリクスを追跡し、データについて質問するためのエクスペリエンスが向上しました。新しいエクスペリエンスの詳細については、[「Tableau Pulse を使用したメトリクスの作成」](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照し、廃止される機能のについては、[「メトリクスの作成とトラブルシューティング (廃止)」](https://help.tableau.com/current/online/ja-jp/metrics_create.htm)を参照してください。

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"> 移動</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### コレクション

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### 仮想接続

仮想接続には、データ管理 ライセンスが必要です。詳細については、「[データ管理 について](https://help.tableau.com/current/server-linux/ja-jp/dm_overview.htm) について」を参照してください。

<table class="table--plain">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <td>機能</td>
                            <td>Creator</td>
                            <td>Explorer (パブリッシュ可能)</td>
                            <td>Explorer</td>
                            <td>Viewer</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"> 表示</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_connect_icon.png" alt="接続アイコン。"> 接続</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#dasterisk">**</a>
                            </td>
                            <td><a href="#dasterisk">**</a>
                            </td>
                            <td><a href="#dasterisk">**</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"> 上書き</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"> 移動</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td><a href="#asterisk">*</a>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"> 削除</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"> パーミッションの設定</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_allow_icon.png" alt="パーミッション許可アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/permissions_deny_icon.png" alt="パーミッション拒否アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

\* Explorer ロールに \[移動\] 機能を付与することはできますが、プロジェクトの \[パブリッシュ\] 機能を付与することはできないため、コンテンツはどこにも移動できません。そのため、Explorer サイト ロールでは、\[移動\] 機能は使用できないものと認識する必要があります。

\*\* Explorer (パブリッシュ可能) ロールは仮想接続の**接続する**機能を利用できますが、仮想接続を含むあらゆる種類の新しいデータ ソースを作成できるのは、Creator サイト ロールを持つユーザーのみです。同様に、Explorer ロールおよび Viewer ロールのユーザーは、新しいデータ ソースまたは既存のデータ ソースに接続するための UI にアクセスできません。**接続する**機能は、Creator 以外のロールでは使用できないと考える必要があります。