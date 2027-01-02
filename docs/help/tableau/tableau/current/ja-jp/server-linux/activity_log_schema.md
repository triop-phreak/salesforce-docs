---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe16ac0c46abedb975f670525723e6bf51261f334383b1f53ecc244206625569
title: アクティビティ ログのサイト イベント タイプのリファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ceed11d320ade1983bf4310373b40cf757aad8bc4b7ee98279235116c04296b1
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# アクティビティ ログのサイト イベント タイプのリファレンス

このトピックでは、アクティビティ ログのサイト イベント タイプと属性について説明します。

## イベント タイプの詳細

次のコンテンツでは、アクティビティ ログのサイト イベント タイプについて説明します。右側にあるアルファベット順に並べられたイベント タイプのリストを使用するか、**Ctrl/cmd-F** を使用して、目的のキーワードに直接移動します。

**注:** イベントのタイムスタンプは ISO 8601 UTC 形式で記録されます。

## 共通の属性

次の表には、アクティビティ ログのすべてのサイト イベントに共通の属性が含まれています。イベント固有の属性については、このトピックの個々のイベント表を確認してください。

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col style="width: 10%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>属性名</th>
                            <th>タイプ</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td>actorUserId</td>
                            <td>整数</td>
                            <td>イベントを開始するアクションを実行したユーザーの ID</td>
                        </tr>
                        <tr>
                            <td>actorUserLuid</td>
                            <td>文字列</td>
                            <td>イベントを開始するアクションを実行したユーザーの LUID</td>
                        </tr>
                        <tr>
                            <td>eventOutcome</td>
                            <td>文字列</td>
                            <td>操作の最終結果を表します。表示される値は次のとおりです。<ul><li><b>success:</b> 試行された操作が正常に完了しました。</li><li><b>unauthorized:</b> 操作を開始するユーザーに、実行権限が付与されていません。</li><li><b>client_error:</b> クライアント/呼び出し元に起因する理由によって、操作が失敗しました。例: 無効な API リクエスト パラメーター、クライアント接続のタイムアウト、スロットリング</li><li><b>internal_error:</b> 予期しない内部エラーによって、操作が失敗しました。</li></ul></td>
                        </tr>
                        <tr>
                            <td>eventOutcomeReason</td>
                            <td>文字列</td>
                            <td>イベントの結果に関する追加の詳細を提供します</td>
                        </tr>
                        <tr>
                            <td>eventProcessedTime</td>
                            <td>文字列</td>
                            <td>イベントがアクティビティ ログで参照できるようになったときのタイムスタンプ。この属性は、2026 年 3 月の Hyperforce への移行後に書き込まれたイベントに適用されます。イベントが発生したときのタイムスタンプを確認するには、<code>eventTime</code> 属性を使用してください。</td>
                        </tr>
                        <tr>
                            <td>eventTime</td>
                            <td>文字列</td>
                            <td>イベントが発生したときのタイムスタンプ</td>
                        </tr>
                        <tr>
                            <td>initiatingUserId</td>
                            <td>整数</td>
                            <td>開始ユーザーの ID。通常、この値は <code>actorUserId</code> と同じですが、信頼できるチケットや擬装などの委任認証の場合にのみ異なります。擬装中は、この値はセッションを開始した管理ユーザーの ID です。セッションに開始ユーザーがいない場合、またはセッションが存在しない場合、<code>initiatingUserId</code> には <code>actorUserId</code> の値が使用されます。</td>
                        </tr>
                        <tr>
                            <td>initiatingUserLuid</td>
                            <td>文字列</td>
                            <td>開始ユーザーの LUID。擬装の場合、これは擬装を開始した管理ユーザーの LUID です。標準ログインの場合、この値は <code>actorUserLuid</code> と同じです。</td>
                        </tr>
                        <tr>
                            <td>licensingRoleName</td>
                            <td>文字列</td>
                            <td>イベント発生時のユーザーのライセンス発行ロールの名前</td>
                        </tr>
                        <tr>
                            <td>serviceName</td>
                            <td>文字列</td>
                            <td>イベントを開始したサービスの名前 (vizportal、vizqlserver、sitesaml など)。</td>
                        </tr>
                        <tr>
                            <td>siteLuid</td>
                            <td>文字列</td>
                            <td>イベントが発生した Tableau サイトの LUID</td>
                        </tr>
                        <tr>
                            <td>siteRoleId</td>
                            <td>整数</td>
                            <td>ユーザーのサイト ロールID。値 0 = SiteAdministratorExplorer、1 = SupportUser、2 = ExplorerCanPublish、3 = Explorer、7 = Guest、8 = Unlicensed、9 = Viewer、10 = Creator、11 = SiteAdministratorCreator。</td>
                        </tr>
                        <tr>
                            <td>systemAdminLevel</td>
                            <td>整数</td>
                            <td>ユーザーがシステム管理者であるかどうかを示します。値が 10 = サイト管理者、0 = サイト管理者でない</td>
                        </tr>
                    </tbody>
                </table>

## add\_delete\_user\_to\_group

`add_delete_user_to_group` イベントは、ユーザーがグループに追加、またはグループから削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupId</td><td>整数</td><td>グループの ID</td></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの LUID</td></tr><tr><td>groupOperation</td><td>文字列</td><td>グループ操作: ユーザーをグループに追加またはグループから削除する</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>userId</td><td>整数</td><td>ユーザーの ID</td></tr><tr><td>userLuid</td><td>文字列</td><td>ユーザーの LUID</td></tr></tbody></table>

## content\_owner\_change

`content_owner_change` イベントは、コンテンツの所有者が変更されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentId</td><td>整数</td><td>所有者が変更されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>所有者が変更されたコンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>所有者が変更されたコンテンツの名前</td></tr><tr><td>contentType</td><td>文字列</td><td>データ ソース、ワークブック、ビューなどのコンテンツ タイプ</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>newOwnerId</td><td>整数</td><td>新しいコンテンツ所有者の ID</td></tr><tr><td>newOwnerLuid</td><td>文字列</td><td>新しいコンテンツ所有者の LUID</td></tr><tr><td>oldOwnerId</td><td>整数</td><td>古いコンテンツ所有者の ID</td></tr><tr><td>oldOwnerLuid</td><td>文字列</td><td>古いコンテンツ所有者の LUID</td></tr></tbody></table>

## create\_delete\_group

`create_delete_group` イベントは、グループが作成または削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>groupDomain</td><td>文字列</td><td>ローカルなどのグループのドメイン</td></tr><tr><td>groupId</td><td>整数</td><td>グループの ID</td></tr><tr><td>groupLuid</td><td>文字列</td><td>グループの LUID</td></tr><tr><td>groupName</td><td>文字列</td><td>パーミッションが変更されたグループの名前</td></tr><tr><td>groupOperation</td><td>文字列</td><td>グループ操作: 作成または削除</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## create\_permissions

`create_permissions` イベントは、新しい明示的なパーミッション ルールが作成されたときにログに記録されます

**注記:** 2024 年 10 月に非推奨になりました。代わりに [set\_permissions](#set-permissions) を使用してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツ アイテムの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## delete\_all\_permissions

`delete_all_permissions` イベントは、コンテンツに対する明示的なパーミッション ルールがすべて削除されたときにログに記録されます (通常はコンテンツが削除されたときに記録されます)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## delete\_permissions

`delete_permissions` イベントは、REST API を介してコンテンツ アイテムから明示的なパーミッション ルールが削除されたときにログに記録されます。詳細については、Tableau REST API ヘルプの「[パーミッション メソッド](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_permissions.htm)」を参照してください。

パーミッションを削除するその他の方法は、異なるイベントとしてログに記録されます。

- \[パーミッション\] ダイアログで機能を削除すると、被付与者のパーミッション セット全体が置き換えられるため、`permissionType` が `unspecified` の `set_permissions` イベントとしてログに記録されます。
- コンテンツの削除は `delete_all_permissions` としてログに記録されます。
- ユーザーまたはグループの削除は `delete_permissions_grantee` としてログに記録されます。

すべてのパーミッションの削除をキャプチャするには、`set_permissions`、`delete_all_permissions`、および `delete_permissions_grantee` を監視します。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## delete\_permissions\_grantee

`delete_permissions_grantee` イベントは、ユーザーまたはグループに対する明示的なパーミッション ルールがすべて削除されたときにログに記録されます (通常はユーザーまたはグループが削除されたときに記録されます)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr></tbody></table>

## display\_sheet\_tabs

`display_sheet_tabs` イベントは、ワークブックの "タブ付きビュー"の値が更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>displayTabs</td><td>ブール値</td><td>ワークブックのシートがタブとして表示されるかどうかを示します</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>workbookId</td><td>整数</td><td>ワークブックの ID</td></tr></tbody></table>

## move\_content

`move_content` イベントは、プロジェクト間でワークブックを移動させるなど、コンテンツを移動したときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>contentId</td><td>整数</td><td>所有者が変更されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>所有者が変更されたコンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>所有者が変更されたコンテンツの名前</td></tr><tr><td>contentType</td><td>文字列</td><td>データ ソース、ワークブック、ビューなどのコンテンツ タイプ</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>newContainerLuid</td><td>文字列</td><td>新しいコンテナーの LUID</td></tr><tr><td>newContainerType</td><td>文字列</td><td>新しいコンテナー タイプ (プロジェクトなど)</td></tr><tr><td>oldContainerLuid</td><td>文字列</td><td>以前のコンテナーの LUID</td></tr><tr><td>oldContainerType</td><td>文字列</td><td>プロジェクトなどの以前のコンテナー タイプ</td></tr></tbody></table>

## project\_lock\_unlock

`project_lock_unlock` イベントは、プロジェクトのパーミッションがロックされたとき、またはロックが解除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>controllingProjectLuid</td><td>文字列</td><td>ネストされたプロジェクトのパーミッションを制御するプロジェクトの LUID</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>projectLuid</td><td>文字列</td><td>プロジェクトの LUID</td></tr><tr><td>projectOperation</td><td>文字列</td><td>プロジェクト操作: ロックまたはロック解除</td></tr></tbody></table>

## set\_permissions

`set_permissions` イベントは、コンテンツ アイテムのパーミッション ルールが作成または更新されたとき (通常は \[パーミッション\] ダイアログで変更を保存したとき) にログに記録されます。パーミッション ルールを削除した場合もこのイベントとしてログに記録され、`permissionType` は `unspecified` になります。

<table class="simple-table" style="max-width: 100%;">
                        <colgroup><col style="width: 20%;">
                        <col style="width: 10%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <th>属性名</th>
                                <th>タイプ</th>
                                <th>説明</th>
                            </tr>
                            <tr>
                                <td>authorizableType</td>
                                <td>文字列</td>
                                <td>
                                    <p>パーミッションが変更されたコンテンツのタイプ (プロジェクトやワークブックなど)</p>
                                </td>
                            </tr>
                            <tr>
                                <td>capabilityId</td>
                                <td>整数</td>
                                <td>機能の ID機能とは、特定のコンテンツに対するあるアクション (表示、フィルター、ダウンロード、削除など) を実行する能力のことです。</td>
                            </tr>
                            <tr>
                                <td>capabilityValue</td>
                                <td>文字列</td>
                                <td>機能の説明</td>
                            </tr>
                            <tr>
                                <td>contentId</td>
                                <td>整数</td>
                                <td>パーミッションが設定されたコンテンツの ID</td>
                            </tr>
                            <tr>
                                <td>contentLuid</td>
                                <td>文字列</td>
                                <td>コンテンツ アイテムの LUID</td>
                            </tr>
                            <tr>
                                <td>contentName</td>
                                <td>文字列</td>
                                <td>パーミッションが設定されたコンテンツの名前</td>
                            </tr>
                            <tr>
                                <td>granteeId</td>
                                <td>整数</td>
                                <td>被付与者の ID</td>
                            </tr>
                            <tr>
                                <td>granteeLuid</td>
                                <td>文字列</td>
                                <td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td>
                            </tr>
                            <tr>
                                <td>granteeType</td>
                                <td>文字列</td>
                                <td>被付与者のタイプ: ユーザーまたはグループ</td>
                            </tr>
                            <tr>
                                <td>granteeValue</td>
                                <td>文字列</td>
                                <td>'ユーザー許可' または ‘グループ許可’ など、設定されたパーミッションの値</td>
                            </tr>
                            <tr>
                                <td>isError</td>
                                <td>ブール値</td>
                                <td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td>
                            </tr>
                            <tr>
                                <td>permissionType</td>
                                <td>文字列</td>
                                <td>パーミッションのタイプ。値が <code>explicit</code> の場合、[許可] または [拒否] のルールが設定されたことを意味します。<code>unspecified</code> の値は、ルールが削除されたか、[継承] に設定されたことを意味します。</td>
                            </tr>
                        </tbody>
                    </table>

## update\_permissions

`update_permissions` イベントは、コンテンツ アイテムに対して明示的なパーミッション ルールが更新されたときにログに記録されます。

**注記:** 2024 年 10 月に非推奨になりました。代わりに [set\_permissions](#set-permissions) を使用してください。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>permissionType</td><td>文字列</td><td>パーミッションのタイプ: 明示的または未指定</td></tr></tbody></table>

## update\_permissions\_template

`update_permissions_template` イベントは、プロジェクトのパーミッション テンプレートが更新されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>authorizableType</td><td>文字列</td><td>プロジェクトやワークブックなど、パーミッションが変更されたコンテンツのタイプ</td></tr><tr><td>capabilityId</td><td>整数</td><td>機能の ID機能とは、コンテンツに対して、表示、フィルター、ダウンロード、削除などのアクションを実行する機能のことです</td></tr><tr><td>capabilityValue</td><td>文字列</td><td>機能の説明</td></tr><tr><td>contentId</td><td>整数</td><td>パーミッションが更新されたコンテンツの ID</td></tr><tr><td>contentLuid</td><td>文字列</td><td>コンテンツの LUID</td></tr><tr><td>contentName</td><td>文字列</td><td>パーミッションが更新されたコンテンツの名前</td></tr><tr><td>granteeId</td><td>整数</td><td>被付与者の ID</td></tr><tr><td>granteeLuid</td><td>文字列</td><td>被付与者の LUID。被付与者が最近削除された場合や、LUID ルックアップ サービスが利用できない場合、この値は NULL になることがあります。<code>granteeId</code> 属性は常に存在します。</td></tr><tr><td>granteeType</td><td>文字列</td><td>被付与者のタイプ: ユーザーまたはグループ</td></tr><tr><td>granteeValue</td><td>文字列</td><td>'ユーザー許可' または ‘グループ許可’ など、更新されたパーミッションの値</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>permissionType</td><td>文字列</td><td>パーミッションのタイプ。値が <code>explicit</code> の場合、[許可] または [拒否] のルールが設定されたことを意味します。<code>unspecified</code> の値は、ルールが削除されたか、[継承] に設定されたことを意味します。</td></tr><tr><td>templateType</td><td>文字列</td><td>ワークブックやデータ ソースなど、パーミッションを変更するために使用するパーミッション テンプレートのタイプ</td></tr></tbody></table>

## user\_create\_delete

`user_create_delete` イベントは、ユーザーが作成または削除されたときにログに記録されます。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"> <col style="width: 10%;"> <col></colgroup><tbody><tr><th>属性名</th><th>タイプ</th><th>説明</th></tr><tr><td>forUserName</td><td>文字列</td><td>アカウントの作成、更新、削除を行ったユーザーの名前</td></tr><tr><td>isError</td><td>ブール値</td><td>監査シナリオが正常に完了したか、またはエラーにより失敗したかどうかを示します</td></tr><tr><td>siteRole</td><td>文字列</td><td>ユーザーのサイト ロール。ユーザーがサイト上で持つことができる最大アクセス レベルを決定します</td></tr><tr><td>targetUserId</td><td>整数</td><td>アカウントの作成、更新、削除を行ったユーザー ID</td></tr><tr><td>targetUserLuid</td><td>文字列</td><td>アカウントの作成、更新、削除を行ったユーザー LUID</td></tr><tr><td>userOperation</td><td>文字列</td><td>作成、削除、サイト ロールの変更など、ユーザーに対して実行されるアクション</td></tr></tbody></table>