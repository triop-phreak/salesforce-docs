---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9931083784b728ea5a41f259d63436622383a80699db8db691cd0a558fbfc666
title: Tableau Resource Monitoring Tool を使用して Tableau Server のパフォーマンスを監視する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcc0041edb1fcf92c9dc4adcf05f354ad6e6a790c7cb5704836eedea9751662b
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool を使用して Tableau Server のパフォーマンスを監視する

Tableau Resource Monitoring Tool を使用すると、Tableau Server 環境内の正常性とパフォーマンスの問題を簡単に検出して解決できます。Resource Monitoring Tool の 1 つのインスタンスは、管理者が複数の Tableau Server を監視するための単一の統合インターフェイスを提供します。

Resource Monitoring Tool は、次の 2 つのコンポーネントで構成されます。

- Tableau Server での操作のリソース使用量およびパフォーマンス記録を収集するエージェント。
- このパフォーマンス データを集計して、Web インターフェイスにチャート形式で表示する RMT サーバー

Resource Monitoring Tool では、Tableau Server の外部プロセスに関する情報を提供できない場合があります。

- 外部リポジトリ: プロセス ステータスは監視されず、チャートに含まれていません
- 外部ファイル ストア: プロセス ステータスは監視されず、抽出ファイル サイズの情報は追跡されません。抽出の失敗と完了までにかかった時間に関する情報は、引き続き提供されます。
- 外部ゲートウェイ: プロセスス テータスは監視されず、チャートに含まれません。

## 事前に設定されたチャート

RMT サーバーの Web インターフェイスには、パフォーマンスのボトルネックと問題を特定するために使用できるダッシュボードとチャートが組み込まれています。これらの組み込みのチャートとメトリクスは、**\[Performance (パフォーマンス)\]**、**\[Activity (アクティビティ)\]**、および **\[Content (コンテンツ)\]** ページにあります。構成したしきい値に基づいて外れ値または異常な動作をレポートするアラート (**インシデント**と呼ばれる) を設定することもできます。

Resource Monitoring ToolTableau Server の監視に役立つ機能の完全なリストは次のとおりです。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>機能</th>
                            <th>コンポーネント</th>
                            <th>RMT サーバー内の場所</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm">インシデント/アラートの構成</a>
                            </td>
                            <td>
                                <ul>
                                    <li>Tableau Server ノードおよびプロセス レベルのハードウェア リソース</li>
                                    <li>ビューの読み込み時間</li>
                                    <li>クエリ時間</li>
                                    <li>Tableau Server ノードのダウン イベント</li>
                                </ul>
                            </td>
                            <td>
                                <p><b>[管理]</b> -&gt; <b>[環境]</b> -&gt; <b>[環境の編集]</b> -&gt; <b>[インシデント]</b> または <b>[通知]</b> タブ</p>
                                <ul>
                                    <li>
                                        <p><b>[インシデント]</b> タブを使用して、インシデントのしきい値を構成します。</p>
                                    </li>
                                    <li><b>[通知]</b> タブを使用して、通知をいつどのように受信するかを構成します。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-performance-charts.htm">ハードウェア リソース</a>
                            </td>
                            <td>
                                <ul>
                                    <li>CPU</li>
                                    <li>メモリ</li>
                                    <li>ディスク</li>
                                    <li>ネットワーク</li>
                                </ul>
                            </td>
                            <td>
                                <p>概要を見るには、<b>[Performance (パフォーマンス)]</b> -&gt; <b>[Select environment (環境の選択)]</b> -&gt; <b>[Environment (環境)]</b> に移動します。</p>
                                <p>詳細を見るには、<b>[Performance (パフォーマンス)]</b> -&gt; <b>[Select environment (環境の選択)]</b> -&gt; <b>[Servers (サーバー)]</b> に移動します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-performance-charts.htm">Tableau Server の使用状況</a>
                            </td>
                            <td>
                                <ul>
                                    <li>同時ユーザー</li>
                                    <li>サーバー全体で集計されたビューの読み込み時間</li>
                                    <li>バックグラウンド タスク<ul><li>失敗したタスクの期間、状態、詳細なエラー</li><li>失敗したタスクのログ スニペット</li></ul></li>
                                    <li>クエリの詳細<ul><li>実行時間の長いクエリまたは高価なクエリの期間、状態、クエリ テキスト</li></ul></li>
                                    <li>次のログ情報:<ul><li>個々のビューの読み込み時間</li><li>VizQL セッション情報</li><li>ビュー読み込み時のイベントの期間</li><li>クエリ テキスト、読み込み時間、返された行数</li><li>バックグラウンド タスクと実行時間</li></ul></li>
                                </ul>
                            </td>
                            <td>
                                <p>これらの情報のほとんどは、パフォーマンス ダッシュボードの [<b>環境</b>] タブにあります。</p>
                                <p><b>[Performance (パフォーマンス)]</b> -&gt; <b>[Select environment (環境の選択)]</b> -&gt; <b>[Environment (環境)]</b></p>
                                <p>クエリの詳細を見るには、<b>[Activity (アクティビティ)]</b> -&gt; <b>[Data Queries (データ クエリ)]</b> に移動し、クエリを選択して詳細を確認します。</p>
                                <p>ログ情報を見るには、<b>[Activity (アクティビティ)]</b> に移動し、リストから選択して詳細を確認します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## カスタム チャート

事前に設定されたチャートの作成に使用できるデータをダウンロードして、Tableau でさらに詳しく調べることもできます。詳細については、[Tableau データ ソース ファイルを使用したモニタリング データの探索](https://help.tableau.com/current/server-linux/ja-jp/rmt-tds-files.htm)を参照してください。

## 実行可能なユーザー

すべての Resource Monitoring Tool ユーザーがチャートを表示できます。

## このセクションの他の記事