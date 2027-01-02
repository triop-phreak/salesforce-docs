---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69c9a29a478a10af15cb6083bf12bf5d4c2f86dffdd8feb6ff32e6f78928307e
title: エンティティ スナップショットの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/ja-jp/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08423b1d59194e493182eecf3156b9f91e60dcf79af5eaa7b59d337c51ddfeb0
description: エンティティ スナップショットは、サイトを構成するコンテンツ、ユーザー、リレーションシップの表形式のレコードをクラウド管理者に提供します。通常のイベント ログが特定の時点で発生したことを記録するのに対し、エンティティ スナップショットはその時点で存在していたすべてのエンティティの完全な状態を捉えます。エンティティ スナップショットは、アクティビティ ログの S3 統合ではなく、Tableau Cloud Manager (TCM) REST API を介してのみ利用できます。
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# エンティティ スナップショットの使用

エンティティ スナップショットは、サイトを構成するコンテンツ、ユーザー、リレーションシップの表形式のレコードをクラウド管理者に提供します。通常のイベント ログが特定の時点で発生したことを記録するのに対し、エンティティ スナップショットはその時点で存在していたすべてのエンティティの完全な状態を捉えます。エンティティ スナップショットは、アクティビティ ログの S3 統合ではなく、Tableau Cloud Manager (TCM) REST API を介してのみ利用できます。

エンティティ スナップショットを使用すると、導入を監視および最適化したり、コンテンツ管理を自動化したりして、サイトがセキュリティとコンプライアンスの要件を満たしていることを確認できます。

## はじめる前に

- Tableau Enterprise または Tableau+ のライセンスが必要です。
- TCM でクラウド管理者ロールが必要です。
- TCM REST API セッションを認証するには、個人用アクセス トークン (PAT) または統合アクセス トークン (UAT) を構成する必要があります。

## エンティティのスナップショットとイベント ログの比較

エンティティのスナップショットとイベント ログは、どちらも便利な管理ツールですが、その目的は異なります。ご自身のユース ケースに適したデータ型を判断するには、次の点を検討してください。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">エンティティ スナップショット</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">イベント ログ</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>目的</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サイトのコンテンツ、ユーザー、およびリレーションシップの完全な状態を、特定の時点で記録します。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">テナントとサイト全体におけるアクションやアクティビティを、発生した時点で記録します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>更新頻度</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">60分ごと</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau (既定): 1 日</p>
                                <p>Advanced Management、Tableau Enterprise、Tableau+: 15 分未満</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>データ保持期間</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 日</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau (既定): 14 日間</p>
                                <p>Advanced Management、Tableau Enterprise、Tableau+: 最長 365 日</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>形式</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Parquet ファイルとして提供される表形式のデータセット</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JSON テキストファイルとして配信される半構造化イベント レコード</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>アクセス</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau Cloud Manager REST API</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Cloud Manager REST API または Amazon S3</td>
                        </tr>
                    </tbody>
                </table>

## エンティティのスナップショットの取得

エンティティのスナップショットを取得するには、Tableau Cloud Manager REST API の `List entity snapshots for site` と `Get entity snapshots for site` のプラットフォーム データ メソッドを使用します。詳細については、[「プラットフォーム データ」](https://help.tableau.com/current/api/cloud-manager/ja-jp/docs/platform_data.html)を参照してください。

取得プロセスには、次の手順が含まれます。

1. PAT または UAT を使用してセッションを認証する。
2. サイトの LUID (ローカルで一意の識別子) を特定する。
3. スナップショット ファイルのダウンロード URL を生成する。

## スナップショット スキーマについて

各スナップショットのダウンロードにはテーブルのセットが含まれており、各テーブルはワークブック、ユーザー、プロジェクトなど、サイト上の特定のエンティティ タイプを表します。統合やダッシュボードを構築する前に、各テーブルで使用できる属性を理解するには、スキーマ定義を確認してください。エンティティ スナップショット テーブルの完全なリストについては、[エンティティ スナップショット リファレンス](https://help.tableau.com/current/online/ja-jp/activity_log_entity_snapshots_reference.htm)を参照してください。

## スナップショット データの統合

スナップショット ファイルをダウンロードしたら、次の手順を実行してデータをワークフローに保存し、統合します。また、GitHub で利用できるオープンソース ツールである [Tableau Cloud Platform データ ローダー](https://github.com/tableau/tabcloud_platform_data_loader)を使用して、このプロセスを自動化することもできます。

1. **一元化されたストレージへのコピー**: Amazon S3、Azure、Google Cloud Storage などのクラウド リポジトリにファイルをアップロードします。必要に応じてローカルのファイル ストレージを使用することもできます。
2. **データ ウェアハウスへのインポート**: Snowflake、Amazon Redshift、Google BigQuery などのデータ ウェアハウスにデータをインポートします。
3. **監視ダッシュボードの作成**: 履歴スナップショット データを Tableau またはその他の分析ツールのアクティビティ ログ イベントと組み合わせて、コンプライアンスおよびサイト パフォーマンスのダッシュボードを構築します。これらのダッシュボードは、行レベル セキュリティを使用して管理者以外のユーザーと共有することもできます。

エンティティ スナップショットは 60 分ごとに更新され、14 日間保持されます。アクティビティ ログ イベントの更新頻度とデータ保持については、[イベントの更新頻度とデータ保持期間](https://help.tableau.com/current/online/ja-jp/activity_log_overview.htm#update-frequency-and-data-retention)を参照してください。