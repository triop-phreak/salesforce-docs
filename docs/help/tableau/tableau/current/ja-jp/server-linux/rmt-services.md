---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1660daf984929226a7d29bc3d604f6f10518d238149b73acad9f3a299eee1184
title: Resource Monitoring Tool (RMT) サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-services.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9f805e93faec19e4720dc27e9ca82f5544751d12cb23aa8dd700b870b1c78ed
description: Understand the RMT Server and Agent services of the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Resource Monitoring Tool (RMT) サービス

Resource Monitoring Tool (リソース監視ツール) には、Resource Monitoring Tool マスター (RMT サーバー) と RMT エージェントという 2 つの主要コンポーネントがあります。

- RMT マスターは、Tableau Server からのデータを照合し、Web インターフェイスを介して提供する場所です。ここでは、RMT を設定し、Tableau Server の正常性とパフォーマンスを監視および分析することもできます。
- エージェントは Tableau サーバー クラスター内の各ノードで実行され、パフォーマンスとアクティビティを監視します。

このトピックでは、RMT とともにインストールされるサービスについて説明します。以下の表には、RMT サーバー マシンにインストールされるサービスと、RMT エージェント マシンにインストールされているサービスの一覧です。

<table class="simple-table">
                    <colgroup><col style="width: 14.5%;">
                    <col style="width: 15%;">
                    <col style="width: 25%;">
                    <col style="width: 35.5%;">
                    </colgroup><tbody>
                        <tr>
                            <td colspan="4"><strong>RMT サーバーのサービス </strong>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>名前</strong>
                            </td>
                            <td><strong>目的</strong>
                            </td>
                            <td><strong>ログ ファイルの場所</strong>
                                <p>Windows: <code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p>
                                <p>Linux: <code>/var/opt/tableau/tabrmt/master/logs</code></p>
                                <p><strong>注:</strong> ログ ファイルの詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool ログ ファイル</a>を参照してください。</p>
                            </td>
                            <td><strong>注</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>ホスト</td>
                            <td>インストール中に使用され、他のプロセスが実行されていることを確認するためにも使用されます。</td>
                            <td>Windows: <code>
host\YYYYMMDD.log	</code><p>Linux: <code>host/YYYMMDD.log</code></p></td>
                            <td>役割:<ul><li><p>プロセス ウォッチャー: 他のプロセスが実行されていることを確認します。</p></li><li><p>設定ファイル ウォッチャー: 設定ファイルの変更を検出し、それに応答します。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>バックグラウンダー</td>
                            <td>エージェントから送信された情報を処理し、RMT が収集した postgres データを維持します。管理者コマンド ライン ユーティリティも提供します。処理された情報に基づいてインシデントと通知を生成します。</td>
                            <td>Windows: <code>background\YYYYMMDD-pts.log
</code><p>Linux: <code>background/YYYYMMDD-pts.log</code></p></td>
                            <td>役割:<ul><li><p>rmtadmin: 管理者向けにコマンド ライン機能を提供するコマンド ライン ユーティリティ。</p></li><li><p>エージェント データ処理: さまざまなエージェントからデータを収集して処理します</p></li><li><p>TS ステータス ポーリング: Tableau Server (TS) のステータスを定期的にポーリングし、システムがアクティブで正常であることを確認します。</p></li><li><p>インシデント分析: エラー、失敗、さまざまなメジャーのしきい値への到達などのインシデントを分析します。</p></li><li><p>データ クリーンアップ: 古いデータのクリーンアップを担当します。</p></li><li><p>アドホック グラフ情報収集: 監視のためにオンデマンドでデータを収集します。</p></li><li><p>通知: アラートやインシデントの通知の送信を管理します。</p></li><li><p>データ アーカイブ (無効): リソースを解放するため、またはコンプライアンスのために古いデータをアーカイブします。現在無効になっています。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>ディレクター</td>
                            <td>一種の調整プロセスであり、その主な役割の 1 つは、Tableau Server にライセンスのステータスを照会し、システム全体のステータスを設定することです。</td>
                            <td>Windows: <code>director\YYYYMMDD-pts.log</code><p>Linux: <code>director/YYYYMMDD-pts.log</code></p></td>
                            <td>役割:<ul><li><p>クラスター ステータス: サーバー クラスターの健全性とステータスを監視し、システム全体のステータスを設定します。</p></li><li><p>ライセンス: Tableau Server にライセンスのステータスを照会します。</p></li><li><p>グラフ スクレイピング: 監視およびレポート用のデータを抽出します。サーバー データベースにアクセスできる可能性があります。</p></li><li><p>データベースのアップグレード: データベースのスキーマまたはバージョンの更新を処理します</p></li><li><p>日次集計処理: 報告や分析のためのデータの集計など、日次処理タスクを実行します。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>Web</td>
                            <td>Web サーバーを実行します。ユーザー インターフェイスを提供します。情報収集のためにエージェントを登録します</td>
                            <td>Windows: <code>web\YYYYMMDD-pts.log</code><p>Linux: <code>web/YYYYMMDD-pts.log</code></p></td>
                            <td>役割:<ul><li><p>エージェント登録: Tableau サーバー上でデータを監視または収集するエージェントの登録を管理します。</p></li><li><p>Config UI: システムのさまざまな設定とパラメーターを構成するためのユーザー インターフェイスを提供します。</p></li><li><p>パフォーマンス / アクティビティ / コンテンツ UI: ユーザーがシステム内のパフォーマンス指標、アクティビティ ログ、コンテンツ関連データを表示するための UI を提供します。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>PostgreSQL</td>
                            <td>ローカル データ リポジトリ</td>
                            <td>Windows: <code>pgsql\*.log and *.csv</code><p>Linux: <code>pgsql/*.log and *.csv</code></p></td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td>RabbitMQ</td>
                            <td>メッセージ ブローカー</td>
                            <td>Windows: <code>\master\logs\rabbitmq\*.log</code><p>Linux: <code>master/logs/*.log</code></p></td>
                            <td>&nbsp;</td>
                        </tr>
                    </tbody>
                </table>

<table class="simple-table">
                    <colgroup><col style="width: 14.5%;">
                    <col style="width: 15%;">
                    <col style="width: 25%;">
                    <col style="width: 35.5%;">
                    </colgroup><tbody>
                        <tr>
                            <td colspan="4"><strong>RMT エージェントのサービス </strong>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>名前</strong>
                            </td>
                            <td><strong>目的</strong>
                            </td>
                            <td><strong>ログ ファイルの場所</strong>
                                <p>Windows: <code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p>
                                <p>Linux: <code>/var/opt/tableau/tabrmt/master/logs</code></p>
                                <p><strong>注:</strong> ログ ファイルの詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool ログ ファイル</a>を参照してください。</p>
                            </td>
                            <td><strong>注</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>ホスト</td>
                            <td>インストール中に使用され、他のプロセスが実行されていることを確認するためにも使用されます。</td>
                            <td>Windows:<code>
host\YYYYMMDD.log	</code><p>Linux: <code>host/YYYYMMDD.log</code></p></td>
                            <td>役割:<ul><li><p>プロセス ウォッチャー: 他のプロセスが実行されていることを確認します。</p></li></ul><ul><li><p>設定ファイル ウォッチャー: 設定ファイルの変更を検出し、それに応答します。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>バックグラウンダー</td>
                            <td>エージェントから送信された情報を処理し、RMT が収集した postgres データを維持します。管理者コマンドライン ユーティリティも提供します。処理された情報に基づいてインシデントと通知を生成します。</td>
                            <td>Windows: <code>background\YYYYMMDD-pts.log
</code><p>Linux: <code>background/YYYMMDD-pts.log</code></p></td>
                            <td>役割:<ul><li><p>rmtadmin: 管理者向けにコマンド ライン機能を提供するコマンド ライン ユーティリティ。</p></li><li><p>ログ ウォッチャー: Tableau サーバーから送信された情報をログから処理します。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>Web</td>
                            <td>Web サーバーを実行します。<p>データ のパブリッシュのためにマスターへのエージェントの登録を実行します。</p></td>
                            <td>Windows: <code>web\YYYYMMDD-pts.log</code><p>Linux: <code>web/YYYMMDD-pts.log</code></p></td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>