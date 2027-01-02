---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2167017baa9ae80e668ef49732578ccea5dab5d95113ac73053fb76a09fe3fa
title: Tableau Server メトリクス サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 712fe378b8a4820b2662b61f45c519c0e38c9acb519512710d9421aed73a5c91
description: Understand the retired Tableau Server Metrics Service.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server メトリクス サービス

**従来のメトリクス機能の廃止**

Tableau の従来のメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。2023 年 10 月に、Tableau は Tableau Cloud および Tableau Server バージョン 2023.3 に従来のメトリクスを埋め込む機能を廃止しました。Tableau Pulse では、メトリクスを追跡し、データについて質問するためのエクスペリエンスが向上しました。新しいエクスペリエンスの詳細については、[「Tableau Pulse を使用したメトリクスの作成」](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照し、廃止される機能のについては、[「メトリクスの作成とトラブルシューティング (廃止)」](https://help.tableau.com/current/online/ja-jp/metrics_create.htm)を参照してください。

メトリクス サービスは、Tableau Server でメトリクス データの読み取りと書き込みを行います。メトリクスが正しく機能するためには、このサービスが必要です。メトリクス サービスの可用性を高くするには、1 つまたは複数のサービスのインスタンスをクラスタの複数のノードに構成します。アプリケーション サーバー (VizPortal) を実行している各ノードに、最低 1 つのインスタンスを設定することをお勧めします。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Metrics Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                Metrics Service のステータスは、<code>tsm status -v</code> コマンドを使用して [TSM ステータス] ページとコマンド ラインから表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Metrics Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## メトリクス サービスに障害が発生した場合の影響

メトリクス サービスは、Tableau Server でメトリクスが正しく機能するために必要となります。問題を最小限に抑えるには、サーバーのインストール時にサービスの複数のインスタンスをインストールします。Tableau Server のシングルノード インスタンスがある場合は、ノード上で最低 2 つのサービス インスタンスを設定します。メトリクス サービスが動作を停止すると、処理中のメトリクスの要求がすべて失敗します。後続の要求は、正常なサービスのインスタンスにルーティングされます。

## マルチノード クラスタ内のメトリクス サービス

メトリクス サービスは、Tableau Server でメトリクスが正しく機能するために必要となります。問題を最小限に抑えるには、サーバーのインストール時にサービスの複数のインスタンスをインストールします。マルチノード インストールでは、アプリケーション サーバー (VizPortal) を実行している各ノードにメトリクス サービスのインスタンスを最低 1 つ構成することをお勧めします。これにより、冗長性と最高のパフォーマンスが得られます。

## メトリクス サービスのログ ファイル

メトリクス サービスにより以下の 2 つのセットのログ ファイルが作成されます。

- `control-metrics*.log`。これらのログには、開始したり有効にしたりするサービスに関する情報が含まれます。
- `metrics_*.log`。エラーや問題は、ここに記録されます。

詳細については、[ログ ファイルのスナップショット (ログのアーカイブ)](https://help.tableau.com/current/server-linux/ja-jp/logs_archive.htm)を参照してください。