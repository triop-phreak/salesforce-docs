---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f6a7d9d3d241fec44a939a8731fadf916731982fdfc854e0407b87ddae82cec
title: Tableau Cloud Manager が管理する容量
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db96cba3e61155717bac46a6493fd153770e90008607376bc9d6ce13077604d2
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud Manager が管理する容量

キャパシティ管理は、Tableau Cloud Manager (TCM) の \[キャパシティ\] ページにある機能のコレクションです。TCM の容量管理を使用すると、Cloud 管理者は、テナントのサイト全体のリソース分散について詳細に可視化し、制御できます。

![TCM の \[キャパシティ\] ページの画像。](Img/tcm_ccm_homepage.png)

2026 年 5 月 (Tableau 2026.1) 以降、容量はサイトの固定上限と、テナント レベルで構成可能なサイト上限の組み合わせになります。特定の機能は、クラウド制限と呼ばれるテナントレベルの制限に統合され、容量の共有プールを形成します。クラウド管理者は、このプールから、容量を最も必要としているサイトに容量を割り当てることができます。

TCM では、次の容量タイプを管理できます。

- [抽出の並列処理](#extracts)
- [抽出 API](#extract_apis)
- [サブスクリプションの並列処理](#subscriptions)
- [API のパブリッシュ](#publish_apis)
- [フローの同時実行数](#flows)
- [VizQL Data Service API](#vds_apis)
- [ビジュアライゼーション](#visualizations) (容量ベースのモデルでライセンスされている場合)
- [Pulse ダイジェスト](#pulse_digests) (容量ベースのモデルでライセンスされている場合)

**注:**

- TCM で管理できる容量の種類は、インフラストラクチャの進化に伴って変更される可能性があります。
- 容量は、Tableau Cloud エディション、Creator ライセンス数によって増やすことができます。または、Viewer の容量ベースのライセンス モデルを有効にすることでも増やすことができます。

このトピックでは、TCM を使用してテナント上のサイト全体に割り当てることができる、構成可能なテナント レベルの容量について説明します。制限が固定されている容量、それらの制限の最適化、トラブルシューティングのヒントについては、[サイトで設定された容量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm)を参照してください。

### TCM での容量管理のメリット

TCM での容量管理には、次の利点があります。

- **使用状況を事前に把握する。**テナントレベルおよびサイトの容量制限を参照してください。消費量に関するデータとハイライトを使用して、サイトが制限に近づいている場合、または制限に達した場合にタイムリーなアクションを実行し、ユーザーへの影響を軽減します。
- **リソースを再分配できる柔軟性。**使用量とビジネス ニーズに基づいて、テナントレベルの容量をサイト間で移動します。
- **一元管理。**TCM でテナント レベルの割り当てを管理します。容量の表示または調整を行うために、特定のサイトのサイト管理者である必要はありません。
- **成長をサポート。**新しいサイト、季節的な急増、その他需要の高い期間に備えて、容量を確保します。

## TCM のキャパシティ

\[容量\] ページには、3 つの情報カテゴリが表示されます。

- **クラウドの制限:** クラウドの制限とは、テナント上のサイト容量のプールです。容量の値は、利用可能な最大容量を表します。
- **サイトの既定の制限:** サイトの既定の制限は、すべての新しいサイトと、制限がカスタマイズされていないサイトに割り当てられる容量です。
- **リソースの割り当てと使用量:** テナント上のサイト間でリソースの割り当てと消費量を監視するためのダッシュボード。消費量は、容量の種類に応じて並列処理の使用量またはレート制限の使用量で表され、制限が特定のしきい値に達すると視覚的なインジケーターで強調表示されます。詳細については、[Tableau Cloud Manager の容量メトリクス](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_metrics.htm)を参照してください。

**注:** TCM のレート制限された使用容量は、日次ベースで測定される Pulse ダイジェスト (利用可能な場合) を除き、1 時間ごとに測定されます。

### 抽出の並列処理

テナントには、抽出更新ジョブ用に指定された容量が用意されています。抽出能力とは、テナント上のサイトが一度に実行できる同時抽出更新ジョブの数です。

待機時間 (ジョブが開始されるまでの時間) は、利用可能なシステム リソースに応じて、スケジュールされた開始時刻から 15 分以内にジョブが開始されるように調整されます。

抽出容量に加算されるジョブには、次のようなものがあります。

- スケジュールされた更新
- 手動更新
- 抽出の作成
- データの増分追加など、更新をトリガーする特定のコマンドラインまたは API 呼び出し

抽出更新ジョブの実行時間とメモリ サイズの制限については、[抽出 - 日次、ランタイム、メモリの使用量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#extracts)を参照してください。

**注:** Tableau Bridge での埋め込み抽出と仮想接続の更新は、サイトの抽出の同時実行容量に影響します。Tableau Bridge の影響を受ける容量タイプの詳細については、「[Bridge サイト容量](https://help.tableau.com/current/online/ja-jp/to_bridge_site_capacity.htm)」を参照してください

### 抽出 API

テナントには、抽出更新 API 呼び出し用に指定された容量が付属しています。抽出 API の容量とは、1 つのサイトで 1 時間あたりに実行できる呼び出しの数です。

抽出 API 容量としてカウントされる呼び出しは、次のとおりです。

- **Tableau REST API:**[抽出更新タスクの実行](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task)、[データ ソースを今すぐ更新](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now)、および[ワークブックを今すぐ更新](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/ja-jp/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Tableau Client (Python) ライブラリ](https://tableau.github.io/server-client-python/docs/)**:** 抽出更新ジョブを開始するための呼び出し

**注:** API またはコマンド ラインの呼び出しの数が上記の容量を超えると、次のいずれかのエラーが表示されます。_Unknown 429_ or _ApiCallError: 429000: Too Many Requests (不明 429 または ApiCallError: 42900:　要求が多すぎます) – Too many requests for <job type> ‘api.rest.refresh\_extracts’<job type> (‘api.rest.refresh\_extracts’ に対する要求が多すぎます)。146 秒後に再試行してください_。

### サブスクリプションの並列処理

テナントには、サブスクリプション ジョブ用に割り当てられた容量が設定されています。サブスクリプションの容量とは、サイトで一度に実行できる同時サブスクリプション ジョブの数です。

待機時間 (ジョブが開始されるまでの時間) は、利用可能なシステム リソースに応じて、スケジュールされた開始時刻から 15 分以内にジョブが開始されるように調整されます。

サブスクリプションの容量としてカウントされるジョブには、Tableau Cloud で直接作成されたサブスクリプションからのメールの生成や、メール サブスクリプションを生成する API 呼び出しが含まれます。

サブスクリプション ジョブの実行時間とメール サイズの制限については、[サブスクリプション: ランタイムとメール サイズ](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#subscriptions)を参照してください。

### API のパブリッシュ

テナントには、パブリッシュおよび更新ジョブを開始するためのパブリッシュ API 呼び出しの容量が指定されています。

パブリッシュ API 容量としてカウントされる呼び出しには、次のようなものがあります。

- **Tableau REST API:**[ワークブックのパブリッシュ](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref.htm#publish_workbook)、[データ ソースのパブリッシュ](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref.htm#publish_data_source)、[ワークブックの更新](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref.htm#update_workbook)、[データ ソースの更新](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref.htm#update_data_source)、[Tableau Prep フローの実行](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_flow.htm)
- **tabcmd:**[パブリッシュ](https://help.tableau.com/current/online/en-us/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Tableau クライアント (Python) ライブラリ](https://tableau.github.io/server-client-python/docs/): ワークブックとデータソースのパブリッシュまたは更新ジョブを開始する呼び出し

### フローの同時実行数

フローの容量はリソース ブロック単位で測定されます。各リソースブロックは、一度に実行できる同時フロー ジョブの数を表します。

サイトの既定の容量は 1 つの同時フロー ジョブであり、これは 1 つのリソース ブロックがある場合と同じです。

待機時間 (ジョブが開始されるまでの時間) は、利用可能なシステム リソースに応じて、スケジュールされた開始時刻から 15 分以内にジョブが開始されるように調整されます。

**注:**

- TCM の容量管理には、並列処理の使用量と構成可能な制限の両方が表示されます。フロー並列処理の使用量の容量には、サイト上の_すべての_フロー ジョブ (サイトの既定のリソース ブロックとテナント用に購入したリソース ブロックの両方) が含まれます。ただし、追加のフロー並列処理制限には、購入したリソース ブロックとサイト間で移動できる容量のみが含まれます。
- サイトの既定のリソース ブロックは、TCM のサイト間で表示または移動できません。

ユーザー リクエスト レート、フロー ジョブの実行時間、メモリ使用量の制限については、[フロー - ユーザー リクエスト、日次、ランタイム、メモリ使用量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#flows)を参照してください。

### VizQL Data Service API

テナントには、[VizQL データ サービス (VDS) API](https://help.tableau.com/current/api/vizql-data-service/ja-jp/index.html) の呼び出し用に所定の容量が設定されています。VDS API のキャパシティは、1 時間あたりにサイトで実行できる VDS API 呼び出しの数です。

**注:**

- 組織が使用量ベースのライセンス (UBL) を使用している場合、この容量は TCM に表示されません。これは、アカウントが構成可能な容量制限ではなく、使用量によって管理されるためです。
- 所属する組織で容量ベースのライセンスを使用している場合、VDS API の容量はビジュアライゼーションの容量によって決定されます。

### ビジュアライゼーション

容量ベースのライセンス モデルで利用できる TCM のビジュアライゼーション容量は、テナント全体で 1 時間あたりにサイトで実行できる要求の数です。これには、ダッシュボードとビューの読み込み、ビュー データの更新、[VizQL データ サービス (VDS) API](https://help.tableau.com/current/api/vizql-data-service/ja-jp/index.html) の呼び出し、Pulse メトリクスの探索、[Pulse API](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_pulse.htm) の呼び出しなどが含まれます。

**注:**

- 容量ベースのライセンス モデルでは、サイト全体でテナント共通の柔軟なリクエスト プールが提供されますが、各ユーザーは引き続き 1 時間あたり 600 件のリクエストという制限の対象となります。ユーザー リクエストのレートはサイト レベルで固定されており、TCM では設定できません。
- 容量ベースのライセンス モデルが有効になっていない場合、ビジュアライゼーションの容量はサイト レベルで固定されており、TCM では設定できません。詳細については、[ビジュアライゼーション - タイムアウト、リクエスト レート、メモリ使用量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#visualizations)を参照してください。
- 容量ベースのライセンス モデルが有効になっていない場合、VDS API のキャパシティはスタンドアロンのキャパシティ タイプとして追跡されます。詳細については、[VizQL Data Service API](#vds_apis)を参照してください。

### Pulse ダイジェスト

容量ベースのライセンス モデルで利用可能な TCM の Pulse ダイジェスト容量は、24 時間にサイトで生成および送信できる、スケジュールされたダイジェストの数です。

**注:** ロールベースの使用モデルでは、Pulse ダイジェストに容量制限はありません。

## キャパシティの管理

下のドロップダウン矢印ボタンをクリックして各セクションを展開します。

### 容量管理によってもたらされる変更

ドロップダウン矢印ボタンをクリックしてセクションを展開し、TCM のキャパシティ マネジメントによってもたらされた変更を確認します。

#### サイト割り当ての変更

容量管理が導入される前は、サイトには固定の容量制限がありました。

2026 年 5 月 (Tableau 2026.1) 以降、特定の容量制限がテナントレベルの制限 (クラウド制限とも呼ばれる) に統合されます。これにより、クラウド管理者はテナント上のサイト間で容量を割り当てたり、既存または新しいサイトで必要になるまで容量を保持したりする柔軟性が得られます。

#### 抽出の並列処理の変更

容量管理が導入される前は、Advanced Management アドオンを使用しているサイト、または Tableau+ や Enterprise エディションでライセンスされているサイトでは、同時抽出更新数が 25 に設定されていました。

2026 年 5 月 (Tableau 2026.1) 以降、すべての新しいサイトは、既定で 10 個の同時抽出更新の制限付きでプロビジョニングされます。Cloud 管理者は、このデフォルトを変更できます。

#### フローの同時実行数の変更

容量管理が導入される前は、フロー リソース ブロックはサイトに自動的にプロビジョニングされていました。

2026 年 5 月 (Tableau 2026.1) より、フロー リソース ブロックはテナント レベルで割り当てられます。Cloud 管理者は、購入したリソース ブロックを必要なサイトに割り当てることができます。

**注:**

- \[容量\] ページでは、購入したリソース ブロックの上限のみを構成できます。
- 各サイトは、テナント上の他のサイトに移動できないリソース ブロックを 1 つ受け取ります。

#### ライセンス モデルの追加

Tableau Cloud の容量を増やすには、2026 年 7 月 (Tableau 2026.2) に導入された容量ベースのライセンス モデルを有効にします。容量ベースのライセンス モデルである「容量ベースの Viewer ブロック」は、抽出、抽出 API、パブリッシュ API、サブスクリプションの各容量タイプについて、エディションに既定で設定されている容量に取って代わります。新しいモデルでは、スケジュールされた Pulse ダイジェストと追加のビジュアライゼーションの容量も利用できます。

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                                <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                                <col class="TableStyle-Basic-Border-Column-Column1">
                                <col class="TableStyle-Basic-Border-Column-Column1">
                                </colgroup><tbody>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">容量のタイプ</td>
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用量ベース</td>
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">容量ベース</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            <p><b>Standard:</b> テナントあたり最大 15 件の同時ジョブ</p>
                                            <p><b>Enterprise:</b> テナントあたり最大 25 件の同時ジョブと、Creator ライセンス 10 個につき 1 件の追加ジョブ</p>
                                            <p><b>Cloud+、Tableau+: </b>テナントあたり最大 50 ジョブ、および 5 つの Creator ライセンスごとに 1 ジョブ追加</p>
                                        </td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">テナントあたり 15 件の同時ジョブ</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出 API</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            <p><b>Standard:</b> 1 時間に 120 コール</p>
                                            <p><b>Enterprise:</b> テナントあたり 1 時間に 240 コール、および 1 つの Creator ライセンスごとに 1 コール追加</p>
                                            <p><b>Cloud+、Tableau+:</b> テナントあたり 1 時間に 480 コール、および 1 つの Creator ライセンスごとに 2 コール追加</p>
                                        </td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">テナントあたり 1 時間に 1,000 コール</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">フロー</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            <p><b>Standard:</b> サイトあたり 1 つのリソース ブロック</p>
                                            <p><b>Enterprise、Cloud+、Tableau+:</b> テナントごとに購入されるリソース ブロックによって異なります</p>
                                        </td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">N/A</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API のパブリッシュ</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            <p><b>Standard:</b> テナントあたり 1 時間に 800 コール</p>
                                            <p><b>Enterprise:</b> テナントあたり 1 時間に 1,200 コール、および 2 つの Creator ライセンスごとに 1 コール追加</p>
                                            <p><b>Cloud+、Tableau+:</b> テナントあたり 1 時間に 2,400 コール、および 1 つの Creator ライセンスごとに 1 コール追加</p>
                                        </td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">テナントあたり 1 時間に 1,000 コール</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulse ダイジェスト</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N/A</td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">テナントあたり 1 日に 1,000 コール</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">サブスクリプション</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            <p><b>Standard:</b>&nbsp;テナントあたり最大 20 件の同時ジョブ</p>
                                            <p><b>Enterprise:</b> テナントあたり最大 25 件の同時ジョブ、および 10 個の Creator ライセンスごとに 1 ジョブ追加</p>
                                            <p><b>Cloud+, Tableau+: </b>テナントあたり最大 50 件の同時ジョブ、および 5 個の Creator ライセンスごとに 1 ジョブ追加</p>
                                        </td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">テナントあたり 25 件の同時ジョブ</td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジュアライゼーション</td>
                                        <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            <p>サイトあたりユーザーごとに 1 時間に最大 600 コール</p>
                                        </td>
                                        <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            <p>サイトあたりユーザーごとに最大 600 コール</p>
                                            <p>テナントあたり 1 時間に 300 コール</p>
                                        </td>
                                    </tr>
                                    <tr class="TableStyle-Basic-Border-Body-Body1">
                                        <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">VizQL Data Service API</td>
                                        <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">テナントあたり 1 時間につき 1 Creator ライセンスごとに 100 コール</td>
                                        <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">N/A</td>
                                    </tr>
                                </tbody>
                            </table>

### よくある質問 (FAQ)

ドロップダウン矢印をクリックしてセクションを展開すると、容量管理に関するよくあるご質問が表示されます。

#### サイトの制限は現在もありますか?

はい、\[容量\] ページに表示される容量はテナント レベルで管理されます。つまり、サイトの制限が、テナントで利用できる容量を超えることはありません。\[容量\] ページに表示されない容量は、引き続きサイト固有の容量であるため、テナント上の他のサイトに再割り当てすることはできません。

#### どの容量を管理できますか?

TCM では、次のキャパシティを管理できます。

- 抽出の並列処理
- サブスクリプションの並列処理
- 抽出 API の呼び出し数
- フローの同時実行数
- パブリッシュ API の呼び出し数
- VizQL データサービスの呼び出し
- ビジュアライゼーション (容量ベースのモデルでライセンスされている場合)
- Pulse ダイジェスト (容量ベースのモデルでライセンスされている場合)

#### \[容量\] ページでできることは何ですか?

- テナントで許容される容量を確認します。
- テナント上のサイトに割り当てられた容量を確認します
- テナント上のサイト間における制限の管理と再割り当て
- テナント全体のサイトにおける容量の使用状況に関する分析情報と推奨事項にアクセスします。

#### 自分がサイト管理者ではないサイトに容量を割り当てることはできますか?

はい、容量の割り当ては Tableau Cloud Manager (TCM) のテナント レベルで処理されます。特定のサイトのサイト管理者であるかどうかに関係なく、テナント上のすべてのサイトで容量を表示して割り当てるには、クラウド管理者である必要があります。

#### 制限はどのように決定されますか?

許容量は、Tableau のエディションと Creator ライセンス数に基づいて計算されます。2026 年 7 月以降は、容量ベースのライセンス モデルに基づいてキャパシティ許容量を計算することもできます。

#### 新しいサイトを作成するための十分な容量がない場合はどうなりますか?

定義した既定のサイト制限では新しいサイトを作成するのに十分な容量がない場合、サイトは Tableau で定義されている最小容量制限で作成されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量のタイプ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>最小容量の制限</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出の並列処理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サブスクリプションの並列処理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API のパブリッシュ&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フローの同時実行数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Data Service API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジュアライゼーション (容量ベースのモデルでライセンスされている場合)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse ダイジェスト (容量ベースのモデルでライセンスされている場合)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

テナントに最小容量が不足している場合は、サイト作成エラーが表示されます。詳細については、以下の[容量管理のトラブルシューティング](#troubleshoot)セクションを参照してください。

#### ビジュアライゼーションのキャパシティを超えた場合はどうなりますか?

サイトがビジュアリゼーションの容量を超えると、使用量が警告およびクリティカルのしきい値を超えたことが TCM のインジケーターで通知されます。

さらに、すべての Cloud 管理者は、特定のしきい値に達すると、制限を知らせるメール通知を受け取ります。各サイトで設定されたしきい値の上限に達するごとに、1 時間あたり最大 1 件のメールが届きます。

インジケーターとメール通知はどちらも、容量がどの程度超過したかを事前に把握できるように設計されています。これらの通知は、サイトの継続性とユーザー アクセスを維持しながら、クラウド管理者が使用量の多い傾向を監視できるように設計されています。

### サイト制限のカスタマイズ

テナントの各サイトには、容量制限が割り当てられます。各サイトの容量ニーズに基づいて、容量の上限を再割り当てまたは変更できます。

1. [Tableau Cloud Manager](https://cloudmanager.tableau.com/) に Cloud 管理者としてサインインします。
2. 左側のナビゲーション ペインで \[容量\] ページに移動します。
3. \[容量\] ページで \[サイト制限のカスタマイズ\] ボタンをクリックします。
4. 特定のサイトの容量タイプで、新しい容量制限を入力するか、上矢印または下矢印をクリックして容量制限を調整します。
    
    **注：** 入力する値は、その特定の容量タイプで利用可能な制限を超えることはできません。

![TCM の \[容量\] ページにある \[サイト制限のカスタマイズ\] 構成ページの画像。](Img/tcm_ccm_customize_limits.png)

### デフォルトの容量制限を変更します。

テナントで作成される新しい各サイトには、既定の容量制限が割り当てられます。これらの制限を変更できます。

**注:** サイトで使用可能な既定の容量が十分でない場合は、新しいサイトが最小容量で作成されます。最小容量が確保されていないと、クラウド管理者が既存のサイトから容量を移動して利用可能にするまで、サイト作成はエラーとなり失敗します。詳細については、[サイトの追加、名前変更、削除、有効化](https://help.tableau.com/current/online/ja-jp/cloud_manager_sites.htm)を参照してください。

1. [Tableau Cloud Manager](https://cloudmanager.tableau.com/) に Cloud 管理者としてサインインします。
2. 左側のナビゲーション ペインで \[容量\] ページに移動します。
3. \[容量\] ページで、\[既定のサイト上限を編集\] ボタンをクリックします。
4. \[容量タイプ\] で、新しい容量制限を入力します。

![TCM の \[キャパシティ\] ページの \[既定のサイト制限の編集\] 構成ページの画像。](Img/tcm_ccm_default_limits.png)

## モニタリング容量管理

[アクティビティ ログ](https://help.tableau.com/current/online/ja-jp/activity_log_overview.htm) イベント ログを使用して、容量割り当ての変更をモニタリングします。たとえば、次のイベント タイプに対してクエリを実行できます。

- `[site_capacity_change](https://help.tableau.com/current/online/ja-jp/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/ja-jp/activity_log_tenant_schema.htm#site-capacity-default-change)`

## 容量管理のトラブルシューティング

このセクションを使用して、TCM での容量管理に関する問題のトラブルシューティングを行います。

### 新しいサイトを追加できません。

テナントにサイトを追加すると、次のエラーが表示されます。

_利用可能な容量がないため、サイトを作成できませんでした。デフォルトのサイト制限を編集するか、クラウド制限をカスタマイズして、もう一度お試しください。_

この問題は、新しいサイトの作成に利用できる最小容量が不足している場合に発生する可能性があります。テナント上のすべてのサイトを実行するには、容量の最小割り当てが必要です。この問題を解決するには、表で最小容量制限 (Tableau による定義) を確認し、新しいサイトで利用可能な容量を増やします。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量のタイプ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>最小容量の制限</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出の並列処理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サブスクリプションの並列処理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API のパブリッシュ&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フローの同時実行数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Data Service API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジュアライゼーション (容量ベースのモデルでライセンスされている場合)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse ダイジェスト (容量ベースのモデルでライセンスされている場合)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

利用できる容量を増やすには、他のサイトから容量を移して、まだ割り当てていない容量を増やすことを検討します。

1. [Tableau Cloud Manager](https://cloudmanager.tableau.com/) に Cloud 管理者としてサインインします。
2. 左側のナビゲーション ペインで \[容量\] ページに移動します。
3. \[容量\] ページで \[サイト制限のカスタマイズ\] ボタンをクリックします。
4. 利用可能にできる容量があるサイトと容量のタイプを特定します。
5. 値を入力するか、容量タイプの横にある下矢印ボタンを選択して、容量の上限を引き下げます。
6. 完了したら、\[保存\] をクリックします。

容量制限をカスタマイズして容量を確保したら、新しいサイトを再び追加します。サイトの追加の詳細については、[サイトの追加、名前変更、削除、有効化](https://help.tableau.com/current/online/ja-jp/cloud_manager_sites.htm)を参照してください。

### サイト制限の引き下げメッセージ

\[容量\] ページの容量管理ダッシュボードに赤色 (エラー) のインジケーターが表示され、\[推奨事項\] 列に「サイト制限を引き下げる」というメッセージが表示されている場合、サイト制限の合計がテナント制限 (クラウド制限とも呼ばれます) を超えていることを示します。

![](/tableau/current/ja-jp/online/ja-jp/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

この問題が発生する最も一般的な原因は、Creator ライセンス数の変更であり、コンプライアンス上の問題を避けるためにも、直ちに解決する必要があります。この問題を解決するには、[Tableau Cloud Manager が管理する容量](#customize)で説明されている手順に従って容量を再割り当てすることで、制限を超えているサイトの容量を移動できます。

![容量が準拠していない複数のサイトが表示されている \[サイト制限のカスタマイズ\] ページの画像。](Img/tcm_ccm_troubleshoot_reduce_limits.png)

**メモ:** 制限をカスタマイズした後も、サイトの割り当ての合計がテナントの制限を超え続けている場合は、容量を最小制限まで減らすように求めるプロンプトが表示されます。最小制限に同意した後、\[サイト制限のカスタマイズ\] ページに戻り、使用可能なテナント レベルの制限内でサイト全体の容量を調整できます。

![\[サイトの最小制限にリセット\] ダイアログ ボックスの画像。](Img/tcm_ccm_troubleshoot_reset_limits.png)

### キャパシティ更新 API エラー

[容量の更新](https://help.tableau.com/current/api/cloud-manager/ja-jp/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) REST API メソッドを使用して制限をプログラムで再割り当てする場合、リクエストが利用可能な容量を超えたり、Tableau で定義された最小制限を下回る容量を割り当てようとしたりすると、更新が失敗する可能性があります。

API は次のエラー コードとメッセージを返す場合があります。

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**207 更新エラーを解決するには、次の操作を行います。**

1. エラー応答を確認し、どの容量タイプが制限を超えているかを特定します。
2. API を呼び出す前に、TCM の \[容量\] ページで利用可能なテナント レベルの制限を確認してください。
3. サイトの割り当てがテナントの制限を超えないようにしてください。

**400 更新エラーを解決するには、次の操作を行います。**

- アクティブなサイトの容量を更新していることを確認してください。一時停止ステータスのサイトの容量の更新はサポートされていません。

### メール通知が多すぎます

「アクションが必要: ビジュアライゼーションの容量が 150% であり「<site\_name>」の制限を超えています」というメール通知が何度も届きます。

サイトがビジュアリゼーションの容量を超過した場合、使用率が特定のしきい値を超えると、メール通知が送信されます。この通知は、サイトごと、しきい値に達するごとに、1 時間あたり 1 通のメールに制限されています。これらの通知を頻繁に受信する場合は、サイト間で容量を再割り当てするか、容量ベースの Viewer ブロックを追加購入して、ビジュアライゼーションの使用をサポートすることを検討してください。

容量をもう一度割り当てるには、[サイト制限のカスタマイズ](#custom)を参照してください。容量ベースの Viewer ブロックを購入するには、担当の Tableau アカウント マネージャーにご連絡ください (利用可能な場合)。