---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b00811392c1256b839b3422e4cb82e8c32d1051aba9ece437d828b0cf5fb067
title: インサイト サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b897dee37b8c6a4c03a87320f4d9fa339522fd23d8937cb0099394c4bebeeca1
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[メイン コンテンツに進む](#main-content)

# インサイト サービス

**バージョン:** バージョン 2026.3.0 で追加。

インサイト サービスは、Tableau Server で Tableau インサイトをサポートします。VizQL データ サービス (ヘッドレス BI) を介してデータをクエリして、インサイトを生成します。Tableau Server では、ダッシュボードでの Tableau Agent のインサイト機能でインサイト サービスが使用されます。インサイト サービスは、同じノードで実行される必要がある時系列サービスと連携します。

Server+ ライセンスがあれば、インサイト サービスを使用できます。VizQL データ サービスも展開する必要があります。

## サーバー構成

インサイト サービスは初期ノードに自動的にインストールされます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Insights Service (<code>insightsservice</code>)
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                  Insights Serviceのステータスは [ステータス] ページに表示されますが、TSM CLI を使用してアクセスすることもできます。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Insights Service が生成したログは、<code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code> にあります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。ログ ファイルの名前は Insightsservice_&lt;nodeid&gt;.log であり、100 MB に達するとローテーションされ、5 つのバックアップが保持されます。</td>
                        </tr>
                    </tbody>
                </table>

## インサイト サービスに障害が発生した場合の影響

サービスが予期せず停止した場合、Tableau Server により自動的に再起動されます。サービスが 60 秒以内に 4 回以上失敗した場合、無効化され、自動的に再起動されることはなくなります。実行中であっても応答を停止したプロセスは、自動的に再起動されません。サービスがダウンしている間は、インサイトのみが利用できなくなります。Tableau Server のその他の部分は引き続き動作しますが、`tsm status` にはインサイト サービスが実行中でないと表示されます。障害発生時に処理中だったリクエストはエラーを返し、再試行されません。

## トポロジと構成

インサイト サービスには、次のトポロジ要件があります。

- 同一ノードでの必須要件: インサイト サービスを実行するすべてのノードで、時系列サービス (`timeseriesservice`) と VizQL データ サービス (`vizqldataservice`) も実行する必要があります。さらに、VizQL データ サービスでは、そのノード上で VizData サービス (`vizdataservice`) が実行されている必要があります。TSM は、この要件をトポロジの変更時に適用し、不足している必要なサービスを自動的に追加します。

- 推奨されるコロケーション: 上記で必要なもの以外の追加サービスはありません。
- ノードを共有すべきではないもの: 制限なし。
- インスタンス数: 既定では、初期ノードで 1 つのインスタンスが実行されます (アップグレードの際は、VizQL データ サービスを実行する最初のノードにインスタンスが追加されます)。このサービスはオプションであり、複数のインスタンスをサポートします。ノードごとに 1 プロセスあたり 8 インスタンスという標準の制限が適用されます。

## 高可用性

既定のインサイト サービスは、初期ノードで実行される単一のインスタンスです。インサイト サービスを高可用性にするには、少なくとも 2 つのノードそれぞれに 1 つのインスタンスを設定します。これらの各ノードで、時系列サービス、VizQL データ サービス、VizData サービスも実行する必要があります。

1 つのノードで複数のインスタンスを実行するのではなく、追加ノードにインスタンスを追加することをお勧めします。

複数のインサイト サービス プロセスが実行されている場合、単一のプロセスで障害が発生しても他のインスタンスには影響せず、新しいリクエストは、残りの正常なインスタンスにルーティングされます。障害が発生したインスタンスで処理中だったリクエストはエラーを返し、再試行されません。

## パフォーマンスと規模に関する推奨事項

インサイト サービスは軽量であり、管理者が調整する設定はありません。 制限要因は VizQL Server の CPU であり、インサイト サービスではありません。インサイトの動作が遅い場合は、インサイト サービス インスタンスを追加する前に、VizQL Server と VizQL データ サービスの容量をモニタリングして拡張してください。