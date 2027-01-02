---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab1407b8eab8db5e04a8ea3093037c571fe9e0e667ca9fb14fe3d2eeb97c4b1b
title: Tableau Web 環境の管理者エリアの移動
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77032190f8dcbb51b94989865cb39fef40cfe23510628231109ce24c6b7f669c
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[メイン コンテンツに進む](#main-content)

# Tableau Web 環境の管理者エリアの移動

Tableau Server または Tableau Cloud の管理者は、他のユーザーが利用できない管理者設定にアクセスし、サイト、ユーザー、プロジェクトの構成や他のコンテンツ関連のタスクを行うことができます。

この記事の設定では、Tableau Web 環境について記載しています。適切な認証資格情報が設定されている Tableau Server 管理者は、プロセッサー、キャッシュ、認証、分散展開、関連する構成など、TSM Web 環境を使用してサーバー設定を変更することもできます。詳細については、[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_tsm.htm)を参照してください。

パブリッシュされたコンテンツの管理設定を探している場合は、Tableau ユーザー ヘルプの[「Web での Tableau への移動」](https://help.tableau.com/current/pro/desktop/ja-jp/navigating.htm)および[「Web コンテンツの管理」](https://help.tableau.com/current/pro/desktop/ja-jp/qs_content_page.htm)を参照してください。

## サイト ロールとサイト数に基づくアクセス

Tableau Server または Tableau Cloud にサインインすると利用できるメニューは、以下の条件によって変わります。

- サイト管理者やサーバー管理者かどうか。
    
    サイト管理者アクセスは Tableau Cloud および Tableau Server で利用できます。サーバー管理者アクセスは Tableau Server のみで利用できます。
- アクセスできるサイトは 1 つのみ、または複数なのか。

### サーバー管理者

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><strong>単一サイト</strong> サーバーではサイト セレクターが表示されず、他のすべてのメニューは同様です。</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/gs_ms_serveradmin_default.png" alt="">
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><strong>複数サイト</strong>環境では、左側のメニューにより、特定のサイトやすべてのサイトを修正したり、ユーザー、グループ、スケジュール、タスク、サーバー設定を構成したりすることができます。</p>
                                <p>すべてのサイトに影響するサーバー管理者設定にアクセスするには、現在のサイト名の横にある矢印をクリックしてサイト メニューを開き、<span class="uicontrol">[すべてのサイトを管理]</span> を選択します。</p>
                                <p><span class="uicontrol">[コンテンツ]</span> タブと <span class="uicontrol">[グループ]</span> タブがなくなるほか、サイト メニューのテキストが <span class="uicontrol">[すべてのサイト]</span> に変わり、サーバー全体の設定を管理していることを示します。また、<span class="uicontrol">[サーバー ステータス]</span> などのオプションにサーバー全体の視点が反映されます。</p>
                                <p>サイト管理者メニューに戻るには、<span class="uicontrol">[すべてのサイト]</span> を選択して管理するサイトを選択します。</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/gs_ms_serveradmin_site.png" alt="サイト セレクターのない単一サイト サーバー メニュー。"> <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/gs_ms_srvadmin_manage.png" alt="すべてのサイトを管理するための選択されたオプションを表示するサイト メニュー。"> <img alt="" src="https://help.tableau.com/current/server-linux/ja-jp/Img/gs_ms_serveradmin_allsites.png"></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### サイト管理者

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Tableau Cloud または Tableau Server のサイト管理者であり、複数サイトへのアクセス権を持っている場合は、管理するサイトを選択するメニューや、そのサイトのコンテンツ、ユーザー、グループ、スケジュール、タスクを管理するメニュー、およびそのステータスをモニタリングするメニューが利用できます。</p>
                                <p>サイト セレクターには、現在のサイト名が表示されます。別のサイトに移動するには、サイト メニューを選択してからサイト名を選択します。</p>
                                <p>1 つのサイトのみへのアクセス権を持っている場合は、サイト セレクターは表示されませんが、他のすべてのメニューは同様です。</p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/gs_ms_siteadmin_contentpage.png" alt="アクセス可能なサイト用のサイト セレクターを備えた複数サイト メニュー。">
                                
                            </td>
                        </tr>
                    </tbody>
                </table>

## サーバー管理者のタスク

サーバー管理者 (Tableau Server Enterprise でのみ利用可能) は、次の操作を実行できます。

- サーバーのステータスとアクティビティを監視する。
- ログ ファイルを生成する。
- サイトを追加し、サイト設定を編集する。サーバー管理者のみが、サーバーにサイトを追加できます。
- サーバーにユーザーを追加し、ユーザーをサイトに割り当てる。
- サイト グループを追加および管理する。
- [アイデンティティ プール](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)にユーザーを追加/削除します。

特定サイトでのみ設定を管理するには、まずはそのサイトに移動する必要があります。各サイト内では、次の操作を実行できます。

- 管理者コンテンツ: プロジェクトを作成する、あるプロジェクトから別のプロジェクトにコンテンツを移動する、パーミッションを割り当てる、コンテンツ リソースの所有権を変更するなど。
- 抽出更新とサブスクリプションのスケジュールを管理する。
- サイトの活動を監視し、ワークブック パフォーマンス メトリクスを記録する。
- ユーザーがパブリッシュするコンテンツ用に、保存スペースの制限を管理する。
- Web 作成を許可する。
- リビジョン履歴を有効にする。
- サイト管理者に、ユーザーの追加および削除を許可する。
- サイトが各ライセンス タイプ (Creator、Explorer、Viewer) に対して使用できるライセンスの最大数を設定します。
- ユーザーにワークブックおよびビューのサブスクライブを許可し、コンテンツの所有者に他のメンバーにコンテンツのサブスクライブを許可する。
- お気に入り用のオフライン スナップショットを有効にする (iOS のみ)。

## サイト管理者のタスク

Tableau Cloud または Tableau Server のサイト管理者は、次の操作を実行できます。

- 管理者コンテンツ: プロジェクトを作成する、あるプロジェクトから別のプロジェクトにコンテンツを移動する、パーミッションを割り当てる、コンテンツ リソースの所有権を変更するなど。
- 抽出更新およびサブスクリプションのスケジュールを表示、管理、および手動で実行する。
- サイト ユーザーを追加および管理する (サーバー管理者によって許可されている場合。[サイト設定リファレンス](https://help.tableau.com/current/server-linux/ja-jp/sites_add.htm)を参照してください)。
- サイト グループを追加および管理する。
- サイト アクティビティを監視する。