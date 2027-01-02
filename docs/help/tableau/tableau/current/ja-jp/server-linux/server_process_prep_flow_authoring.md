---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5360a220a3d0af51020185dc4e48d24d8682b7a3d6e01e10ae35a352932c5e4d
title: Tableau Prep フロー作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a1b87a2cc6414e7a78fc86a6d49e6d0a8a6f823e023f4facea6305ff567b65d
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep フロー作成

Tableau Prep フロー作成プロセスは、ブラウザーでのインタラクティブな Prep フロー エクスペリエンスを提供します。ユーザーはこのプロセスを使用して、Tableau Server でフローを作成および操作して、データのクリーニングと準備を行うことができます。詳細については、[Web 上でのフローの作成と操作](https://help.tableau.com/current/server-linux/ja-jp/web_author_flows.htm)を参照してください。この機能は、バージョン 2020.4 で追加されました。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                    Tableau Prep Flow Authoring 
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                Tableau Prep Flow Authoring のステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                Tableau Prep Flow Authoring プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

Tableau Prep フロー作成は、既定で有効になっています。次のコンポーネントを使用します。

- **Tableau Prep Minerva Service**: データソースのクエリを実行するために、Tableau Prep フロー作成で使用されます。既定では、Tableau Prep フロー作成が有効になっているノードで自動的に有効になります。
- **データ エンジン**: データ エンジンで、データ抽出を作成し、クエリを処理します。既定では、Tableau Prep フロー作成が有効になっているノードで自動的に有効になります。
- **ゲートウェイ**: ゲートウェイ プロセスは、ブラウザー、Tableau Desktop、その他のクライアントから Tableau Server へのすべての要求を処理します。既定では、Tableau Prep フロー作成が有効になっているノードで自動的に有効になります。

## パフォーマンスと規模に関する推奨事項

Tableau Prep フロー作成は CPU と RAM を大量に使用する可能性があります。サーバーを監視し、フロー作成を別個のノードに分離するか、サーバー リソースを追加して、必要に応じて展開を調整することをお勧めします。

### 別個のノードへのフロー作成の分離

Tableau Prep フロー作成を別個のノードで実行すると、フロー作成ワークフローが他の Tableau ワークロードから分離されます。多数の抽出更新と Viz の編集および表示が行われるビジー状態のサーバーがあり、このワークロードに中断を発生させないようにする場合は、Prep フロー作成を専用のサーバー ノードに分離することをお勧めします。つまり、すべてのフロー編集は専用ノードに転送されます。詳細については、「[ノードの構成](https://help.tableau.com/current/server-linux/ja-jp/config_nodes.htm)」を参照してください。

**注:** Prep の Web 作成では、アプリケーション サーバー (VizPortal)、PostgreSQL リポジトリ、キャッシュ サーバー、Hyper などの共有サービスを使用します。これらのサービスがすでに容量に達している場合は、Prep の Web 作成でさらに負荷が発生するため、追加リソースも必要になる場合があります。Prep Web Authoring が機能するには、設定されている最も番号の小さいノードでキャッシュ サーバーが実行されている必要があります。たとえば、キャッシュ サーバーがノード 2、3、4 に設定されていても、ノード 2 上ではダウンしている場合、Prep Web Authoring は機能しません。詳細については、ナレッジベースの[「キャッシュ サーバーが最小番号のノードで実行されていない」](https://help.salesforce.com/s/articleView?id=003962421&type=1)を参照してください。

Tableau Server をマルチノード クラスタで実行している場合は、1 つまたは複数のノードをバックグラウンダー専用にすることができます。バックグラウンダー プロセスを使用すると、Tableau Prep Conductor などのバックグラウンド ワークロードを、Prep のフロー作成や VizQL Server などのすべてのインタラクティブ ワークロードから分離できます。詳細については、「[Tableau Server バックグラウンダー プロセス](https://help.tableau.com/current/server-linux/ja-jp/server_process_backgrounder.htm)」と「[ノード ロールによるワークロード管理](https://help.tableau.com/current/server-linux/ja-jp/server_node_roles.htm)」を参照してください。

コアベースおよびユーザベースの展開では、最適なパフォーマンスを得るために、少なくとも 1 つのノードをフロー専用にすることを強くお勧めしますフローはライセンスが付与された任意の Server コアで実行できますが、追加のリソース コアを購入する場合は、Tableau Prep Conductor のみを実行し、更新または VizQL プロセスの抽出は行わないでください。

### リソースの追加

リソースがさらに必要な場合は、サーバー環境にさらにノードを追加することができます。ノードを計画する際に、いくつかの要因が、割り当てる必要があるハードウェアの追加に関する決定に影響を与える場合があります。

 ノードを計画する際に考慮すべき主な事項は次のとおりです。

- ピーク時に予想される同時ユーザー数または同時セッション数。ユーザーごとの同時セッション数は、TSM オプション `maestro.sessionmanagement.maxConcurrentSessionPerUser` を使用して設定できます。詳細については、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。
- フローに含まれるデータ入力ノードの平均数とそのデータ量。最大行サンプリング制限は、TSM オプション `maestro.app_settings.sampling_max_row_limit` を使用して設定できます。詳細については、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。
- 作成されるフローの複雑さとノードの数。結合、ユニオン、集計、ピボットなどのノード タイプでは、通常、より多くのリソースが必要になります。

### 追加ライセンス

ノードの構成には、データ管理 と Advanced Management の追加ライセンスが必要です。

<table style="width: 100%;">
                    <colgroup><col style="width: 206px;">
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>オファリング</th>
                            <th>次の操作を実行できます。</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span>
                            </td>
                            <td>
                                <p>フローのみを実行するようにノードを構成するか、フロー以外のすべてのジョブを実行するようにノードを構成します。Tableau Prep Conductor がノードで実行されている必要があります。</p>
                                <p><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスには、フローのスケジュール設定と追跡が可能な Tableau Prep Conductor が含まれています。このライセンスは、ロールベースまたはコアベースの単一の Tableau Server 展開に使用できます。</p>
                                <p>Creator は、サーバー上で直接フローを作成および編集するために <span class="mc-variable Variables.DM_sku variable">データ管理</span> を使用する必要はありません。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span>
                            </td>
                            <td>ノード ルールを使用して、さまざまなタイプのワークロードを処理する場所を構成します。たとえば、あるノードでフローを実行し、別のノードでサブスクリプションとアラートを実行できます。</td>
                        </tr>
                    </tbody>
                </table>

## トポロジと構成

Tableau Prep フロー作成の可用性を高めるには、Tableau Prep フロー作成を有効にするときに、その 2 つのインスタンスをノードで構成します。

2 ノード構成の例を次に示します。

![2 ノード構成の例](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_flow_authoring_config2.png)

2 ノード構成のステータス ページの例を次に示します。

![2 ノード構成のステータスの例](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_flow_authoring_status2.png)

4 ノード構成の例を次に示します。

![2 ノード構成の例](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_flow_authoring_config4.png)

4 ノード構成のステータス ページの例を次に示します。

![2 ノード構成のステータスの例](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_flow_authoring_status4.png)