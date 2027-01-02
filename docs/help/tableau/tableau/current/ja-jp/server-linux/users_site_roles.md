---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22c51c46a83b004f2691009470fd1cebe9b26719b7acd05ba175ec4391efab18
title: ユーザーのサイト ロールの設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9fac43ee493dfdd4eb25e7aa6a053c32c7624aca0e6712912ed93c2ed470e8d
description: Set users' site roles to determine their level of access on a site.
---
[メイン コンテンツに進む](#main-content)

# ユーザーのサイト ロールの設定

Tableau Server または のサイトにユーザーを追加する場合、ライセンス タイプに関わらず、それらのユーザーに_サイト ロール_を適用する必要があります。サイト ロールはサイトに対してユーザーが持つことができる最大アクセス レベルを示します。コンテンツ パーミッションと併せて、サイト ロールにより、誰にパブリッシュと操作を許可するのか、パブリッシュされたコンテンツの表示のみを許可するのか、サイト自体でサイトのユーザーと管理者を誰が管理するのかが決定されます。

Tableau Server on Windows については、[「ユーザーのサイト ロールの設定」](https://help.tableau.com/current/server/ja-jp/users_site_roles.htm "新しいブラウザー タブでトピックを開く")を参照してください。

## ユーザー ライセンス、サイト ロール、コンテンツ パーミッションが連係するしくみ

ユーザーのライセンス タイプ、サイト ロール、コンテンツ パーミッションの交点により、ユーザーが Tableau サイトで持つアクセス レベルが決まります。

**注:** 一部のユーザーはサイト間で異なるロールを持っているため、\[サーバー ユーザー\] タブのヘッダーの上部にあるライセンス レベルのカウントは、\[Max User Role (最大ユーザー ロール)\] フィルターのカウントとは異なる場合があります。

1. ライセンス タイプはユーザーに関連付けられています。ユーザーに割り当てるサイト ロールにより、必要なライセンス タイプが決まります。
    
    Tableau Server のマルチサイト環境では、ユーザーのライセンスは、ユーザーがメンバーであるすべてのサイトに適用されます。
2. サイト ロールもユーザー レベルに設定されています。マルチサイト環境では、各サイトにサイト ロールを割り当てます。たとえば、同じユーザーが、あるサイトではサイト管理者 Creator サイト ロール、別のサイトでは Viewer サイト ロールを持つことができます。
    
    サイト ロールは、ユーザーが持つことができる最大の権限を定義します。
3. サイト ロールの最大の権限をユーザーが利用できるかどうかは、コンテンツ リソース (プロジェクト、データ ソース、ワークブック) に対して設定されているパーミッションにより決まります。

たとえば、あるユーザーはサイトに対して次のアクセス権を持つとします。

- Creator ライセンス (別のサイトへのアクセスのため)
- Explorer サイト ロール (このサイト)
- (このサイトの) プロジェクトに対する保存パーミッション機能

このシナリオでは、ライセンスにより、Web 編集環境または Tableau Desktop で新しいデータ ソースへの接続とデータ ソースの作成が許可されるほか、パーミッション ルールにより、プロジェクトへの新しいデータ ソースの保存が許可されます。ただし、サイト ロールは保存することを許可しません。つまり、有効なパーミッションには保存機能が含まれていません。したがって、ユーザーはコンテンツをサイトにパブリッシュできません。

ユーザーが Creator ライセンスと Creator サイト ロールを持っている場合でも、少なくとも 1 つのプロジェクトで保存機能がなければサイトにパブリッシュすることは一切できません。

詳細については、[パーミッション](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm)を参照してください。

## ユーザーのサイト ロールの変更

1. サーバー管理者、サイト管理者、または十分な権限のある管理者プロファイルを持つユーザーとしてサイトにログインし、\[ユーザー\] エリアに移動してください。
    
    サイト管理者であるときに、\[ユーザー\] エリアが表示されない場合、サーバー管理者に、サイト管理者のユーザー管理権限を拒否したかどうかを確認してください。
2. ユーザーを選択してから、\[アクション\] > \[サイト ロール\] を選択します。
    
    ![ドロップダウン メニューが開き、ユーザーを削除するオプションが表示されたサイト ユーザーの表。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users_siterole_change.png)
3. 新しいサイト ロールを選択し、\[サイト ロールの変更\] をクリックします。
    
    ![新しいサイト ロールを選択します。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users_siterole_change_select_new.png)
    
    ポインターを情報アイコンに重ね、各サイト ロールが許可する一般的な機能の最大レベルを示すマトリクスを表示することができます。詳細は、[各サイト ロールで許可されている一般的な機能](#site-role-capabilities-summary)に続行してください。

## 各サイト ロールで許可されている一般的な機能

以下の表は、ライセンス タイプ、各タイプで許可される最高レベルのサイト ロールを一覧にし、各サイト ロールで許可される最大の権限を要約しています。

### この記事で扱う内容とここで扱われない内容を探す場所

- この情報は _サイト_ ロールに重点を置き、より一般化されています。_ライセンス_ ロールごとに利用可能な共通の特定のタスクのリストについては、Tableau 価格ページの[チームおよび組織向け](https://www.tableau.com/ja-jp/pricing/teams-orgs "新しいブラウザ ペインにあるサブスクリプションベースのライセンス発行の Tableau 価格ページを開きます。") タブにあるマトリックスを参照してください。
- コアベースのライセンスがユーザーベースのライセンスにどのように関連しているかや、その他の特定のライセンス発行への移行シナリオについての詳細情報は、まず以下のトピックを参照してください。
    
    [コアベース ライセンスからロールベース ライセンスへの移行](https://help.tableau.com/current/server-linux/ja-jp/licensing_migrate_from_core.htm)
    
    [ライセンス発行のトラブルシューティング](https://help.tableau.com/current/server-linux/ja-jp/unlicensed.htm)
    
    [コアベースのライセンス モデル](https://help.tableau.com/current/server-linux/ja-jp/license_product_keys.htm#Core-bas) (ライセンス モデルとプロダクト キーを理解する)

### Tableau サイト ロール

<table class="simple-table" style="width: 100%;">
                            <colgroup><col style="width:20%">
                            <col style="width:60%">
                            </colgroup><thead>
                                <tr>
                                    <th style="background-color:#ccc;">サイト ロール名</th>
                                    <th style="background-color:#ccc;">このサイト ロールで許可される最大の権限</th>
                                </tr>
                            </thead>
                            <tbody>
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
                                        <p>サーバー管理者</p>
                                    </td>
                                    <td>
                                        <p>Tableau Server でのみ利用可能。Tableau Cloud には適用されません。</p>
                                        <p>このサイト ロールは常に Creator および Explorer 間のサーバーで認証された最高のライセンスとなります。Tableau Server ブラウザ環境の構成設定、サーバー上のすべてのサイト、ユーザーとグループのほか、フロー、プロジェクト、データ ソース&nbsp;(接続情報を含む)、ワークブックなどすべてのコンテンツ資産に対して無制限のアクセス権を許可します。</p>
                                        <p>ブラウザ、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、または Tableau Prep から、Tableau のパブリッシュされたデータ ソースまたは外部データに接続できます。新しいデータ ソースを作成してパブリッシュできます。ワークブックを作成してパブリッシュできます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p><span class="mc-variable Variables.siterole-siteadmin-author variable">サイト管理者 Creator</span>
                                        </p>
                                    </td>
                                    <td>
                                        <p>Tableau Cloud で最高のアクセス レベルです。</p>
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
                                        <p>このサイト ロールには、すべてのコンテンツへのアクセス権は付与せずに、特定の管理機能のみを付与する管理者プロファイルを割り当てることができます。</p>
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
                                        <p>サーバー管理者</p>
                                    </td>
                                    <td>
                                        <p>Tableau Server でのみ利用可能。Tableau Cloud には適用されません。</p>
                                        <p>新しいサーバー管理者ユーザーが作成されたときに、サーバーでアクティブ化される最高のライセンス タイプが Explorer である場合、ユーザーのサイト ロールはサーバー管理者です。ただし、そのユーザーは、Creator ライセンスのみに付属する完全な接続およびパブリッシュ機能を利用できません。</p>
                                        <p>Explorer ライセンスがあると、サーバー管理者には Tableau Server ブラウザ環境の構成設定、サーバー上のすべてのサイト、ユーザーとグループのほか、プロジェクト、フロー、データ ソース&nbsp;(接続情報を含む)、ワークブックなどすべてのコンテンツ資産に対して無制限のアクセス権が許可されます。</p>
                                        <p>ただし、Explorer ライセンスがあっても、サーバー管理者はブラウザから外部データに接続して新しいデータ ソースを作成することはできません。<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からはワークブックとデータ ソースを作成またはパブリッシュできます。パブリッシュに関しては、Explorer (パブリッシュ可能) サイト ロールと同じ機能が使えます。Tableau Prep フローをパブリッシュすることはできません。</p>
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
                                        <p>Web 編集環境では、既存のワークブックを編集して保存できます。ワークブックに埋め込まれたデータ接続から新しいスタンドアロン データ ソースを保存したり、外部データまたは仮想接続に接続したり、新しいデータ ソースを作成したりすることはできません。<span class="uicontrol">フローの実行</span>のパーミッションが付与されている場合は、フローを実行できます。既存のフローを編集および保存することはできません。</p>
                                        <p>このサイト ロールには、すべてのコンテンツへのアクセス権は付与せずに、特定の管理機能のみを付与する管理者プロファイルを割り当てることができます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Explorer</p>
                                    </td>
                                    <td>
                                        <p>パブリッシュされたビューを閲覧および操作できます。コンテンツをサブスクライブし、データ ドリブン アラートを作成したり、Tableau のパブリッシュされたデータ ソースに接続したり、アドホック クエリのために Web 作成環境でワークブックを開いたりすることはできますが、作業は保存できません。仮想接続に接続することはできません。<span class="uicontrol">フローの実行</span>のパーミッションが付与されていても、Tableau Prep フローをパブリッシュまたは実行することはできません。既存のフローを編集および保存することはできません。</p>
                                        <p>このサイト ロールには、すべてのコンテンツへのアクセス権は付与せずに、特定の管理機能のみを付与する管理者プロファイルを割り当てることができます。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p>Viewer ライセンスを使用するサイト ロール</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Viewer</p>
                                    </td>
                                    <td>
                                        <p>他のユーザーが作成した、パブリッシュされたビューを表示し、ほとんどの操作機能を使用することができます。ビューにサブスクライブしたり、イメージ データまたは概要データとしてダウンロードしたりできます。データへの接続、コンテンツの作成、編集、公開、データアラートの設定、管理者プロファイルの割り当てを行うことができません。</p>
                                        <p>具体的な権限のリストについては、<a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/ja-jp/pricing/teams-orgs" target="_blank" title="リンクより、Tableau ライセンスの価格ページが新しいブラウザ ページで開きます。">Tableau の価格ページ</a>のマトリックスの <strong>Viewer</strong> 列を参照してください。</p>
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
                                        <p>ライセンスなしのユーザーは、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> または <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> にサインインできません。次の状況では、ユーザーには「ライセンスなし」のロールが割り当てられます。</p><ul><li><p>CSV ファイルからユーザーをインポートします。ライセンス レベルはライセンスなしに設定されます。</p></li><li><p>ユーザーの追加またはインポート時に、利用可能なライセンス数に達しました。</p></li><li><p>サイト上のコンテンツを所有するユーザーを削除します。ユーザーは引き続きコンテンツを所有しますが、何も行うことはできません。</p></li><li><p>プロダクト キーの有効期限が切れています。<a href="https://help.tableau.com/current/server-linux/ja-jp/license_refresh.htm" class="xref">プロダクト キーの有効期限と属性の更新</a>を参照してください。</p></li></ul><p></p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## コンテンツをパブリッシュできる人物

以下のサイト ロールではパブリッシュについて指定されたレベルのアクセス権が許可されます。

- サーバー管理者 (Tableau Server のみ)、サイト管理者 Creator、Creator では接続およびパブリッシュについて完全なアクセス権が許可されます。
    
    これにはデータへの接続のほか、Tableau Desktop や Web 編集環境からの新しいフロー、新しいワークブック、新しいデータ ソースのパブリッシュが含まれます。このサイト ロールでは、既存のパブリッシュされたワークブックの編集や保存、または既存のデータ ソースに対する更新のパブリッシュも許可されます。
- Explorer (パブリッシュ可能) およびサイト管理者 Explorer では、[各サイト ロールで許可されている一般的な機能](#site-role-capabilities-summary)で説明されているように、パブリッシュ権限に制限があります。
- Explorer、Viewer、読み取り専用、およびライセンスなしではパブリッシュが許可されません。

## サイト ロールと Active Directory のインポートと同期

Active Directory などの外部ディレクトリからユーザーをインポートする場合は、サイト ロールを指定できます。ユーザーがサーバーの任意のサイトのメンバーでない場合、ユーザーは割り当てられたロールでサイトに追加されます。外部ディレクトリからグループを同期すると、サイト ロールは \[グループ - 詳細\] ページの \[最低限のサイト ロール\] 設定を通じて適用されます。

**注**: ユーザーとグループの同期のコンテキストでは、LDAP アイデンティティ ストアを使用して構成された Tableau Server は Active Directory と同等です。Tableau Server の Active Directory 同期機能は、適切に構成された LDAP ディレクトリ ソリューションとシームレスに連動します。

ユーザーが Tableau Server サイトに既に存在する場合、インポートまたは同期プロセスで割り当てられたサイト ロールは、ユーザーによるサイトへのアクセスが増える場合にのみ適用されます。AD ユーザーとグループをインポートまたは同期すると、ユーザーのサイト ロールのレベルが上げることができますが、ユーザーのサイト ロールのレベルが下がることはありません。

ユーザーがパブリッシュする機能をすでに持っている場合、その機能は保持されます。

以下のマトリックスでは、インポートのサイト ロールに適用されるルールを示しています。

**注:** **\[サイト ロールのインポート\]** 行の略称ヘッダーは、インポートのために指定したサイト ロールを示します。**\[現在のサイト ロール\]** 列ヘッダーは、ユーザーの現在のサイト ロールを示します。表の値は、結果のサイト ロールの略語を示します。

- サイト管理者: SA
- サイト管理者 Creator: SC
- サイト管理者 Explorer: SE
- Creator: C
- Explorer: E
- Explorer (パブリッシュ可能): EP
- Viewer: V
- ライセンスなし: U

<table class="simple-table" style="width: 100%;">
                                <colgroup><col style="width: 30%;">
                                <col style="width: 10%;">
                                <col style="width: 5%;">
                                <col style="width: 5%;">
                                <col style="width: 5%;">
                                <col style="width: 10%;">
                                <col style="width: 10%;">
                                <col style="width: 10%;">
                                </colgroup><thead>
                                    <tr>
                                        <th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th>
                                        <th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">現在のサイト ロール</th>
                                    </tr>
                                </thead>
                                <thead>
                                    <tr>
                                        <th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">サイト ロールのインポート</th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>SC</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>C</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>SE</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>EP</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>E</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>V</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>U</p>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>サイト管理者 Creator</p>
                                            <p>(SC)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>サイト管理者 Explorer</p>
                                            <p>(SE)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Creator</p>
                                            <p>(C)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>C</td>
                                        <td>C</td>
                                        <td>C</td>
                                        <td>C</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Explorer (パブリッシュ可能)</p>
                                            <p>(EP)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>EP</td>
                                        <td>EP</td>
                                        <td>EP</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Explorer</p>
                                            <p>(E)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>E</td>
                                        <td>E</td>
                                        <td>E</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Viewer</p>
                                            <p>(V)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>E</td>
                                        <td>V</td>
                                        <td>V</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>ライセンスなし</p>
                                            <p>(U)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>E</td>
                                        <td>V</td>
                                        <td>U</td>
                                    </tr>
                                </tbody>
                            </table>