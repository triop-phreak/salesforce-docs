---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 836b3b86c2ae282f46ad2cae902ec2e2b0c0010de4bb34ccca08566d407c38e6
title: パーミッションの機能とテンプレート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab8f7cb2e3af3984b5cdf34823fe34907386922362444e1fa3a853a74a70f127
description: Understand permission capabilities and templates for assigning content access.
---
[メイン コンテンツに進む](#main-content)

# パーミッションの機能とテンプレート

パーミッションは機能で構成されています。機能とは、コンテンツに対する特定のアクション (ビュー、フィルター、ダウンロード、または削除) を実行する能力のことです。ダイアログの \[パーミッション ルール\] 領域の各行は、_パーミッション ルール_です。パーミッション ルールは、その行のグループまたはユーザーの各機能 (許可、拒否、または未指定) を設定するものです。パーミッション ルールには、機能をすばやく割り当てやすくするための_テンプレート_があります。パーミッション ルールはコピーして貼り付けることもできます。

**注**: プロジェクトのパーミッション ダイアログには、\[プロジェクト\]、\[ワークブック\]、\[データ ソース\] など、コンテンツ種別ごとのタブがあります。パーミッション ルールを追加する際、すべての機能の既定値はすべてのコンテンツ種別にわたって \[未指定\] になっています。各コンテンツ種別に対する権限を許可または拒否するには、パーミッション ダイアログの各タブを順番に開く必要があります。これにより、プロジェクト内のその種別のすべてのコンテンツ (すべてのワークブックなど) に対するパターンが設定されます。特定のコンテンツのパーミッションダイアログには、そのコンテンツのみに適用されるタブおよびパーミッション ルールが存在しません。

## テンプレート

テンプレートは、一般的なユーザー シナリオ、表示、、探索、パブリッシュ および 管理 に基づいて、一緒に割り当てられることが多い機能のセットをグループ化します。テンプレートを割り当てると、それに含まれている機能が \[許可\] に設定され、残りは \[未指定\] になります。テンプレートは累積的であるため、探索テンプレートには、ビュー テンプレートに加えて追加の機能がすべて含まれています。また、すべてのコンテンツには、**\[なし\]** (すべての機能が未指定に設定されます) と **\[拒否\]** (すべての機能が拒否に設定されます) のテンプレートもあります。

テンプレートは、開始点を表しており、適用後に調整できます。また、機能はテンプレートをまったく使わずに個別に付与または拒否することもできます。どちらの場合も、テンプレート列には \[カスタム\] と表示されます。

## パーミッションのコピーと貼り付け

複数のグループまたはユーザーに割り当てる必要があるパーミッション ルールがある場合は、あるルールから別のルールにコピーして貼り付けることができます。プロジェクト リーダーのステータスを含むルールからコピーしたり、貼り付けたりすることはできません。

1. コピー元の既存ルールのアクション メニュー (..) を開き、\[パーミッションのコピー\] を選択します。これは、ルールが編集モードでない場合にのみ使用できます。
2. 貼り付ける既存のルールを選択します。\[+ グループ/ユーザールールを追加\] をクリックして、グループまたはユーザーを選択して、新しいルールを作成することもできます。
3. アクション メニュー (...) を開いて、\[パーミッションの貼り付け\] を選択します。

## 有効なパーミッション

ユーザーに特定のルールで権限が付与されたからといって、そのアクションを実行する権限が付与されたわけではないことに注意してください。ユーザーが実行できることにはサイト ロールの上限があります ([パーミッション、サイト ロール、ライセンス](https://help.tableau.com/current/server-linux/ja-jp/permission_license_siterole.htm)を参照)。また、特定のユーザーの最終的な権限は、複数のパーミッション ルールを比較して評価する必要がある場合があります ([有効なパーミッション](https://help.tableau.com/current/server-linux/ja-jp/permission_effective.htm)を参照)。

## 機能

各コンテンツ タイプには、次のような特定の機能があります。

### プロジェクト

プロジェクトには 2 つの機能と 2 つのテンプレートしかありません。プロジェクト リーダーの詳細と割り当て方法については、「[プロジェクトの管理](https://help.tableau.com/current/server-linux/ja-jp/permissions_projects.htm#projectpermissions)」を参照してください。

#### ビューのテンプレート

![表示アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_view_icon.png)**\[ビュー\]** では、ユーザーはプロジェクトを表示することができます。ユーザーにビュー機能が付与されていない場合、そのユーザーにプロジェクトは表示されません。プロジェクトにビュー機能を付与しても、プロジェクト内のコンテンツをユーザーが表示できるわけではなく、単にプロジェクト自体が表示されます。

#### パブリッシュのテンプレート

![保存アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_save_icon.png)**\[パブリッシュ\]** では、ユーザーは Tableau Desktop または Tableau Prep Builder からプロジェクトにコンテンツをパブリッシュすることができます。コンテンツをプロジェクトに移動したり、Web 作成からプロジェクトにコンテンツを保存したりするには、パブリッシュ機能も必要です。

### ワークブック

#### ビューのテンプレート

![表示アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_view_icon.png)**\[ビュー\]** では、ユーザーはワークブックまたはビューを表示することができます。ユーザーにビュー機能が付与されていない場合、そのユーザーに.twbは表示されません。

![フィルター アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_filter_icon.png)**\[フィルター\]** では、ユーザーは保持のみや除外フィルターを含め、ビュー内のフィルターを操作することができます。この機能がないユーザーは、ビューにフィルター コントロールが表示されません。

![コメント表示アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_viewcomments_icon.png)**\[コメントの表示\]** では、ユーザーはワークブック内のビューに関連付けられたコメントを表示することができます。

![コメント追加アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_addcomments_icon.png)**\[コメントの追加\]** では、ユーザーはワークブック内のビューに対してコメントを追加することができます。

![すべてのデータのダウンロード アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_downloadimage_icon.png)**\[イメージ/PDF のダウンロード\]** では、ユーザーは各ビューを PNG、PDF または PowerPoint としてダウンロードすることができます。

![合計データのダウンロード アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_downloadsumdata_icon.png)**\[サマリー データのダウンロード\]** では、ユーザーはビュー内や選択したマーク内の集計データを表示したり、そのデータを (CSV として) ダウンロードしたりできます。

#### 探索のテンプレート

![カスタマイズの共有アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_sharecustomized_icon.png)**\[カスタマイズの共有\]** では、ユーザーはワークブックに表示される “その他のビュー” のリストにカスタム ビューを追加できます。

- この機能が拒否された場合、ユーザーはカスタム ビューを作成するときに \[他のユーザーにも表示する\] オプションは表示されません。詳細については、[「カスタムビューの使用」](https://help.tableau.com/current/pro/desktop/ja-jp/customview.htm)を参照してください。この機能は、カスタム ビューを共有ダイアログを使用して共有したり、リンクをコピーしたりする機能には影響しません。

![すべてのデータのダウンロード アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_downloadfulldata_icon.png)**\[完全なデータのダウンロード\]** では、ユーザーはビュー内や選択したマーク内の参照元データを表示したり、そのデータを (CSV として) ダウンロードしたりできます。

- \[完全データのダウンロード\] は、API がユーザーに代わって使用する完全データ クエリとは異なります。

![Web 編集アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_webedit_icon.png)**\[Web 編集\]** では、ユーザーはブラウザーベースの作成環境でビューを編集できます。

- ブラウザーで新しいコンテンツを作成したり、Web 編集インターフェイスからビューを保存したりするには、特定の機能の組み合わせが必要です。詳細については、[Web 編集と Web 作成](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm#webauthor)を参照してください。
- Web 編集機能はサイト全体に対しても有効にする必要があります。そうしなければ、この機能を持つユーザーであっても Web 編集を行うことができません。詳細については、[「サイトの Web 作成アクセスの設定」](https://help.tableau.com/current/server/ja-jp/web_author_enable.htm)を参照してください。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_explain_data_icon.png)**\[「データの説明を見る」の実行\]** では、ユーザーはマーク上で「データの説明を見る」を編集モードおよび表示モードで実行できます。

- ユーザーがワークブック内のマークを選択したときに \[データの説明を見る\] をオプションとして表示するには、この機能をサイト設定として有効にする必要もあります。「データの説明を見る」を表示モードで使用できるようにするには、作成者が「データの説明を見る」設定のワークブック内からこの機能を許可する必要もあります。詳細については、[「「データの説明を見る」へのアクセスの制御」](https://help.tableau.com/current/pro/desktop/ja-jp/explain_data_control_access.htm)を参照してください。

![完全データ クエリ](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_full_data_query.png) **フル データ クエリ** を使用すると、API またはエージェントはワークブックのデータ ソース内にある参照元データにアクセスできます。

- 完全データ クエリ (FDQ) は、完全データのダウンロードと同じではありません。FDQ は、\[API へのアクセス\] や \[AI へのアクセス\] と連携して機能するパススルー権限機能であり、API や AI エージェントがユーザーに代わってワークブックのデータを照会できるようにするものです。
- FDQ は、ユーザー フィルターがワークブック レベルやシート レベルのフィルターではなく、データ ソース フィルターである場合にのみ適用されることを保証します。ユーザー フィルターを使用した行レベルのセキュリティは、データ ソース フィルターとして設定する必要があります。
- VizQL データ サービスとワークブックのデータを連携するには、FDQ と API アクセスの両方のパーミッション機能が必要です。
- FDQ が許可されていない場合、ダッシュボードの Tableau Agent はサマリー データのみにしかアクセスできないため、より深いインサイトや分析を発見する機能が制限されます。FDQ は、Tableau Agent の全機能を利用するために必要です。

#### パブリッシュのテンプレート

![ワークブックをダウンロードし、コピーを保存するアイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_downloadwkbksaveas_icon.png)**\[ワークブックのダウンロード/コピーの保存\]** では、ユーザーは (TWBX として) パッケージド ワークブックをダウンロードすることができます。ユーザーは Web 編集インターフェイスからのコピーを新しいワークブックとして保存 (パブリッシュ) できます。

![保存アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_save_icon.png)**\[上書き\]** では、ユーザーはサーバー上のコンテンツやアセットを上書き (保存) することができます。

- 許可された場合、ユーザーはワークブック、データ ソース、またはフローをもう一度パブリッシュしたり、ワークブックやフローを Web 作成に保存したりできるため、所有者としてすべてのパーミッションへのアクセス権を得ることになります。所有者の変更後、ワークブックに対する元の所有者のアクセス権は、他のユーザーと同様にパーミッションで判断されます。

![API アクセス アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_api_access_icon.png)**「API へのアクセス」**を付与すると、ユーザーは VizQL データ サービスでワークブックのデータ ソースをクエリできるようになります。詳細については、[「VizQL データ サービス」](https://help.tableau.com/current/api/vizql-data-service/ja-jp/index.html)を参照してください。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_ai_access.png)**「AI へのアクセス」**を付与すると、ユーザーは「ダッシュボードの概要」、「ダッシュボードのインサイト」、「ダッシュボード Q&A」を含む「ダッシュボードの Tableau Agent」を使用できるようになります。

- また、「フル データ クエリ」を付与すると、AI ツールで Viz のサマリー データ以外のデータにもアクセスできるようになります。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_metrics_icon.png)**\[メトリクスの作成/更新\]** では、ユーザーはワークブック内のビューにメトリクスを作成でき、それらのビューから作成したメトリクスを更新することもできます。従来のメトリクス機能は、2024 年 2 月の Tableau Cloud、Tableau Server バージョン 2024.2 で廃止されました。詳細については、[「メトリクスの作成とトラブルシューティング (廃止)」](https://help.tableau.com/current/online/ja-jp/metrics_create.htm)を参照してください。

#### 管理のテンプレート

![移動アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_move_icon.png)**\[移動\]** では、ユーザーはプロジェクト間でワークブックを移動することができます。詳細については、[コンテンツの移動](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm#MoveContent)を参照してください。

![削除アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_delete_icon.png)**\[削除\]** では、ユーザーはワークブックを削除することができます。

![パーミッション設定アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_setperms_icon.png)**\[パーミッションの設定\]** では、ユーザーはワークブックのパーミッション ルールを作成することができます。

![抽出更新パーミッション機能のアイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_extract_refresh.jpg)**\[抽出の更新\]** では、ユーザーはそのワークブックの抽出更新をトリガーできます。

### ビュー

ワークブックがロックされているプロジェクトに含まれておらず、かつ、ワークブックにシートがナビゲーションのタブとして表示されていない場合、ワークブックのパーミッションはパブリッシュ時にビュー (シート、ダッシュボード、ストーリー) に継承されますが、パーミッション ルールの変更は個々のビューで行う必要があります。ビュー機能はワークブックでの機能と同じですが、例外として、**\[上書き\]**、**\[ワークブックのダウンロード/コピーの保存\]**、**\[移動\]** の機能はワークブック レベルでのみ利用できます。

できる限りナビゲーション シート タブを表示して、ワークブックのパーミッションがビューに引き続き継承されるようすることをお勧めします。

### データ ソース

#### ビューのテンプレート

![表示アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_view_icon.png)**\[ビュー\]** では、ユーザーはサーバー上のデータ ソースを表示することができます。

![接続アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_connect_icon.png)**\[接続\]** では、ユーザーは Tableau Desktop、Tableau Prep Builder、「データに聞く」または Web 編集でデータ ソースに接続することができます。

- ワークブック作成者がパブリッシュ済みワークブックのパブリッシュ済みデータ ソースに認証資格情報を埋め込むと、基本的にそれらの**接続**機能が埋め込まれます。このため、ユーザーはそのデータ ソースに対する独自の**接続**機能とは関係なく、ワークブック内のデータを表示することができます。ワークブック作成者が認証資格情報をパブリッシュ済みデータ ソースに埋め込まない場合、ユーザーはそのワークブックを使用するために、データ ソースに対する独自の**接続**機能が必要です。詳細については、「[パブリッシュ済み Tableau データ ソースでのデータ アクセス](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm#PublishedData)」を参照してください。
- ユーザーは、「データに聞く」レンズを使用するために、データ ソースの**接続**機能を持っている必要があります。詳細については、[「サイトおよびデータ ソースでの「データに聞く」機能の有効化」](https://help.tableau.com/current/pro/desktop/ja-jp/ask_data_enable.htm#ensure-that-users-can-access-a-data-source)を参照してください。

#### 探索のテンプレート

![データ ソースのダウンロード アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_downloaddatasource_icon.png)**\[データ ソースのダウンロード\]** では、ユーザーはサーバーからデータ ソースを (TDSX として) ダウンロードすることができます。

- Microsoft Analysis Services や Oracle Essbase 接続用などのキューブ データ ソースは、ローカルで使用する必要があります。パブリッシュされたデータ ソースを Tableau Desktop にダウンロードするには、ユーザーが \[ダウンロード\] 機能を持っている必要があります。詳細については、「[キューブ データ ソース](https://help.tableau.com/current/server-linux/ja-jp/datasource_cube.htm)」を参照してください。

#### パブリッシュのテンプレート

![保存アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_save_icon.png)**\[上書き\]** では、ユーザーはデータ ソースをサーバーにパブリッシュし、サーバー上のデータ ソースを上書きします。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_api_access_icon.png)**API アクセス**を使用すると、VizQL データ サービスを使用してデータ ソースをクエリできます。詳細については、[「VizQL データ サービス」](https://help.tableau.com/current/api/vizql-data-service/ja-jp/index.html)を参照してください。

![メトリクス定義の作成アイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_pulse_metric_icon.png) **\[メトリクス定義の作成\]** を使用すると、ユーザーはデータ ソースに接続して Tableau Pulse のメトリクス定義を作成できます。詳細については、[「Tableau Pulse でメトリクスを作成する」](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照してください。

#### 管理のテンプレート

![削除アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_delete_icon.png)**\[削除\]** では、ユーザーはデータ ソースを削除することができます。

![パーミッション設定アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_setperms_icon.png)**\[パーミッションの設定\]** では、ユーザーはデータ ソースのパーミッション ルールを作成して編集することができます。

![抽出更新パーミッション機能のアイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/perms_extract_refresh.jpg)**\[抽出の更新\]** では、ユーザーはデータ ソースの抽出更新をトリガーできます。

### その他のアセット タイプ

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col style="width: 22%;">
                    <col style="width: 22%;">
                    <col style="width: 22%;">
                    <col style="width: 22%;">
                    </colgroup><tbody>
                        <tr>
                            <td>&nbsp;</td>
                            <td>ビューのテンプレート</td>
                            <td>探索のテンプレート</td>
                            <td>パブリッシュのテンプレート</td>
                            <td>管理のテンプレート</td>
                        </tr>
                        <tr>
                            <td>フロー</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー]</b> では、ユーザーはフローを表示することができます。</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloaddatasource_icon.png" alt="データ ソースのダウンロード アイコン。"><b>[フローのダウンロード]</b> では、ユーザーはフローを (.tflx として) ダウンロードすることができます。</td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_connect_icon.png" alt="接続アイコン。"><b>[実行]</b> では、ユーザーはフローを実行することができます。</p>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"><b>[上書き]</b> では、ユーザーはフローをパブリッシュし、パブリッシュされたフローを上書きできます。</p>
                            </td>
                            <td rowspan="7">
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_move_icon.png" alt="移動アイコン。"><b>[移動]</b> では、ユーザーはプロジェクト間でアセットを移動することができます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/permissions.htm#MoveContent" class="xref">コンテンツの移動</a>を参照してください。</p>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_delete_icon.png" alt="削除アイコン。"><b>[削除]</b> では、ユーザーはアセットを削除することができます。</p>
                                <p>
                                    <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_setperms_icon.png" alt="パーミッション設定アイコン。"><b>[パーミッションの設定]</b> では、ユーザーはアセットのパーミッション ルールを作成することができます。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>データの役割</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー]</b> では、ユーザーはデータの役割を表示することができます。</td>
                            <td>N/A</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"><b>[上書き]</b> では、ユーザーはデータの役割をパブリッシュし、パブリッシュされたデータの役割を上書きして、パブリッシュされたデータの役割の同義語を編集できます。</td>
                        </tr>
                        <tr>
                            <td>メトリクス (廃止)</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー]</b> では、ユーザーはメトリクスを表示することができます。</td>
                            <td>N/A</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"><b>[上書き]</b> では、ユーザーは<span>メトリクスを上書きし、メトリクスの詳細を編集できます。 </span></td>
                        </tr>
                        <tr>
                            <td>「データに聞く」レンズ</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー] </b>では、ユーザーはレンズを表示することができます。</td>
                            <td>N/A</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。">
                                <b>[上書き]</b> では、ユーザーはレンズを編集することができます。</td>
                        </tr>
                        <tr>
                            <td>仮想接続</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。">
                                <b>[ビュー] </b>では、ユーザーは仮想接続を表示できます。 <p><img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_connect_icon.png" alt="接続アイコン。"><b>[接続]</b>* では、ユーザーは仮想接続を使用してデータに接続できます。</p></td>
                            <td>N/A</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"><b>[上書き] </b>では、ユーザーは仮想接続を編集できます。</td>
                        </tr>
                        <tr>
                            <td>データベース</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー] </b>では、ユーザーはデータベースを表示することができます。</td>
                            <td>N/A</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"><b>[上書き]</b> では、ユーザーはデータベースのメタデータを編集できます。</td>
                        </tr>
                        <tr>
                            <td>テーブル</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー] </b>では、ユーザーはテーブルを表示することができます。</td>
                            <td>N/A</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_save_icon.png" alt="保存アイコン。"><b>[上書き]</b> では、ユーザーはテーブルのメタデータを編集できます。</td>
                        </tr>
                        <tr>
                            <td>コレクション</td>
                            <td>
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_view_icon.png" alt="表示アイコン。"><b>[ビュー]</b> では、ユーザーはコレクションを表示することができます。</td>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>N/A</td>
                        </tr>
                    </tbody>
                </table>

仮想接続の既定のカスタム テンプレートでは、表示は \[許可\] に設定されていますが、接続機能の許可は設定されていません。ユーザーが仮想接続を使用して接続できるように、接続機能を \[許可\] に設定してください。