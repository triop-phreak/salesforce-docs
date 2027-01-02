---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7bcc46bc53e2567e394eb3f129298e0361059169c8b99ffe8162dcb3144a093
title: コンテンツ所有権の管理
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9575ab3bc4c1a9105e8de3b6596a084b2a52e96da6fe2697e1694b9ddaf1eacd
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[メイン コンテンツに進む](#main-content)

# コンテンツ所有権の管理

Tableau Server でデータ ソース、ワークブック、フローをパブリッシュするか、プロジェクトを作成すると、その_所有者_となります。コンテンツ所有者、適切なサイト ロールを持つプロジェクト リーダー、または管理者がコンテンツ資産の所有権を変更できます。所有権を再割り当てすると、元の所有者にはコンテンツ アイテムへの特別な接続がありません。アイテムにアクセスする機能は、プロジェクトまたはその特定アイテムに対するパーミッションによって決定されます。

## コンテンツ タイプごとに、所有権を変更したり受け取ったりできる人物

所有権を変更したり受け取ったりできるかどうかは、次の表に記載しているように、パーミッションとコンテンツ資産との関係によって異なります。

**注:** 完全なプロジェクト リーダー アクセス権は一部のサイト ロールでのみ利用可能です。詳細については、[プロジェクト レベルの管理](https://help.tableau.com/current/server-linux/ja-jp/projects.htm#project-admin)を参照してください。

<table class="simple-table">
                    <colgroup><col style="width: 30%;" title="1">
                    <col style="width: 30%;" title="2">
                    <col style="width: 40%;" title="2">
                    </colgroup><tbody>
                        <tr>
                            <td><b>コンテンツ資産のタイプ</b>
                            </td>
                            <td><b>所有権を変更できる人物</b>
                            </td>
                            <td><b>所有権を受け取ることのできる人物</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><strong>上位プロジェクト</strong>
                                </p>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者<sup>1</sup></li>
                                    <li>サイト管理者</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                    </li>
                                    <li>Explorer (パブリッシュ可能)</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><strong>子 (ネストされた) プロジェクト</strong>
                                </p>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>プロジェクト所有者</li>
                                </ul>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> および <span class="mc-variable Variables.siterole-basic variable">Viewer</span><i>を除く</i>、管理者または所有者</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>ワークブックとデータ ソース</strong>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>ワークブックまたはデータ ソースの所有者</li>
                                    <li>このアイテムを含むプロジェクトのプロジェクト リーダーまたは所有者</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                    </li>
                                    <li>Explorer (パブリッシュ可能)</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>メトリクス</strong> (従来のメトリクス機能は、2024 年 2 月の Tableau Cloud、Tableau Server バージョン 2024.2 で廃止されました。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/metrics_create.htm">「メトリクスの作成とトラブルシューティング (廃止)」</a>を参照してください。)</td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>メトリクスの所有者</li>
                                    <li>このアイテムを含むプロジェクトのプロジェクト リーダーまたは所有者</li>
                                </ul>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> および <span class="mc-variable Variables.siterole-basic variable">Viewer</span><i>を除く、</i>サイトの管理者またはユーザー</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>フロー</strong>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>フロー所有者 (2025.2 以降)</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>サーバー管理者</p>
                                    </li>
                                    <li>
                                        <p>サイト管理者</p>
                                    </li>
                                    <li>
                                        <p><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                        </p>
                                    </li>
                                </ul>
                                <p class="note"><b>注</b>: バージョン 2025.1 以前では、サーバー管理者およびサイト管理者は所有者を自分自身にのみ変更できます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>データの役割</strong>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>データの役割の所有者</li>
                                    <li>このアイテムを含むプロジェクトのプロジェクト リーダーまたは所有者</li>
                                </ul>
                            </td>
                            <td>
                                <p>サイトの管理者またはユーザー (<span class="mc-variable Variables.sku-explorer variable">Explorer</span> および <span class="mc-variable Variables.siterole-basic variable">Viewer</span> を除く)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>コレクション</strong>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>コレクションの所有者</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                    </li>
                                    <li><span class="mc-variable Variables.sku-explorer variable">Explorer</span>
                                    </li>
                                    <li><span class="mc-variable Variables.siterole-basic variable">Viewer</span>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>仮想接続</strong><sup>2</sup>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>仮想接続の所有者</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>サーバー管理者</li>
                                    <li>サイト管理者</li>
                                    <li>Creator</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

1 サーバー管理者サイト ロールは、Tableau Server のみに適用され、Tableau Cloud には適用されません。

2 仮想接続には データ管理 が必要です。詳細については、「[データ管理 について](https://help.tableau.com/current/server-linux/ja-jp/dm_overview.htm) について」を参照してください。仮想接続を編集するには、データベースの認証資格情報が必要であることに注意してください。

## コンテンツ所有権の変更に関する考慮事項

- Tableau Server からユーザーを削除する前に、それらのユーザーはコンテンツ資産を所有していないことを確認します。
    - ユーザーがコンテンツを所有する場合、まずそれらの資産の所有権を再割り当てすると、そのユーザーを削除できます。そのようにしないと、サイト ロールはライセンスなしに設定されますが、それらのユーザーは削除されず、管理者のみがそのコンテンツに対する特定の対応を取ることができます。ユーザーのサイト ロールを「ライセンスなし」に設定する前、またはユーザーを削除する前に、埋め込みの認証資格情報があるワークブックまたはデータ ソースの所有権を再割り当てします。
    - 参照元データへの接続に使用する埋め込みの認証資格情報を含むワークブック、データ ソース、フローの所有権を変更した場合、埋め込みの認証資格情報は削除され、接続するにはもう一度認証し直す必要があります。
    
    **注:** これは、管理キーチェーンを使用する埋め込み認証資格情報には適用されません。そのような場合、所有権の変更後も認証資格情報が保持されます。
    
    パブリッシュされたデータ ソースへの接続は、元のフローの所有者を使用して認証され、パーミッションに基づいて承認されます。新しい所有者は、そのデータ ソースに対する読み取り/書き込みパーミッションが必要です。そうでなければ、フローでデータ ソースへの接続またはデータ ソースへの書き込みを試行しても失敗します。
    
    - フローへの入力または出力データ ソースの所有権を新しい所有者に移すか、データ ソースに対するパーミッションを更新する必要があります。
    - Tableau Server の接続情報を編集すると埋め込み認証資格情報を更新できます。詳細については、[「接続の編集」](https://help.tableau.com/current/server-linux/ja-jp/connections_modify.htm)を参照してください。フローの場合、Tableau Prep の Web 作成でフローを開いて編集し、新しい認証資格情報を使用してフローをもう一度パブリッシュできます。
- 所有権を移せるのはパブリッシュされたフローのみです。フローの下書きの所有権は変更できません。
- パーミッションをプロジェクトにロックしない場合、コンテンツの所有権の供与対象であるユーザーが、所有権の変更の際に、パーミッションのガイドラインやアカウントのパーミッションを理解していることを確認してください。ロックしたプロジェクトでは既定で、コンテンツ所有者はコンテンツにパーミッションを設定できます。詳細については、[パーミッション](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm#LockProject)を参照してください。
- メトリクスの所有者を Viewer または Explorer のサイト ロールを持つユーザーに変更することは可能ですが、それを行うと、メトリクスの更新が一時停止されるため、推奨されていません。メトリクスを更新、上書き、または削除するには、Creator または Explorer (パブリッシュ可能) のサイト ロールが必要です。

## コンテンツ リソースの所有者の変更

1. Tableau Server Web 環境にサインインし、ナビゲーション メニューから \[探索\] を選択します。
2. 別の誰かに割り当てるコンテンツに移動します。
    - 複数のワークブックなど、複数の同じタイプのコンテンツを再割り当てする場合、ドロップダウン メニューからコンテンツ タイプを選択します。
    - 同一プロジェクト内で複数のアイテムを再割り当てする場合、そのプロジェクトに移動します。
        
        子プロジェクトの場所がわからない場合は、フィルターを表示し、\[すべてのプロジェクトを表示\] を選択します。
    - 同じ所有者を持つ複数のコンテンツ アイテムを再割り当てする場合は、\[ユーザー\] ページでユーザーを検索します。
3. 再割り当てするアイテムを選択し、\[アクション\] > **\[所有者の変更\]** を選択します。
    
    他の表示されるメニュー コマンドは、コンテンツ タイプによって変わります。
    
    ![](/tableau/current/ja-jp/server-linux/ja-jp/Img/owner_wkbks_change.png)
4. ユーザー名を入力するか、リストからユーザーを選択します。
    
    ![選択したワークブックとフローの所有者を変更するためのフォーム。](/tableau/current/ja-jp/server-linux/ja-jp/Img/owner_change_256.png)
5. **\[所有者の変更\]** を選択します。