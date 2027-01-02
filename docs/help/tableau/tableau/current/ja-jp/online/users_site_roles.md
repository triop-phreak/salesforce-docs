---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eacea8ed346ab439f80bb896e9e3c76316c1739cc28c155205c7f3608f7d6f0c
title: ユーザーのサイト ロールの設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/ja-jp/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 880dd341e356e860eabd2c81a50fcb3ce935aa89d16b332dfce2ea365872f51c
description: Set users' site roles to determine their level of access on a site.
---
[メイン コンテンツに進む](#main-content)

# ユーザーのサイト ロールの設定

または Tableau Cloud のサイトにユーザーを追加する場合、ライセンス タイプに関わらず、それらのユーザーに_サイト ロール_を適用する必要があります。サイト ロールはサイトに対してユーザーが持つことができる最大アクセス レベルを示します。コンテンツ パーミッションと併せて、サイト ロールにより、誰にパブリッシュと操作を許可するのか、パブリッシュされたコンテンツの表示のみを許可するのか、サイト自体でサイトのユーザーと管理者を誰が管理するのかが決定されます。

## ユーザー ライセンス、サイト ロール、コンテンツ パーミッションが連係するしくみ

ユーザーのライセンス タイプ、サイト ロール、コンテンツ パーミッションの交点により、ユーザーが Tableau サイトで持つアクセス レベルが決まります。

1. ライセンス タイプはユーザーに関連付けられています。ユーザーに割り当てるサイト ロールにより、必要なライセンス タイプが決まります。
    
    ユーザーが複数の Tableau Cloud サイトのメンバーである場合、所属するすべてのサイトのライセンスが必要です。
2. サイト ロールもユーザー レベルに設定されています。ユーザーが複数の Tableau Cloud サイトのメンバーである場合、そのユーザーは独立したサイト ロールを持つことになります。たとえば、同じユーザーが、あるサイトではサイト管理者 Creator サイト ロール、別のサイトでは Viewer サイト ロールを持つことができます。
    
    サイト ロールは、ユーザーが持つことができる最大の権限を定義します。
3. サイト ロールの最大の権限をユーザーが利用できるかどうかは、コンテンツ リソース (プロジェクト、データ ソース、ワークブック) に対して設定されているパーミッションにより決まります。

たとえば、あるユーザーはサイトに対して次のアクセス権を持つとします。

- Creator ライセンス
- Explorer サイト ロール
- プロジェクトに対する保存パーミッション機能

このシナリオでは、ライセンスにより、Web 編集環境または Tableau Desktop で新しいデータ ソースへの接続とデータ ソースの作成が許可されるほか、パーミッション ルールにより、プロジェクトへの新しいデータ ソースの保存が許可されます。ただし、サイト ロールは保存することを許可しません。つまり、有効なパーミッションには保存機能が含まれていません。したがって、ユーザーはコンテンツをサイトにパブリッシュできません。

ユーザーが Creator ライセンスと Creator サイト ロールを持っている場合でも、少なくとも 1 つのプロジェクトで保存機能がなければサイトにパブリッシュすることは一切できません。

詳細については、[パーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm)を参照してください。

## ユーザーのサイト ロールの変更

1. サイト管理者としてサイトにサインインし、\[ユーザー\] ページに移動します。
2. ユーザーを選択してから、\[アクション\] > \[サイト ロール\] を選択します。
    
    ![ドロップダウン メニューが開き、ユーザーを削除するオプションが表示されたサイト ユーザーの表。](/tableau/current/ja-jp/online/ja-jp/Img/users_siterole_change.png)
3. 新しいサイト ロールを選択し、\[サイト ロールの変更\] をクリックします。
    
    ![新しいサイト ロールを選択します。](/tableau/current/ja-jp/online/ja-jp/Img/users_siterole_change_select_new.png)
    
    ポインターを情報アイコンに重ね、各サイト ロールが許可する一般的な機能の最大レベルを示すマトリクスを表示することができます。詳細は、[各サイト ロールで許可されている一般的な機能](#site-role-capabilities-summary)に続行してください。

## 各サイト ロールで許可されている一般的な機能

**注:** この情報は _サイト_ ロールに重点を置き、より一般化されています。_ライセンス_ ロールごとに利用可能な共通の特定のタスクのリストについては、Tableau 価格ページの[チームおよび組織向け](https://www.tableau.com/ja-jp/pricing/teams-orgs "新しいブラウザ ペインにあるサブスクリプションベースのライセンス発行の Tableau 価格ページを開きます。") タブにあるマトリックスを参照してください。

### Tableau サイト ロール

<table class="simple-table" style="width: 100%;">
                            <colgroup><col style="width:35%">
                            <col style="width:65%">
                            </colgroup><thead>
                                <tr>
                                    <th style="background-color:#ccc;">サイト ロール名</th>
                                    <th style="background-color:#ccc;">このサイト ロールで許可される最大の権限</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colspan="2" style="background-color: #eaeaea;">
                                        <p><strong>ライセンスを使用しないテナント ロール</strong>
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="2">—このロールを持つユーザーは Tableau Cloud Manager にアクセスできます。</td>
                                </tr>
                                <tr>
                                    <td>Cloud 管理者</td>
                                    <td>
                                        <p>Tableau Cloud Manager でのみ利用できます。Tableau Cloud サイトでは割り当てることができません。</p>
                                        <p>このロールは Tableau Cloud 内で最高レベルの管理であり、サイトの作成、ユーザーの管理、ライセンスの割り当てがテナント レベルで組織全体にわたって可能になります。</p>
                                        <p>Cloud 管理者はライセンスを消費せず、Tableau Cloud Manager にのみアクセスできます。サイトへのアクセス権を取得するには、Cloud 管理者は Tableau Cloud Manager を通じて自分自身にサイト ロールを割り当てます。これにより、テナント内の任意のサイトにアクセスできるようになります。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_intro.htm" class="xref">Tableau Cloud Manager の使用</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p><strong><span class="mc-variable Variables.sku-creator variable">Creator</span> ライセンスを使用するサイト ロール</strong>
                                        </p>
                                    </th>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <p>—これらのサイト ロールを持つユーザーには、Tableau Prep、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Bridge、Tableau&nbsp;Mobile などの Tableau クライアントに対するアクセス権があります。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p><span class="mc-variable Variables.siterole-siteadmin-author variable">サイト管理者 Creator</span>
                                        </p>
                                    </td>
                                    <td>
                                        <p>Tableau Cloud サイトに対する最高レベルのアクセス権です。</p>
                                        <p>上記のとおりコンテンツに対する無制限のアクセス権がありますが、サイト レベルでのアクセス権は除きます。ブラウザ、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、または Tableau Prep で Tableau または外部データに接続できます。新しいデータ ソースを作成できます。コンテンツを作成してパブリッシュできます。</p>
                                        <p>Tableau Server では、サーバー管理者が、サイト管理者にユーザーの管理およびサイト ロールとサイト メンバーシップの割り当てを許可するかどうかを決定できます。Tableau Server では既定で、また Tableau Cloud では常に、サイト管理者にはこれらの機能が許可されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                        </p>
                                    </td>
                                    <td>
                                        <p>以前のパブリッシャー サイト ロールに類似していますが、新機能が使用可能です。このサイト ロールでは、管理者以外は最大レベルの<em>コンテンツ</em> アクセスが得られます。</p>
                                        <p>ブラウザで Tableau または外部データへの接続、フロー、データ ソース、ワークブックの作成とパブリッシュ、Dashboard Starters へのアクセス、パブリッシュされたビューの操作機能の使用を行うことができます。Tableau Prep または <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からデータに接続し、フロー、ワークブック、データ ソースのパブリッシュ (アップロード/保存) およびダウンロードも行うことができます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> ライセンスを使用するサイト ロール</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <p>—これらのサイト ロールを持つユーザーは、ブラウザまたは Tableau Mobile からサーバーにアクセスできます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>サイト管理者 Explorer</p>
                                    </td>
                                    <td>
                                        <p>サイトおよびユーザーの構成に対するアクセス権はサイト管理者 Creator と同じですが、Web 編集環境からは外部データまたは仮想接続に接続できません。</p>
                                        <p>Tableau のパブリッシュされたデータ ソースに接続して新しいワークブックを作成したり、既存のワークブックの編集や保存を行うことができます。既存のフローを編集および保存することはできません。Tableau Prep フローをパブリッシュすることはできません。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Explorer (パブリッシュ可能)</p>
                                    </td>
                                    <td>
                                        <p>既存データ ソースを使用して Web からワークブックをパブリッシュしたり、パブリッシュしたビューの閲覧や操作を行ったり、すべての操作機能を使用したりできます。</p>
                                        <p>Web 編集環境では、既存のワークブックを編集して保存できます。<span class="uicontrol">フローの実行</span>のパーミッションが付与されている場合は、Tableau Prep フローを実行できます。ワークブックに埋め込まれたデータ接続から新しいスタンドアロン データ ソースを保存したり、外部データまたは仮想接続に接続したり、新しいデータ ソースを作成したりすることはできません。既存のフローを編集および保存することはできません。Tableau Prep フローをパブリッシュすることはできません。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Explorer</p>
                                    </td>
                                    <td>
                                        <p>パブリッシュされたビューを閲覧および操作できます。コンテンツをサブスクライブし、データ ドリブン アラートを作成したり、Tableau のパブリッシュされたデータ ソースに接続したり、アドホック クエリのために Web 作成環境でワークブックを開いたりすることはできますが、作業は保存できません。仮想接続に接続することはできません。既存のフローを編集および保存することはできません。Tableau Prep フローをパブリッシュしたり実行したりすることはできません。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p><a name="viewer"></a>Viewer ライセンスを使用するサイト ロール</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Viewer</p>
                                    </td>
                                    <td>
                                        <p>他のユーザーが作成した、パブリッシュされたビューを表示し、ほとんどの操作機能を使用することができます。ビューにサブスクライブしたり、イメージ データまたは概要データとしてダウンロードしたりできます。データへの接続、コンテンツの作成、編集、パブリッシュ、データ アラートの設定は行うことができません。</p>
                                        <p>具体的な権限のリストについては、<a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/ja-jp/pricing/teams-orgs" target="_blank" title="リンクより、Tableau ライセンスの価格ページが新しいブラウザ ページで開きます。">Tableau の価格ページ</a>のマトリックスの <strong>Viewer</strong> 列を参照してください。</p>
                                        <p><strong>注:</strong>&nbsp;以前のバージョンにも Viewer サイト ロールはありましたが、新しい Viewer サイト ロールでは追加の権限が付与されます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p>その他のサイト ロール</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>ライセンスなし</p>
                                    </td>
                                    <td>
                                        <p>ライセンスのないユーザーは、Tableau Server または Tableau Cloud にサインインできません。次の状況では、ユーザーには「ライセンスなし」のロールが割り当てられます。</p><ul><li><p>CSV ファイルからユーザーをインポートします。ライセンス レベルはライセンスなしに設定されます。</p></li><li><p>ユーザーの追加またはインポート時に、利用可能なライセンス数に達しました。</p></li><li><p>サイト上のコンテンツを所有するユーザーを削除します。ユーザーは引き続きコンテンツを所有しますが、何も行うことはできません。</p></li></ul><p></p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## コンテンツをパブリッシュできる人物

以下のサイト ロールではパブリッシュについて指定されたレベルのアクセス権が許可されます。

- サイト管理者 Creator および Creator は、完全な接続およびパブリッシュ アクセスを許可します。
    
    これにはデータへの接続のほか、Tableau Desktop や Web 編集環境からの新しいフロー、新しいワークブック、新しいデータ ソースのパブリッシュが含まれます。このサイト ロールでは、既存のパブリッシュされたワークブックの編集や保存、または既存のデータ ソースに対する更新のパブリッシュも許可されます。
- Explorer (パブリッシュ可能) およびサイト管理者 Explorer では、[各サイト ロールで許可されている一般的な機能](#site-role-capabilities-summary)で説明されているように、パブリッシュ権限に制限があります。
- Explorer、Viewer、読み取り専用、およびライセンスなしではパブリッシュが許可されません。