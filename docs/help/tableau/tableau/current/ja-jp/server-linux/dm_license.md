---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87ba593a13011123524256c9cb1c0fb6a53670085c8e1afd4beb7e385ec613a3
title: データ管理 のライセンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9b8c70ea074b71572814809d62977babd02b2841d2c27adf235c008cb12f39e
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# データ管理 のライセンス

**重要:** 2024 年 9 月 16 日以降、Data Management は独立したアドオン オプションとしては利用できなくなりました。Data Management の機能をご利用いただけるのは、以前に Data Management をご購入いただいた場合、または、次の特定のエディションのライセンスを購入いただいている場合に限られます (Tableau Cloud で利用可能な Tableau Enterprise、Tableau Cloud+、Tableau+ Bundle、あるいは、Tableau Server で利用可能な Tableau Enterprise、Tableau Server+)。

データ管理 には、Tableau Catalog、Tableau Prep Conductor、仮想接続、およびデータ ポリシーが含まれます。以下のエディションに含まれています。

- **Tableau Server:** Enterprise、Server+
- **Tableau Cloud:** Enterprise、Cloud+、Tableau+ Bundle

詳細については、アカウント マネージャー問い合わせるか、Tableau [価格](https://www.tableau.com/ja-jp/pricing/teams-orgs)ページにアクセスしてください。

データ管理 は、ライセンスを認証された Tableau Server 展開でのみ有効にできます。展開には、ライセンスされている本番環境の Tableau Server インストールのほか、本番環境インストールをサポートし、ライセンスされている非本番環境の Tableau Server インストールが含まれています。展開の詳細については、[エンドユーザーライセンス契約に関する文書](http://www.tableau.com/legal/Documentation)を参照してください。

## Tableau Prep Conductor

Enterprise または Server+ ライセンスを購入したら、Tableau Server で Prep Conductor を有効にする必要があります。詳細については、[Tableau Server での Tableau Prep Conductor の有効化および構成](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_config_server_overview.htm)を参照してください。

- データ管理 がライセンス認証され有効になっていると、Tableau Server または Tableau Cloud でフローのスケジュールや監視ができます。
- データ管理 が削除されているか、非アクティブ化されている場合、または データ管理 のライセンスの期限が切れている場合は、フローをスケジュールする機能が無効になります。
- Tableau Server または Tableau Cloud のライセンスがまだアクティブで有効な場合は、Tableau Server REST API を使用してフローをダウンロードできます。詳細については、[「フロー メソッド」](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_flow.htm)を参照してください。

## Tableau Catalog

Enterprise または Server+ ライセンスを購入した後、Tableau Server で Catalog を有効にする必要があります。詳細については、「[Tableau Catalog の有効化](https://help.tableau.com/current/server-linux/ja-jp/dm_catalog_enable.htm)」を参照してください。

データ管理 がライセンス認証され有効になっていると、Tableau Catalog を使用して、データの検出、データ資産の整理、インパクト分析の実施、および Tableau コンテンツで使用されるデータの系列追跡を実行できます。

データ管理 が削除されたり、非アクティブ化されたり、ライセンスが期限切れになっても、情報はサーバーに残ります。このとき、Tableau Catalog 固有の情報は Tableau のメタデータ API を使用してのみアクセスでき、製品には表示されなくなります。すべての新規 Tableau Catalog 情報 (テーブルの説明、データ品質に関する警告、列の説明など) を書き込むための API が無効になります。情報はメタデータ API を使用して引き続き読み取ることができますが、表やデータベースに対するパーミッションを製品で明示的に管理することはできません。詳細については、[「メタデータ API」](https://help.tableau.com/current/api/metadata_api/ja-jp/index.html)を参照してください。

## 仮想接続とデータ ポリシー

Enterprise または Server+ ライセンスを購入すると、仮想接続とデータ ポリシーが Tableau Server で自動的に有効になります。

- データ管理 がライセンス認証され有効になっている場合は、仮想接続を使用して、データへの中心的なアクセス ポイントを提供する共有可能なリソースを作成できます。また、一元的な行レベルのセキュリティを使用して、ユーザーのデータをフィルターできるデータ ポリシーを作成することもできます。
- データ管理 が削除されるか、非アクティブ化されるか、ライセンスが有効期限切れになると、情報はサーバーに残りますが、アクセスすることはできません。
- データ管理 が再度アクティブ化されると、情報はサーバーに復元され、アクセス可能になります。

## データ管理 ライセンスのしくみ

Tableau Server の展開には、購入したライセンスに応じて、ユーザーベースの展開とコアベースの展開があります。

### ユーザーベース

ユーザーベースのライセンス メトリクスでは、Tableau Server を単一の PC またはクラスタ内の複数の PC に展開できます。Tableau Server にアクセスする各ユーザーはライセンスが必要です。管理者はユーザーを追加し、ユーザーにライセンスを発行します。Tableau Server に追加した最初の Creator または Explorer プロダクト キーにより Tableau Server がアクティブ化され、このプロダクト キーがサーバー管理者により使用されます。

データ管理 プロダクト キーを使用すると展開レベルで含まれている機能が有効になり、Tableau Server のライセンスを既に付与されているすべてのユーザーに対して、これらの機能がライセンス認証されます。

### コアベース

コアベースのライセンス メトリクスでは、Tableau Server 内のユーザー アカウントの数は制限されません。代わりに、Tableau Server を実行できる PC コアの最大数がライセンスによって指定されます。

**注:** コア ベースのライセンスを購入して使用する場合は、データ管理 プロダクト キーと Resource Core プロダクト キーの両方を Tableau の展開に適用する必要があります。最初のキーを使用すると、Tableau Server でフローを実行することができますが、Tableau Prep Conductor と 2 番目のキーを使用する場合は、Tableau Prep Conductor のノードにコアが追加されます。すべてのプロダクト キーは、[カスタマー ポータル](http://customer.tableau.com/)より入手可能です。

通常は、すべての PC のコアの合計数が Tableau Server ライセンスによって許可されている合計数を超えないようにする必要があります。Tableau Server の展開で データ管理 プロダクト キーを 有効にする場合、キーには特定の数の Tableau Prep Conductor コアが含まれます。このシナリオでは、すべてのコンピューターのコアの合計数が Tableau Server ライセンスと データ管理 ライセンスによって許可されている合計数を超えないようにする必要があります。

このトピックでは、Tableau Server ライセンスによってライセンスが付与されたコアを Tableau Server コアと呼び、データ管理 によってライセンスが付与されたコアを Tableau Prep Conductor コアと呼びます。

以下は、コアベースのメトリクスでライセンス付与が適用される方法に関連する概念です。

- ノードは、Tableau Server コアと Tableau Prep Conductor コアのうち 1 つのタイプでのみライセンスを受けることができます。
- Tableau Prep Conductor コアは、Tableau Prep Conductor の実行専用のノードで、そのノード上のバックグラウンダーがフロー バックグラウンド ジョブのみを実行するよう設定されている場合に適用されます。この場合、このノードの合計コア数は、データ管理 ライセンスによって許可されるコアの数を超えることができません。このノードで Tableau Prep Conductor、バックグラウンダー、データ エンジン以外のライセンス プロセスが有効になっている場合、このノードには Tableau Server コア ライセンスが必要です。
- 前述のとおり、バックグラウンダー ノード ロールはノードで使用されるライセンスにも影響します。たとえば、バックグラウンダー ノード ロールがすべてのタイプのジョブを実行するように設定されている場合 (これが既定値です)、このノードは Tableau Server コアによってライセンスを付与されます。ノードの役割の詳細については、[「Tableau Server でのノードの役割」](https://help.tableau.com/current/server/ja-jp/server_node_roles.htm)を参照してください。
    
    ノードがライセンスを付与される方法を理解するには、次の表と決定フローを参照してください。
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>ノードの状態</b></td><td><b>ノード上のコアのカウント対象</b></td><td><b>ノードのライセンス付与の方式</b></td></tr><tr><td><p>次のプロセスのいずれかが有効:</p><ul><li>アプリケーション サーバー</li><li>バックグラウンダー (ノード ロールはすべてのジョブを実行するように設定)</li><li>ファイル ストア</li><li>データ サーバー</li><li>VizQL Server</li></ul></td><td>Tableau Server コアの合計数。</td><td>Tableau Server コア。</td></tr><tr><td><p>次のプロセスだけが有効:</p><ul><li>Tableau Prep Conductor</li><li>バックグラウンダー (ノード ロールはフローのみを実行するように設定)</li><li>データ エンジン</li></ul></td><td><p><span class="mc-variable Variables.DM_sku variable">データ管理</span> を通じて購入した Tableau Prep Core の総数。</p><p class="note"><b>注:</b> Tableau Prep Conductor コアは使用できないが Tableau Server コアは使用できる場合は、Tableau Server コアが使用されます。</p></td><td><p><span class="mc-variable Variables.DM_sku variable">データ管理</span> に含まれる Tableau Prep Cores。</p><p class="note"><b>注:</b> Tableau Prep Conductor コアは使用できないが Tableau Server コアは使用できる場合は、Tableau Server コアが使用されます。</p></td></tr></tbody></table>

![ライセンス発行の決定フロー](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_conductor_licensing_flow_chart.png)

ライセンス プロセスの詳細については、[「Tableau Server プロセス」](https://help.tableau.com/current/server/ja-jp/processes.htm)を参照してください。

Tableau Server のライセンス発行の詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm)を参照してください。