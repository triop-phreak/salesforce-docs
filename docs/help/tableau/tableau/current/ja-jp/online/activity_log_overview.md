---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dee2a5f0116d9650240633a600f4ce53d034288c303f94df9b34aad69163a90d
title: アクティビティ ログ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/ja-jp/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 583848af64fbd6a5250dbad313f0f5669ade779caeb8e2a4a789d6af979f4ae5
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# アクティビティ ログ

> [!TIP]
> 
> **重要:** 2026 年 3 月 16 日から 3 月 31 日までの間に、Tableau Cloud のアクティビティ ログ機能が Hyperforce に移行しました。必要なポリシーの更新と新しいフォルダー構造の詳細については、「[Hyperforce への移行について](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm#hyperforce-migration)」を参照してください。

Tableau Cloud は、テナントとサイトのアクティビティのイベント ログを JSON テキスト ファイルとして記録します。ライセンス エディションによって、ログへのアクセス方法、更新頻度、データの保持期間が決まります。詳細については、「[イベントの更新頻度とデータ保持期間](#update-frequency-and-data-retention)」を参照してください。

これらのログを使用すると、以下を行うことができます。

- **イベント データの表示と分析:** Tableau Cloud の詳細なイベント データにアクセスすることができ、コンプライアンス情報を収集したり、テナントやサイト上のアクティビティを追跡したりすることができます。すべてのイベントには、タイムスタンプと行為者の ID、および、関連がある場合、影響を与えたたコンテンツの ID が含まれます。
- **パーミッション変更の監査:** コンテンツのパーミッションの変更を追跡および監査します。これには、グループへのユーザーの追加やグループからの削除、プロジェクト間でのコンテンツの移動、コンテンツのパーミッションの明示的な変更などが含まれます。これは、コンプライアンス目的で堅牢な制御を実装するために不可欠です。
- **管理者インサイトの補足:** 管理者インサイトと管理ビューが提供する情報を強化して、サイトのアクティビティと使用状況のメトリクスを追跡します。アクティビティ ログのデータを Splunk や Amazon EventBridge などの監視ツールと統合すると、ログのフィールドをクエリすることにより、ユーザーが実行した最後の 10 件のアクション、コンテンツに対して最後にイベントを実行したユーザー、コンテンツに対する最後のアクションは何であったかなどの質問に答えることができます。アクティビティ ログのデータは、Snowflake、Data Bridge、Google BigQuery などのクラウド データ ウェアハウスにインポートして分析することもできます。

Tableau Enterprise または Tableau+ のライセンスをお持ちの場合は、Tableau Cloud Manager REST API を介してエンティティ スナップショットにアクセスすることもできます。これらは、サイトのコンテンツ、ユーザー、関係の完全な状態をある時点でキャプチャする、個別のデータ型です。エンティティ スナップショットは、アクティビティ ログの S3 統合では利用できません。詳細については、[エンティティ スナップショットの使用](https://help.tableau.com/current/online/ja-jp/activity_log_entity_snapshots.htm)を参照してください。

## アクティビティ ログのイベントへのアクセス

アクティビティ ログに進む前に、Tableau Cloud のさまざまなイベント タイプとそれらにアクセスする方法を理解することが重要です。

### テナント イベント

テナント イベントには、Tableau Cloud Manager (TCM) 内で発生した変更が記録されます。記録されるイベントには、ユーザーのサイト ロールの割り当て、サイト ロールの容量制限の変更、サイト全体のライセンス消費量のモニタリングなどのアクティビティが含まれます。Cloud 管理者のロールを持つユーザーは、TCM REST API のプラットフォーム データ メソッドを使用してテナント イベントを取得できます。詳細については、『TCM REST API レファレンス』の「[プラットフォーム データ](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html)」を参照してください。

テナント イベントの一覧については、[アクティビティ ログのテナント イベント タイプのリファレンス](https://help.tableau.com/current/online/ja-jp/activity_log_tenant_schema.htm)を参照してください。

### サイト イベント

サイト イベントには、Tableau サイト内で発生した変更が記録されます。記録されるイベントには、ログインの成功と失敗、パーミッションの変更、ユーザーによるコンテンツの操作などのアクティビティが含まれます。

サイト イベントを取得する方法は 2 つあります。

- **TCM REST API:** プラットフォーム データ メソッドを使用します。この API を使用するには、Cloud 管理者である必要があります。詳細については、『TCM REST API レファレンス』の「[プラットフォーム データ](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html)」を参照してください。
- **Amazon S3:** 分析のために、ログ データを Amazon S3 (Simple Storage Service) バケットに送信するように、アクティビティ ログを設定します。詳細については、[アクティビティ ログの設定](https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm)を参照してください。

サイト イベントの一覧については、[アクティビティ ログのサイト イベント タイプのリファレンス](https://help.tableau.com/current/online/ja-jp/activity_log_schema.htm)を参照してください。

## イベントの更新頻度とデータ保持期間

ご利用のライセンス エディションに応じて、ログの更新頻度とデータ保持期間の値が異なります。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (既定)</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management、Tableau Enterprise、Tableau+</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>アクセス方法</b>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                    <p>Tableau Cloud Manager REST API</p>
                                    <p>カスタマー管理の Amazon S3 バケット</p>
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>更新頻度</b>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 日</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 分未満</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>データ保持期間</b>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 日</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                    <p>365 日</p>
                                    <ul>
                                        <li>
                                            <p>TCM REST API のプラットフォーム データ メソッドに対するデータ保持は、2025 年 12 月 2 日に開始しました。Tableau ライセンス エディションから Enterprise または Tableau+ ライセンスにアップグレードすると、最大 365 日間の履歴データにアクセスできるようになります。</p>
                                        </li>
                                        <li>
                                            <p>Amazon S3 のデータ保持期間は、S3 ライフサイクル設定に基づいて決定されます。詳細については、 AWS ヘルプの<a href="https://docs.aws.amazon.com/ja-JP/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">「バケットに S3 ライフサイクルを設定する」</a>を参照してください。</p>
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                            </tr>
                        </tbody>
                    </table>

**注:** ログは毎日一括処理され、前日分のアクティビティ ログは通常、真夜中を数時間過ぎた頃に届きます。利用可能時間は、ご利用サイトのポッドのローカル タイム ゾーンに基づきます。たとえば、prod-useast-a でホストされているサイトでは、東部標準時に基づいてログが利用可能になります。

## このセクションの他の記事