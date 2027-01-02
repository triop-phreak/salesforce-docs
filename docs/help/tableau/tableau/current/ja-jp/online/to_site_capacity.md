---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd1c237ca0dec55680feb5d59f1f9102536cf9d837ac00a21b2806dc064b74eb
title: Tableau Cloud の容量
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_site_capacity.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_site_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af0f9a1cf81c4e8a1ffc3b267fe3f57981ad94e915e8e141d135cba4d7288af2
description: Understand the capacity allowances for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud の容量

Tableau Cloud は、ユーザーの分析ニーズに対応するための容量を備えてプロビジョニングされています。2026 年 5 月 (Tableau 2026.1) に容量管理機能が導入されたことで、Cloud 管理者は、テナント内の各サイトに対する容量の割り当て状況をより詳細に把握できるようになり、その配分をより柔軟に管理できるようになりました。

**注:**

- このトピックで説明する容量の情報は、お使いの Tableau Cloud Manager (TCM) テナント内のサイトに適用されます。テナントは、Cloud 管理者が組織の Tableau Cloud 展開を管理する最上位の管理レイヤーです。Tableau のエディションによっては、TCM には既定で最大 3 つのサイトが含まれます。サイトの数はエディションの種類によって増え、[Enterprise](https://help.tableau.com/current/online/ja-jp/to_tab_enterprise_features.htm) エディションでは最大 10 サイト、[Cloud+](https://help.tableau.com/current/online/en-us/to_tab_cloud_plus_features.htm) または [Tableau+](https://help.tableau.com/current/online/ja-jp/to_tab_plus_features.htm) エディションでは最大 50 サイトになります。ただし、使用可能な容量がない場合は、許可されている最大数のサイトを作成できないことがあります。
- ライセンス容量はテナント レベルで管理され、サイト ロールの制限を使用して Cloud 管理者がサイトに割り当てることができます。詳細については、[サイト ロール制限の管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_site_role_limit.htm)を参照してください。

## 容量のサマリー

次の表は、サイトごとの許容容量を機能別にまとめたものです。以下の表に記載されている機能エリアごとに、容量に関する詳細情報を確認できます。

**重要:** TCM のサイトに固有の容量制限は、インフラストラクチャの進化に伴って変更される可能性があります。

#### その他の注意事項

- **エディションとライセンス:** いくつかの容量は、Tableau Cloud のエディションと Creator ライセンス数に基づいて計算され、該当する場合はその旨が記載されます。
- **Advanced Management アドオン:** 2024 年 9 月 16 日以降、Advanced Management は独立したアドオン オプションとしては利用できなくなりました。以前に Advanced Management アドオンのライセンスを利用していたサイトでは、特に明記されていない限り、サイトまたはテナントの容量は Tableau+ または Enterprise エディションの容量と同等です。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">対象機能</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">容量のタイプ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">許容量</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">TCM で設定可能</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">詳細</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="4" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="storage"></a><b>ストレージ</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">サイトのストレージ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;サイトあたり 1 TB<p><b>Enterprise、Cloud+、Tableau+:</b>&nbsp;サイトあたり 5 TB</p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#storage" class="xref">ストレージ</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Advanced Management:</b>&nbsp;サイトあたり最大 5 TB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">なし</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/itm_intro.htm#feature-table" class="xref">Tableau Cloud 上の Tableau Advanced Management について</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">個々のワークブック、パブリッシュされたデータ ソース、またはフローのサイズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard、Enterprise、Cloud+、Tableau+:</b> サイトあたり 25 GB (最適なパフォーマンスを得るための推奨上限)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#storage" class="xref">ストレージ</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Advanced Management:</b> サイトあたり 25 GB (最適なパフォーマンスを得るための推奨上限)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">なし</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/itm_intro.htm#feature-table" class="xref">Tableau Cloud 上の Tableau Advanced Management について</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4"><a name="extracts"></a><b>抽出</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">日次更新</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サイトあたり Creator ライセンスごとに最大 8 バックグラウンダー時間</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#extracts" class="xref">抽出 - 日次、ランタイム、メモリの使用量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時更新</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b> テナントあたり最大 15 ジョブ*<p><b>Enterprise: </b>テナントあたり最大 25 ジョブ*、および 10 個の Creator ライセンスごとに 1 ジョブ追加</p><p><b>Cloud+、Tableau+:</b> テナントあたり最大 50 ジョブ*、および 5 つの Creator ライセンスごとに 1 ジョブ追加</p><p><b>容量ベースの Viewer ブロック: </b><a href="#cvc" class="xref">容量ベースのライセンス モデルによる導入</a>を参照してください。</p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#extracts" class="xref">抽出の並列処理</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々の更新ランタイム</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 分 (2 時間)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#extracts" class="xref">抽出 - 日次、ランタイム、メモリの使用量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">更新のメモリ使用量サイズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="extract_apis"></a><b>抽出 API</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">コール</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;テナントあたり 1 時間に 120 コール<p><b>Enterprise:</b> テナントあたり 1 時間に 240 コール、および 1 つの Creator ライセンスごとに 1 コール追加</p><p><b>Cloud+、Tableau+:</b> テナントあたり 1 時間に 480 コール、および 1 つの Creator ライセンスごとに 2 コール追加</p><p><b>容量ベースの Viewer ブロック: </b><a href="#cvc" class="xref">容量ベースのライセンス モデルによる導入</a>を参照してください。</p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#extract_apis" class="xref">抽出 API</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="subscriptions"></a><b>サブスクリプション</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時サブスクリプション数</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;テナントあたり最大 20 件のジョブ*<p><b>Enterprise: </b>テナントあたり最大 25 ジョブ*、および 10 個の Creator ライセンスごとに 1 ジョブ追加</p><p><b>Cloud+、Tableau+:</b> テナントあたり最大 50 ジョブ*、および 5 つの Creator ライセンスごとに 1 ジョブ追加</p><p><b>容量ベースの Viewer ブロック: </b><a href="#cvc" class="xref">容量ベースのライセンス モデルによる導入</a>を参照してください。</p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#subscriptions" class="xref">サブスクリプションの並列処理</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々のサブスクリプション ランタイム</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">30 分</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#subscriptions" class="xref">サブスクリプション: ランタイムとメール サイズ</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々のメール サイズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2 MB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="publish_apis"></a><b>API のパブリッシュ</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">コール</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;テナントあたり 1 時間に 800 コール<p><b>Enterprise:</b> テナントあたり 1 時間に 1,200 コール、および 2 つの Creator ライセンスごとに 1 コール追加</p><p><b>Cloud+, Tableau+:</b> テナントあたり 1 時間に 2,400 コール、および Creator ライセンス 1 つごとに 1 コール追加</p><p><b>容量ベースの Viewer ブロック: </b><a href="#cvc" class="xref">容量ベースのライセンス モデルによる導入</a>を参照してください。</p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#publish_apis" class="xref">API のパブリッシュ</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="flows"></a><b>フロー</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時実行フロー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard、Enterpise、Cloud+、Tableau+:</b>&nbsp;サイトごとに 1 つのリソース ブロック</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#flows" class="xref">フローの同時実行数</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">追加の同時フロー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Enterprise、Cloud+、Tableau+:</b>&nbsp;テナントごとに購入されるリソース ブロックによって異なります</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#flows" class="xref">フローの同時実行数</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フローのメモリ使用量サイズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">19.5 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#flows" class="xref">フロー - ユーザー リクエスト、日次、ランタイム、メモリ使用量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><a name="vds_apis"></a><b>VizQL データ サービス (VDS) API</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">コール</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard、Enterprise、Cloud+、Tableau+:</b> テナントあたり 1 時間に、1 つの Creator ライセンスごとに 100 コール (UBL でライセンスされたテナントを除く)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#vds_apis" class="xref">VizQL&nbsp;Data Service API</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量ベースの Viewer ブロック: </b><a href="#cvc" class="xref">容量ベースのライセンス モデルによる導入</a>を参照してください。</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#visualizations" class="xref">ビジュアライゼーション</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4"><a name="vizualizations"></a><b>ビジュアライゼーション</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アイドル タイムアウト</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 分 (2 時間)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#visualizations" class="xref">ビジュアライゼーション - タイムアウト、リクエスト レート、メモリ使用量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">リクエスト レート</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ユーザーごとに 1 時間あたり最大 600 件のリクエスト</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#visualizations" class="xref">ビジュアライゼーション - タイムアウト、リクエスト レート、メモリ使用量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><b>容量ベースの Viewer ブロック: </b><a href="#cvc" class="xref">容量ベースのライセンス モデルによる導入</a>を参照してください。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#visualizations" class="xref">ビジュアライゼーション</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">クエリのメモリ使用量サイズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">40 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#visualizations" class="xref">ビジュアライゼーション - タイムアウト、リクエスト レート、メモリ使用量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="4" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="view_acceleration"></a><b>ビューの高速化</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アクセラレートされたビュー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サイトあたり最小 30 個のアクセラレートされたビューと、Creator ライセンスごとに追加で 20 個のビュー。サイトあたり最大 750 回のアクセラレートされたビュー。</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="4"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#view_acceleration" class="xref">サイトで設定された容量</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">日次更新</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(サイトあたり) ビューごとに 1 日あたり最大 12 件のジョブ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個別の高速化されたビューの実行時間</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">最大 30 分</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アクセラレートされたビューのメモリ使用量のサイズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                    </tbody>
                </table>

\*Tableau Cloud 全体で最適なパフォーマンスと公平なリソース配分を確保するために、容量はリアルタイムの需要に基づいて動的に管理されます。ピーク期間中、または Tableau の裁量により、システムの安定性を優先するため、許可された制限を超えるリクエストは拒否される場合があります。

### 容量ベースのライセンス モデルによる導入

容量ベースのライセンス モデルである Capacity-based Viewer Blocks は、抽出、抽出 API、パブリッシュ API、サブスクリプションの各容量タイプについて、お使いのエディションの既定の容量を置き換えるものです。

このモデルでは、スケジュールされた Pulse ダイジェストおよび追加のビジュアライゼーションの容量も利用できます。

**注:** 容量ベースのライセンス モデルでは、ビジュアライゼーションと VizQL Data Service (VDS) API の容量が 1 つのプールに統合されています。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">対象機能</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">容量のタイプ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">許容量</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">TCM で設定可能</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">詳細</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>抽出</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時更新</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">購入した各単位につき、テナントごとに合計 15 件のジョブ (エディションの容量に代わる)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#extracts" class="xref">抽出の並列処理</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>抽出 API</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">コール</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">購入したユニットごとに、テナントあたり 1 時間に計 1,000 コール (エディションの容量に代わる)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#extract_apis" class="xref">抽出 API</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>API のパブリッシュ</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">コール</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">購入したユニットごとに、テナントあたり 1 時間に計 1,000 コール (エディションの容量に代わる)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#publish_apis" class="xref">API のパブリッシュ</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="cvc_pulse_digests"></a><b>Pulse ダイジェスト</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スケジュールされたダイジェスト</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">購入したユニットごとに、テナントあたり 1 日最大 1,000 リクエスト**</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#pulse_digests" class="xref">Pulse ダイジェスト</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>サブスクリプション</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時サブスクリプション数</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">購入したユニットごとに、テナントあたり計 25 ジョブ (エディションの容量に代わる)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#subscriptions" class="xref">サブスクリプションの並列処理</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="cvc_visualizations"></a><b>ビジュアライゼーション</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">リクエスト レート</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">購入したユニットごとに、テナントあたり 1 時間に最大 300 件の合計リクエスト**</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#visualizations" class="xref">ビジュアライゼーション</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr></tbody></table>

\*\*Tableau Cloud 全体で最適なパフォーマンスと公平なリソースの配分を確保するために、容量はリアルタイムの需要に基づいて動的に管理されます。ピーク期間中、または Tableau の裁量により、システムの安定性を優先するため、許可された制限を超えるリクエストは拒否される場合があります。

## このセクションの他の記事