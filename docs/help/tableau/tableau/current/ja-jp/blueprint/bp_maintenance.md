---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23d26edef6c0ab46a180109ceaf5d82414854bad1483cdab5d821be610af26a9
title: Tableau のメンテナンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce746ce55275261dfb922461ce5e02d187a6db16bf2331077cc1b34a3ce586f6
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[メイン コンテンツに進む](#main-content)

# Tableau のメンテナンス

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

組織全体で分析の利用が増えるに従い、Tableau はビジネス上のデータに基づいた意思決定でミッションクリティカルなものになっていきます。定期的にメンテナンスを行うことにより、Tableau 導入環境の最適なコンディションでの実行を維持できます。また、メンテナンス上の意思決定の大半で基盤になるのは、監視データです。

分析の利用増加を支えるには、Tableau Server のパフォーマンスチューニング、負荷テスト、キャパシティプランニングなど、変革管理のプロセスを運用します。Tableau Server と Tableau Cloud のどちらでも、アップグレードを計画して実施するには、Tableau の新しいバージョンに移行するためのコミュニケーション、教育、サポートの計画を並行して行う必要があります。

## Tableau Server

Tableau Server 管理者は、Server のステータスの確認、Server のアクティビティの分析と監視、スケジュールされたタスクの管理、その他のメンテナンス作業を行います。以下は、Tableau Server のメンテナンスアクティビティの一覧です。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>タスク</p>
                            </th>
                            <th>
                                <p>説明</p>
                            </th>
                            <th>
                                <p>手段</p>
                            </th>
                            <th>
                                <p>頻度</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Active Directory の同期</p>
                            </td>
                            <td>
                                <p>Active Directory グループを同期する</p>
                            </td>
                            <td>
                                <p>Tableau Server の設定</p>
                            </td>
                            <td>
                                <p>毎日</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>本番環境のバックアップ</p>
                            </td>
                            <td>
                                <p>Tableau Server クラスター外の場所にコンテンツと設定をコピーし、過去 7 日間分を保持する</p>
                            </td>
                            <td>
                                <p>Tableau サービスマネージャーのコマンドラインインターフェイス</p>
                            </td>
                            <td>
                                <p>毎日</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>テスト環境に本番環境を復元</p>
                            </td>
                            <td>
                                <p>テスト環境を本番環境の最新の状態と同じにする</p>
                            </td>
                            <td>
                                <p>Tableau サービスマネージャーのコマンドラインインターフェイス</p>
                            </td>
                            <td>
                                <p>負荷テスト、アップグレードのテスト、ベータプログラムへの参加を行う前</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>データベースのメンテナンス/</p>
                                <p>ログファイルのクリーンアップ</p>
                            </td>
                            <td>
                                <p>Tableau Server ログファイル、一時ファイル、Tableau Server の PostgreSQL データベースにある http_requests テーブルの行を、削除してアーカイブする</p>
                            </td>
                            <td>
                                <p>Tableau サービスマネージャーのコマンドラインインターフェイス</p>
                            </td>
                            <td>
                                <p>毎月</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>負荷テスト/<br>キャパシティプランニング</p>
                            </td>
                            <td>
                                <p>会社の環境、データ、ワークロード、使用状況プロファイルに対する Tableau Server のキャパシティを理解する</p>
                            </td>
                            <td>
                                <p>TabJolt (Windows のみ)</p>
                            </td>
                            <td>
                                <p>毎四半期</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>リソース管理</p>
                            </td>
                            <td>
                                <p>180 日間アクセスのなかった古いコンテンツをアーカイブする</p>
                            </td>
                            <td>
                                <p>管理ビュー</p>
                            </td>
                            <td>
                                <p>アップグレードするまで年に 2 ～ 4 回</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>アップグレード</p>
                            </td>
                            <td>
                                <p>新しいリリースを評価して、アップグレードを計画/実行する</p>
                            </td>
                            <td>
                                <p>Tableau サービスマネージャーのコマンドラインインターフェイス</p>
                            </td>
                            <td>
                                <p>スポンサーとプロジェクトチーム間で合意された頻度で実施</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Cloud

Tableau Cloud の利点の 1 つは、SaaS 分析プラットフォームであるため、Tableau がメンテナンスを実行することです。その結果、最小限のメンテナンスアクティビティのみで済みます。

<table class="table--plain">
                    <colgroup><col style="width: 135px;">
                    <col style="width: 460px;">
                    <col style="width: 83px;">
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>
                                <p>タスク</p>
                            </th>
                            <th>
                                <p>説明</p>
                            </th>
                            <th>
                                <p>手段</p>
                            </th>
                            <th>
                                <p>頻度</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>古いコンテンツの管理</p>
                            </td>
                            <td>
                                <p>180 日間アクセスのなかった古いコンテンツをアーカイブする</p>
                            </td>
                            <td>
                                <p>管理ビュー</p>
                            </td>
                            <td>
                                <p>年に 2 ～ 4 回</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>クライアントのアップグレード</p>
                            </td>
                            <td>
                                <p>新しいリリースを評価して、クライアントのアップグレードを計画/実行する</p>
                            </td>
                            <td>
                                <p>クライアントテスト</p>
                            </td>
                            <td>
                                <p>リリースのスケジュールに基づく</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事