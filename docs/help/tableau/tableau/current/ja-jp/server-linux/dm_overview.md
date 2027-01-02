---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b366d49c08f4759ee338aba347846390f512c09bf69166ff89c92ac9b51a6ae6
title: データ管理 について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cfbca870433194525b7e2a138093c9ebe9ff1cc99867b7dbe8a14449a0ce616
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# データ管理 について

**重要:** 2024 年 9 月 16 日以降、Data Management は独立したアドオン オプションとしては利用できなくなりました。Data Management の機能をご利用いただけるのは、以前に Data Management をご購入いただいた場合、または、次の特定のエディションのライセンスを購入いただいている場合に限られます (Tableau Cloud で利用可能な Tableau Enterprise、Tableau Cloud+、Tableau+ Bundle、あるいは、Tableau Server で利用可能な Tableau Enterprise、Tableau Server+)。

データ管理 は、お客様が Tableau Server または Tableau Cloud 環境で Tableau コンテンツやデータ アセットを管理する際に役立つ機能のコレクションです。

Tableau Server 2019.1 および Tableau Cloud 2019.3 以降では、Tableau Prep Conductor を使用してフローをスケジュールおよび監視できます。

Tableau 2019.3 より、データ管理 に Tableau Catalog が追加され、データ管理領域でさまざまな追加機能を使用できるようになりました。Tableau Catalog を使用すると、データの検出、データ アセットのキュレーション、データ品質の伝達、インパクト分析の実施、および Tableau コンテンツで使用されるデータ系列の追跡を実行できます。

Tableau 2021.4 より、データ管理 にガバナンス機能とセキュリティ機能 (仮想接続とデータ ポリシー) が追加されました。仮想接続エディターを使用して、以下を作成できます。

- 共有可能なデータへの中央アクセス ポイントを提供する仮想接続
- 接続レベルで行レベルのセキュリティを適用するデータ ポリシー

## データ管理 の機能

次の表に、Tableau Catalog、Tableau Prep Conductor、仮想接続、データ ポリシーを含む データ管理 の機能を示します。

### Tableau Catalog

<table style="width: 100%;" class="table--plain">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 50%;">
                    </colgroup><thead>
                        <tr>
                            <th><strong>機能</strong>
                            </th>
                            <th colspan="2">説明</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/ja-jp/dm_perms_assets.htm#perms" class="xref">メタデータに対するパーミッション</a>
                            </td>
                            <td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> では、パーミッションを設定することで、外部資産を表示および管理できるユーザーや、系列を通じて表示されるメタデータを制御できます。</td>
                        </tr>
                        <tr>
                            <td>接続エクスペリエンスの拡張 - データ検出</td>
                            <td colspan="2">Web または <a href="https://help.tableau.com/current/pro/desktop/ja-jp/examples_tableauserver.htm" target="_blank">Tableau Desktop</a> のいずれかで作成するかにかかわらず、<a href="https://help.tableau.com/current/server/ja-jp/creator_connect.htm" target="_blank">Tableau Server</a> または <a href="https://help.tableau.com/current/online/ja-jp/creator_connect.htm" target="_blank">Tableau Cloud</a> サイト上のパブリッシュ済みのデータ ソースやワークブックで使用される特定のデータベースと表を検索し、それらに接続できるようになりました。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/search.htm">拡張検索</a>
                            </td>
                            <td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> では、検索を拡張して、列、データベース、およびテーブルに基づいて結果が表示されるようになりました。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/tags.htm" target="_blank">外部アセットのタグ付け</a>
                            </td>
                            <td colspan="2">Tableau Server および Tableau Cloud のアイテムをタグで分類すると、ユーザーは外部アセット (データベース、ファイル、テーブル、および列) をフィルターできます。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/datasource_certified.htm" target="_blank">データベースと表の認証</a>
                            </td>
                            <td colspan="2">データベースと表の認証を行うと、設定した基準を満たす信頼できるデータをユーザーが見つけやすくなります。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/dm_dqw.htm">データ品質に関する警告の設定</a>
                            </td>
                            <td colspan="2">警告を設定し、古いデータや廃止データなどデータ品質の問題に関してユーザーにアラートを出すことができます。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/dm_lineage.htm" target="_blank">系列と影響分析</a>
                            </td>
                            <td colspan="2">系列ツールは、データのソースをトレースします。お使いのデータに対する変更の影響を分析したり、影響を受ける可能性のあるユーザーを特定したり、データ関連の更新について、ワークブック、データ ソース、フローの <a href="https://help.tableau.com/current/server/ja-jp/dm_lineage.htm#email" target="_blank">所有者にメール</a> を送ったり、あるいはデータベースや表の連絡先に電子メールを送信したりできます。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">データの詳細</a>
                            </td>
                            <td colspan="2">使用するデータに関する情報を表示することで、ユーザーがパブリッシュされたビジュアライゼーションを理解しやすくします。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/qs_content_page.htm#add-or-edit-descriptions">資産に説明を追加する</a>
                            </td>
                            <td colspan="2">データベース、表、および列に説明を追加することで、ユーザーが探しているデータを見つけやすくします。</td>
                        </tr>
                        <tr>
                            <td rowspan="3">開発者向けリソース</td>
                            <td><a href="https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_metadata.htm" target="_blank">Tableau REST API のメタデータ メソッド</a>
                            </td>
                            <td>外部アセットをプログラムによって追加、更新、削除し、Tableau コンテンツや説明などの外部アセットにメタデータを追加します。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/api/metadata_api/ja-jp/index.html" target="_blank">Tableau メタデータ API</a>
                            </td>
                            <td>
                                <p>Tableau Server または Tableau Cloud にパブリッシュされたコンテンツからメタデータに対するクエリをプログラムによって実行できます。Tableau Server REST API で <a href="https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_metadata.htm" target="_blank">「メタデータ メソッド」</a> を使用して、特定のメタデータをプログラムで更新します。</p>
                                <p>(注: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ではメタデータ API にアクセスするには <span class="mc-variable Variables.DM_sku variable">データ管理</span> が必要ですが、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> には必要ありません。この要件は Tableau Cloud の 2026 年 10 月リリースから適用されています。その時点で <span class="mc-variable Variables.DM_sku variable">データ管理</span> なしでメタデータ API を使用していた場合は、2027 年 6 月まで引き続き使用できます)。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/api/metadata_api/ja-jp/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a>
                            </td>
                            <td>
                                <p>GraphiQL と呼ばれるインタラクティブなブラウザー内ツールを使用して、メタデータ API スキーマに対するクエリを調査およびテストします。</p>
                                <p>(注: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> では GraphiQL にアクセスするには <span class="mc-variable Variables.DM_sku variable">データ管理</span> が必要ですが、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> では必要ありません。この要件は Tableau Cloud の 2026 年 10 月リリースから適用されています。その時点で <span class="mc-variable Variables.DM_sku variable">データ管理</span> なしでメタデータ API を使用していた場合は、2027 年 6 月まで引き続き使用できます)。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Tableau Prep Conductor

 
| 機能 | 説明 |
| --- | --- |
| [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/prep_conductor_online_schedule_flow_task.htm) または [Tableau Server](https://help.tableau.com/current/server/ja-jp/prep_conductor_schedule_flow_task.htm) のヘルプでフロー タスクをスケジュールします。 | スケジュールされたフロー タスクを作成して、特定の時間または定期的にフローを実行できます。 |
| [フローの正常性とパフォーマンスの監視](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_monitor_flow.htm) | フローが失敗したらサイトまたはサーバー レベルでメール通知を設定し、中断されたフロー タスクを表示して再開し、エラーとアラートを表示します。 |
| [フローの管理ビュー](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_admin_views.htm) | 管理ビューを使用して、フロー、パフォーマンス履歴、およびサーバー レベルまたはサイト レベルで使用されるディスク空き容量に関連するアクティビティを監視します。 |
| Tableau REST API - [フロー メソッド](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_flow.htm) | プログラムによってフローをスケジュールします。 |

### 仮想接続とデータ ポリシー

 
| 機能 | 説明 |
| --- | --- |
| [仮想接続の作成](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_create_conn.htm) | キュレートされたデータへの共有可能かつ再利用可能な接続を作成できる Tableau コンテンツ タイプ |
| [行レベルのセキュリティに使用するデータ ポリシーの作成](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_create_rlspolicy.htm) | 仮想接続エディターを使用して、接続レベルのデータに行レベルのセキュリティを適用するポリシー条件を含むデータ ポリシーを作成します。 |
| [\[ユーザーとしてプレビュー\] を使用して、行レベルのセキュリティをテストする](dm_vconn_test_preview.htm) | \[ユーザーとしてプレビュー\] を使用して、データ ポリシーをテストし、ユーザーが自分のデータのみを表示できることを確認します。 |
| [仮想接続の抽出更新のスケジュールを設定する](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_extract.htm) | 接続内のテーブルの抽出更新スケジュールを作成し、その仮想接続を使用するコンテンツのデータが最新であることを確認します。 |

## このセクションの他の記事