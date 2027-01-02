---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8ab79ecae040cfc0cadb8197aaccbad1c3d0c232adde3e9b4d643c1c6a817b0
title: Anypoint Insights の監視メトリクス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/anypoint-insights.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/anypoint-insights
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a906472aaa5e3894e2c863152d69cae989bbd46897ab80852cef8df9ea02c1b9
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# Anypoint Insights の監視メトリクス

Anypoint Monitoring の Anypoint Insights を使用して、デプロイ済み Mule アプリケーションおよび API 実装 (​_エンティティ_​) 全体のパフォーマンスデータと問題を監視します。

- 複数の Mule アプリケーションおよび API 実装のメトリクスを確認します。
    
    最大で過去 7 日間 (Advanced パッケージ) または 24 時間 (Starter パッケージ) の要求、エラー、応答に関する概要メトリクスを取得します。検索条件を使用して、結果を絞り込みます。大部分のチャートデータは、CSV または XSL にダウンロードできます。
- 個別の Mule アプリケーションおよび API 実装に関するメトリクスを確認します。
    
    最大で過去 30 日間の Mule アプリケーションおよび API 実装のレイテンシー、要求、応答、エラー、Mule メッセージ、JVM に関するメトリクスや、ポリシー違反、パフォーマンス、クライアントアプリケーションに関するデータを取得します。大部分のチャートデータは、CSV または XSL にダウンロードできます。

_エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

![Anypoint Insights UI](/mulesoft/current/ja-jp/monitoring/_images/insights.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td>デプロイ済み Mule アプリケーションおよび API 全体のメトリクスの概要を提供するダッシュボード</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td>デプロイメントの環境セレクター (Sandbox や本番など)</td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td>チャートのデータを絞り込む​<a href="#filters">検索条件</a></td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td>デプロイ済み Mule アプリケーションおよび API 全体のパフォーマンス​<a href="#charts-performance">メトリクスおよびトレンド</a></td>
</tr>
<tr>
<td><i class="conum" data-value="5"></i><b>5</b></td>
<td>クリックして特定のデプロイメントの​<a href="#charts-detailed">詳細なメトリクス</a>​を表示できる​<a href="#entities-list">各 Mule アプリケーションおよび API</a>​ のリスト</td>
</tr>
<tr>
<td><i class="conum" data-value="6"></i><b>6</b></td>
<td>チャートでカバーされる時間範囲のセレクター
<div class="paragraph">
<p>このセレクターはすべての Insights ダッシュボードで使用できます。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="7"></i><b>7</b></td>
<td>自動更新が有効になっている場合に表示される自動更新間隔のセレクター
<div class="paragraph">
<p>このセレクターはすべての Insights ダッシュボードで使用できます。</p>
</div></td>
</tr>
</tbody></table>

Anypoint Insights は、​[Anypoint Monitoring メトリクス API](#metrics-api)​ を使用して、チャートに表示されるデータを照会します。Anypoint Insights のデータ集計および保持の制限は、メトリクス API をサポートするサービスから派生します。

## [](#prereqs)始める前に

必要な前提条件:

- Anypoint Insights をサポートするコントロールプレーンの Anypoint Platform アカウント
    
    - [日本クラウド](https://jp1.platform.mulesoft.com/monitoring)​と [カナダクラウド](https://ca1.platform.mulesoft.com/monitoring)
    - [US クラウド](https://anypoint.mulesoft.com/monitoring)​と [EU クラウド](https://eu1.anypoint.mulesoft.com/monitoring)
- サポート対象バージョンの Mule Runtime Engine で実行されていて、次のサポート対象にデプロイされている Mule アプリケーションまたは API (​[Mule ゲートウェイ API または Flex Gateway API](https://docs.mulesoft.com/jp/gateway-home/)​) ([Mule Runtime Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb)を参照)
    
    - CloudHub 2.0
    - CloudHub
    - ハイブリッド
    - Runtime Fabric
- カナダクラウドと日本クラウドの場合
    
    - Mule Runtime から Anypoint Platform にアクセスできるようにします。これにより、Anypoint Monitoring でエンティティメトリクスを表示できます。
        
        案内については、[Configuring Mule to Access Anypoint Platform Control Planes](https://docs.mulesoft.com/control-planes/configuring-mule-control-planes)を参照してください。
    - これらのクラウドでサポートされている Runtime Fabric 機能については、​[「Features Supported on Hyperforce (Hyperforce でサポートされている機能)」](https://docs.mulesoft.com/hyperforce/#features-supported-on-hyperforce)​を参照してください。
- Anypoint Monitoring に対する「Monitoring Viewer (Monitoring 閲覧者)」権限とアプリケーションおよび API に必要な権限 ([Anypoint Monitoring の権限の管理](https://docs.mulesoft.com/jp/monitoring/am-permissions) を参照)

## [](#monitor-deployments)デプロイメントを監視する

選択されたビジネスグループと環境内の Mule アプリケーションおよび API を監視します。

1. [始める前に](#prereqs)​の前提条件を満たします。
2. Anypoint Platform にログインし、Anypoint Monitoring に移動します。
3. Anypoint Insights を開き、環境 (設計、本番、または Sandbox など) を設定します。
    
    案内については、​[環境を変更する](#change-environment)​を参照してください。
4. **\[Entities List (エンティティリスト)\]**​ で属する別のビジネスグループのデプロイメントを取得するには、そのビジネスグループを選択します。
    
    案内については、​[ビジネスグループを変更する](#change-bg)​を参照してください。
5. チャートで取得される期間を設定します。
    
    案内については、​[期間によるデータの絞り込み](#filter-by-time)​を参照してください。
6. 必要に応じてチャートに表示されるデプロイメントデータを絞り込み、関心領域に焦点を絞ります。
    
    案内については、​[デプロイメントデータの絞り込み](#filter-by-data)​を参照してください。
7. 特定のアプリケーションまたは API の追加のメトリクスを取得する手順は、次のとおりです。
    
    1. **\[Entities List (エンティティリスト)\]**​ で名前を見つけてクリックします。
        
        **\[Started (開始済み)\]**​ 状態のアプリケーションと ​**\[Active (アクティブ)\]**​ 状態の API がリストされます。
    2. **\[View Entity Metrics (エンティティメトリクスを表示)\]**​ をクリックします。次に例を示します。
        
        ![デプロイメントメトリクスの概要](/mulesoft/current/ja-jp/monitoring/_images/insights-entity-clicked.png)
    3. チャートでエンティティのメトリクスを確認します。次に例を示します。
        
        ![デプロイ済みアプリケーションまたは API のダッシュボード](/mulesoft/current/ja-jp/monitoring/_images/insights-deployment-charts.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td>Mule アプリケーションおよび API 実装の詳細ページ</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td>詳細なメトリクスが表示されているチャート
<div class="paragraph">
<p>詳細なメトリクスは、​<a href="#entity-metrics-apps">Mule アプリケーション</a>​および ​<a href="#entity-metrics-apis">API 実装</a>​に固有のダッシュボードで使用できます。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td>チャートでカバーされる時間範囲のセレクター
<div class="paragraph">
<p>デフォルトでは、特定のエンティティに関する詳細なメトリクスが表示されるダッシュボードの日付期間は、​<strong>Anypoint Insights</strong>​ の概要のクロスエンティティチャートで選択された期間と一致します。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td>自動更新が有効になっている場合に表示される自動更新間隔のセレクター
<div class="paragraph">
<p>デフォルトでは、特定のエンティティに関する詳細なメトリクスが表示されるダッシュボードの自動更新間隔は、​<strong>Anypoint Insights</strong>​ の概要のクロスエンティティチャートの期間の間隔と一致します。</p>
</div></td>
</tr>
</tbody></table>

## [](#filters)デプロイメント全体の監視データの絞り込み

デプロイメントの詳細 (デプロイメント種別など) や時間範囲で ​**Anypoint Insights**​ チャートのデータを絞り込むことができます。

- [デプロイメントデータの絞り込み](#filter-by-data)
- [期間によるデータの絞り込み](#filter-by-time)

### [](#filter-by-data)デプロイメントデータの絞り込み

1 つ以上の検索条件を使用してチャートのデータを絞り込みます。検索条件では、演算子 ​`=`​ および ​`IN`​ がサポートされています。複数検索条件を設定できます。たとえば、次の検索条件では CloudHub 2.0 にデプロイされた Mule アプリケーションが返されます。

entity\_type = 'APP' deployment\_type = 'CLOUDHUB2'

次の表に、サポートされている検索条件を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 10%;">
<col style="width: 80%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">検索条件</th>
<th class="tableblock halign-left valign-top">演算子</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>deployment_type</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>=</code>​、​<code>IN</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント対象 (CloudHub 2.0 (​<strong>CLOUDHUB2</strong>​) や Runtime Fabric (​<strong>RTF</strong>​) などの) で絞り込みます。次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>deployment_type IN ['CLOUDHUB2', 'RTF']</pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>entity_type</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>=</code>​、​<code>IN</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメント種別 (​<strong>APP</strong>​ または ​<strong>API</strong>​) で絞り込みます。次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>entity_type = 'APP'`</pre>
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>entity</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>=</code>​、​<code>IN</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定のアプリケーションまたは API デプロイメントで絞り込みます。次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>entity IN ['99aea888-77de-6e06-5c55-d1234de56789', '09f99999-888d-7b77-6da5-bebd43210fc1']</pre>
</div>
</div></div></td>
</tr>
</tbody>
</table>

`IN`​ では、配列のカンマ区切り要素に対する完全一致が取得されます。

### [](#filter-by-time)期間によるデータの絞り込み

期間セレクター (この例では​[項目 6](#dashboard-overview)​) を使用して、特定の期間 (過去 15 分または過去 24 時間など) に収集されたデータポイントを表示します。設定は、​**Anypoint Insights**​ の概要のすべてのデータ (​**\[Entities List (エンティティリスト)\]**​ の項目を含む) に適用されます。

ページにデータが表示されない場合、選択された時間範囲が正しいことを確認してください。

## [](#change-environment)環境を変更する

Anypoint Insights のチャートには、特定の環境 (本番や Sandbox など) に関するメトリクスが表示されます。

現在の環境またはデフォルト環境を変更する手順は、次のとおりです。

1. Anypoint Monitoring から Anypoint Insights を開きます。
2. 新しい環境を設定する手順は、次のとおりです。
    
    - デフォルトを変更せずに環境を選択するには、Anypoint Monitoring の環境セレクターを使用します。次に例を示します。
        
        ![Anypoint Monitoring の環境セレクター](/mulesoft/current/ja-jp/monitoring/_images/insights-environment-selector.png)
    - デフォルト環境を選択する手順は、次のとおりです。
        
        1. プロファイルアイコン (この例では、​[項目 2](#profile)​ を参照) をクリックします。
        2. プロファイルの名前を選択して、アクセス管理の ​**\[Settings (設定)\]**​ を開きます。
        3. **\[Settings (設定)\]**​ で、Anypoint Monitoring の選択されたビジネスグループでデフォルトで表示される環境を選択します。次に例を示します。
            
            ![アクセス管理のデフォルトセレクター](/mulesoft/current/ja-jp/monitoring/_images/insights-default-selector.png)
        4. Anypoint Monitoring に戻り、新しいビジネスグループ設定を確認します。
            
            必要に応じて、ページを更新します。

## [](#change-bg)ビジネスグループを変更する

Anypoint Insights のチャートには、特定のビジネスグループのデプロイメントに関するメトリクスが表示されます。複数のビジネスグループに属する場合、選択されているグループや、Anypoint Monitoring でデフォルトで選択されるビジネスグループを変更できます。

![ビジネスグループの選択オプション](/mulesoft/current/ja-jp/monitoring/_images/insights-business-group-change.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>ビジネスグループセレクター</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>デフォルトを選択するユーザープロファイル</td></tr></tbody></table>

ビジネスグループ設定を変更する手順は、次のとおりです。

1. Anypoint Monitoring から Anypoint Insights を開きます。
2. 新しいビジネスグループを設定する手順は、次のとおりです。
    
    - デフォルトを変更せずにビジネスグループを選択するには、Anypoint Insights のビジネスグループセレクターを使用します。
    - デフォルトビジネスグループを選択する手順は、次のとおりです。
        
        1. プロファイルアイコン (この例では、​[項目 2](#profile)​ を参照) をクリックします。
        2. プロファイルの名前を選択して、アクセス管理の ​**\[Settings (設定)\]**​ を開きます。
        3. アクセス管理の ​**\[Settings (設定)\]**​ で、デフォルトとして使用するビジネスグループを選択します。次に例を示します。
            
            ![アクセス管理のデフォルトセレクター](/mulesoft/current/ja-jp/monitoring/_images/insights-default-selector.png)
        4. Anypoint Monitoring に戻り、新しいデフォルト設定を確認します。
            
            必要に応じて、ページを更新します。

## [](#download-chart-data)チャートデータをダウンロードする

Anypoint Insights で一連のチャートを開いたら、チャートのダウンロードメニューでメトリクスをダウンロードできます。

1. チャートの ​![](/mulesoft/current/ja-jp/monitoring/_images/more-menu-vert-ellipsis.png)​ (​**\[More (その他)\] メニュー**​) をクリックして、ダウンロードメニューを開きます。
2. メトリクスのファイル形式を選択します。
    
    - **Download as CSV (CSV としてダウンロード)**
    - **Download as XLS (XLS としてダウンロード)**

## [](#insights-チャートのリファレンス)Insights チャートのリファレンス

Anypoint Insights チャートの監視データについて

- [パフォーマンスメトリクスおよびトレンド](#charts-performance)
- [エンティティリスト](#entities-list)
- [Application Details (アプリケーション詳細)](#entity-metrics-apps)
- [API Details (API 詳細)](#entity-metrics-apis)

_エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

### [](#charts-performance)パフォーマンスメトリクスおよびトレンド

**パフォーマンスメトリクス**​および​**パフォーマンストレンド**​では、エンティティ全体のインサイトが提供されます。

- [パフォーマンスメトリクス](#performance-metrics-overview)
- [パフォーマンストレンド](#performance-trends-overview)

#### [](#performance-metrics-overview)パフォーマンスメトリクス

エンティティ全体の概要パフォーマンスメトリクスを監視します。 _エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Total Entities (エンティティ総数)

エンティティの総数

Entities with Errors (エラーのあるエンティティ)

エラーが発生したエンティティの総数

- API 実装の場合、このメトリクスによってエラーを識別する HTTP 状況コード (​`404`​ や ​`502`​ など) が計数されます。
- Mule アプリケーションの場合、このメトリクスによってエラーを示す応答コード (​`FAILED`​ など) を数えます。

Total Requests (要求総数)

リストされたエンティティへの要求の総数

Error Rate (エラー率)

要求エラーのあるエンティティの場合、その比率は、要求エラーの総数 / 要求の総数になります。

たとえば、​_API A_​ への要求の総数は 5 個で、そのうち 1 個の要求でエラーが発生し、​_App B_​ への要求の総数は 5 個で、そのうち 2 個の要求でエラーが発生するとします。この場合、エラー率は 3/10、つまり 30% になります。

#### [](#performance-trends-overview)パフォーマンストレンド

エンティティ全体の経時的な概要パフォーマンスを監視します。 _エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Entities with Slow Response Times (応答時間の遅いエンティティ)

応答時間の最も遅いエンティティの応答時間 (ミリ秒)

このメトリクスでは、(最も長い時間から最も短い時間の範囲で計算される) 応答時間のパーセンタイル値を使用して、応答時間の最も遅いエンティティを識別します。​**\[p99\]**​ (デフォルト)、​**\[p95\]**​、​**\[p90\]**​、または ​**\[p75\]**​ を選択できます。

Error Volume (エラー量)

エンティティで発生した経時的なエラーの数

- API 実装の場合、このメトリクスによって HTTP エラーコード (​`404`​ や ​`502`​ など) が計数されます。
- Mule アプリケーションの場合、このメトリクスによってエラー応答コード (​`FAILED`​ など) が計数されます。

Request Volume (要求量)

エンティティの経時的な要求の数

### [](#entities-list)エンティティリスト

個別の Mule アプリケーションおよび API (​_エンティティ_​) に関する重要なメトリクスを確認し、エンティティの名前をクリックして、エンティティの詳細なチャートを取得します。 _エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

include::partial$include-insights-charts.adoc\[tags="data-scope"\] The entities belong to the selected [business group](#change-bg).

**\[Entities List (エンティティリスト)\]**​ には、次のメトリクスが表示されます。

Entity Name (エンティティ名)

エンティティの名前

Entity Type (エンティティ種別)

エンティティの種別 (​**\[API\]**​ や ​**\[Application (アプリケーション)\]**​ (Mule アプリケーション) など)

Request Volume (要求量)

このエンティティへの要求の総数

Response Time (p99) (応答時間 (p99))

このエンティティへの 99 パーセンタイルの要求の応答時間 (ミリ秒)

この応答時間は、このエンティティのすべての応答時間の 99% より大きいです。

Error Rate (エラー率)

エラーになったこのエンティティへの要求の割合

Deployment Type (デプロイメント種別)

このエンティティのデプロイメント対象 (​**CloudHub 2.0**​ や ​**Runtime Fabric**​ など)

### [](#entity-metrics-apps)Application Details (アプリケーション詳細)

Anypoint Monitoring では、サポート対象にデプロイされた個別の Mule アプリケーションに関する詳細が提供されます。

- [Mule アプリケーションメトリクス](#entity-metrics-app-header)
- [Mule アプリケーションの概要メトリクス](#entity-metrics-app-overview)
- [Mule アプリケーションの要求メトリクス](#entity-metrics-app-requests)
- [Mule アプリケーションのエラーメトリクス](#entity-metrics-app-errors)
- [Mule アプリケーションの JVM メトリクス](#entity-metrics-app-jvm)

_エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

#### [](#entity-metrics-app-header)Mule アプリケーションメトリクス

概要メトリクスは、個別の Mule アプリケーションの ​**\[Application Details (アプリケーション詳細)\]**​ ダッシュボードで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Type (種別)

Mule アプリケーション種別 (​**アプリケーション**​)

Status (状況)

Mule アプリケーションが実行中か、他の​[状態](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications#status_states)​かを示す状況コード

このコードは Runtime Manager から取得されます。

URL

このデプロイ済み Mule アプリケーションの URL

Runtime (ランタイム)

この Mule アプリケーションの Mule Runtime Engine バージョン

Replicas (レプリカ)

この Mule アプリケーションの仮想コアの割合と数 (例: **0.1 vCore x 1**​ (= 1 vCore の 10%))

Last Updated (最終更新)

この Mule アプリケーションの最後の更新または再デプロイメントの日時スタンプ

#### [](#entity-metrics-app-overview)Mule アプリケーションの概要メトリクス

概要メトリクスが表示されるチャートは、Anypoint Insights の Mule アプリケーションの ​**\[Overview (概要)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Average Latency (平均レイテンシー)

このエンティティへの要求の平均レイテンシー (ミリ秒 (ms))

P95 Latency (P95 レイテンシー)

このエンティティへの 95 パーセンタイル (p95) 要求の平均レイテンシー値 (ミリ秒 (ms))

Total Requests Volume (要求総量)

このエンティティへの要求の総数

Mule Messages Volume (Mule メッセージ量)

このアプリケーションの Mule メッセージ数

Mule については、[Mule Event Structure](https://docs.mulesoft.com/mule-runtime/latest/about-mule-event)を参照してください。

Request Latency (要求レイテンシー)

平均要求、および p90、p95、p99 パーセンタイル要求の特定時点のレイテンシー (ミリ秒 (ms))

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Inbound Request Volume (インバウンド要求量)

特定時点のこのアプリケーションへのインバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Failed Inbound Request Volume (失敗インバウンド要求量)

特定時点の失敗インバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Mule Messages (Mule メッセージ)

特定時点のこの Mule アプリケーションの Mule メッセージ数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Mule については、[Mule Event Structure](https://docs.mulesoft.com/mule-runtime/latest/about-mule-event)を参照してください。

#### [](#entity-metrics-app-requests)Mule アプリケーションの要求メトリクス

要求メトリクスが表示されるチャートは、Anypoint Insights の Mule アプリケーションの ​**\[Requests (要求)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Inbound Request Volume (インバウンド要求量)

応答時間またはプロトコルでグループ化できるインバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Outbound Request Volume (アウトバウンド要求量)

応答時間、プロトコル、またはアウトバウンド要求が最も多い 20 個のホスト (オブジェクトストアや ​`cloudhub.io`​ など) でグループ化できるアウトバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Request Latency by Endpoint (エンドポイント別要求レイテンシー)

エンドポイント別のインバウンドまたはアウトバウンドレイテンシー (ミリ秒)

テーブルでは、要求の平均レイテンシーとレイテンシー値 (p50、p75、p90、p95、p99 パーセンタイル) が取得されます。

#### [](#entity-metrics-app-errors)Mule アプリケーションのエラーメトリクス

エラーメトリクスが表示されるチャートは、Anypoint Insights の Mule アプリケーションの ​**\[Errors (エラー)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Failed Outbound Request Volume (失敗アウトバウンド要求量)

特定時点の失敗アウトバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Top 20 Failed Requests by Total Count (上位 20 個の失敗要求の総数)

失敗要求が最も多い 20 個のエンドポイントへのインバウンドまたはアウトバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Top 20 Failed Outbound Requests by Total Count (上位 20 個の失敗アウトバウンド要求の総数)

失敗要求が最も多い 20 個のエンドポイントへの失敗アウトバウンド要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

#### [](#entity-metrics-app-jvm)Mule アプリケーションの JVM メトリクス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能は、Anypoint Platform の日本およびカナダクラウドインスタンスでのみ使用できます。"></span>​ 使用可能状況: 現時点では、Anypoint Platform の日本およびカナダクラウドインスタンスのみ</p></td>
</tr>
</tbody>
</table>

JVM メトリクスが表示されるチャートは、Anypoint Insights の Mule アプリケーションの ​**\[JVM\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Old Gen GC Count (旧世代の GC 数)

旧世代の Java ガベージコレクションが行われた回数の合計

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Old Gen GC Duration (旧世代 GC 期間)

旧世代の Java ガベージコレクションにかかった時間

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Young Gen GC Count (新世代 GC 数)

新世代の Java ガベージコレクションが行われた回数の合計

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Young Gen GC Duration (新世代 GC 期間)

新世代の Java ガベージコレクションにかかった時間

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Heap Committed (ヒープコミット済み)

JVM によってヒープで使用できることが保証されているメモリの量

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Heap Usage (ヒープ使用量)

使用された物理メモリの量

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Thread Count (スレッド数)

現在 JVM を実行しているアクティブなスレッドの数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Committed Virtual Memory (コミット済み仮想メモリ)

オペレーティングシステムによって JVM で使用できることが保証されている仮想メモリの量

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

CPU Utilization (CPU 使用率)

CPU の稼働は合計 CPU 時間の割合として表されます。

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

### [](#entity-metrics-apis)API Details (API 詳細)

Anypoint Monitoring では、サポート対象にデプロイされた個別の API 実装に関する詳細が提供されます。

- [API 実装メトリクス](#entity-metrics-api-header)
- [API 実装の概要メトリクス](#entity-metrics-api-overview)
- [API 実装の要求メトリクス](#entity-metrics-api-requests)
- [API 実装のエラーメトリクス](#entity-metrics-api-errors)
- [API 実装のパフォーマンスメトリクス](#entity-metrics-api-performance)
- [API 実装のクライアントアプリケーションメトリクス](#entity-metrics-api-client-apps)

_エンティティ_​は、Anypoint Insights に表示されるデータを生成するデプロイ可能な単位 (Mule アプリケーションや API 実装など) です。

#### [](#entity-metrics-api-header)API 実装メトリクス

概要メトリクスは、個別の API 実装の ​**\[API Details (API 詳細)\]**​ ダッシュボードで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Type (種別)

API 実装種別 (​**API**​)

Status (状況)

ガバナンスポリシーや SLA 層が機能する (​**\[Active (アクティブ)\]**​) か、否かを示す状況コード

すべてのコードについては、API Manager ドキュメントの​[追跡登録状況](https://docs.mulesoft.com/jp/api-manager/latest/latest-overview-concept#what-api-manager-looks-like)​に関する情報を参照してください。

Implementation URL (実装 URL)

デプロイされた API インテグレーションの URL

Runtime Version (ランタイムバージョン)

API 実装で使用される Mule ゲートウェイまたは Flex Gateway ランタイムバージョン

API Instance ID (API インスタンス ID)

Flex Gateway または API ゲートウェイランタイムに組み込まれている API 実装のインスタンス識別子

API Version (API バージョン)

API 実装のバージョン

詳細は、[API インスタンスの管理](https://docs.mulesoft.com/jp/api-manager/latest/api-instance-landing-page)を参照してください。

#### [](#entity-metrics-api-overview)API 実装の概要メトリクス

概要メトリクスが表示されるチャートは、Anypoint Insights で監視できる各 API 実装の ​**\[Overview (概要)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Average Latency (平均レイテンシー)

このエンティティへの要求の平均レイテンシー (ミリ秒 (ms))

P95 Latency (P95 レイテンシー)

このエンティティへの 95 パーセンタイル (p95) 要求の平均レイテンシー値 (ミリ秒 (ms))

Total Requests Volume (要求総量)

このエンティティへの要求の総数

Policy Violations (ポリシー違反)

API ポリシー違反が原因で拒否された要求の総数

ポリシーについては、[API Manager でのゲートウェイポリシー](https://docs.mulesoft.com/jp/api-manager/latest/manage-policies-overview)を参照してください。

Request Latency (要求レイテンシー)

特定時点のこの API への要求のレイテンシー (ミリ秒)

チャートには、平均レイテンシーと p90、p95、p99 パーセンタイルの値が表示されます。

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Request Volume (要求量)

特定時点のこの API への要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Failed Requests (失敗した要求)

特定時点のこの API への失敗要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Policy Violations (ポリシー違反)

API ポリシー違反が原因で拒否された特定時点の要求の総数

ポリシーについては、[API Manager でのゲートウェイポリシー](https://docs.mulesoft.com/jp/api-manager/latest/manage-policies-overview)を参照してください。

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

#### [](#entity-metrics-api-requests)API 実装の要求メトリクス

要求メトリクスが表示されるチャートは、Anypoint Insights で監視できる各 API 実装の ​**\[Requests (要求)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Request Volume by HTTP Method (HTTP メソッド別要求量)

要求に使用された HTTP メソッドでグループ化された、特定時点の要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Request Volume by Response Code (応答コード別要求量)

応答コード (​**2xx**​ など) でグループ化された、特定時点の要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Request Volume by Top N paths (上位 N 個のパスの要求量)

要求が最も多い 20 個のエンドポイントの特定時点の要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

#### [](#entity-metrics-api-errors)API 実装のエラーメトリクス

エラーメトリクスが表示されるチャートは、Anypoint Insights で監視できる各 API 実装の ​**\[Errors (エラー)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Failed Requests Volume by HTTP Method (HTTP メソッド別失敗要求量)

HTTP メソッドでグループ化された、特定時点の失敗要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Failed Requests Volume by Response Code (応答コード別失敗要求量)

応答コード (​**2xx**​ など) でグループ化された、特定時点の失敗要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Failed Requests by Top N Paths (上位 N 個のパスの失敗要求数)

要求が最も多い 20 個のエンドポイントの特定時点の失敗要求の総数

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

#### [](#entity-metrics-api-performance)API 実装のパフォーマンスメトリクス

パフォーマンスメトリクスが表示されるチャートは、Anypoint Insights で監視できる各 API 実装の ​**\[Performance (パフォーマンス)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Top 20 Paths by Average Response Time (上位 20 個のパスの平均応答時間)

要求が最も多い 20 個のエンドポイントの平均応答時間

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

Top 20 Paths by 95th Percentile Response Time (上位 20 個のパスの 95 パーセンタイル応答時間)

要求が最も多い 20 個の各エンドポイントの 95 パーセンタイル値

このチャートのデータは、CSV または XSL ファイルでダウンロードできます。

#### [](#entity-metrics-api-client-apps)API 実装のクライアントアプリケーションメトリクス

クライアントアプリケーションメトリクスが表示されるチャートは、Anypoint Insights で監視できる各 API 実装の ​**\[Client Applications (クライアントアプリケーション)\]**​ タブで使用できます。

メトリクスのスコープは、選択された環境、期間、クエリ​[検索条件](#filters)​によって異なります。

Request Volume by Location (場所別要求量)

世界各地への要求数が含まれるマップ

マップ上の要求量の数値をクリックすると、詳細を取得できます。

## [](#data-collection)Anypoint Monitoring チャートのデータ収集期間

Anypoint Monitoring チャートには、設定可能な日時範囲 (過去 15 分、時間、週、カスタム日時範囲など) のデータが表示されます。

- [Anypoint Monitoring チャートのデータポイント](#automatic-interval)
- [Anypoint Monitoring でメトリクスを収集する方法](#data-collection-intervals)

### [](#automatic-interval)Anypoint Monitoring チャートのデータポイント

Anypoint Monitoring チャートでは、横軸の ​**\[Time (時間)\]**​ に沿ってデータがデータポイントに集計されます。チャートのデータの時間単位が必要な時間単位よりも長いまたは短い場合、チャートで取得される時間範囲を絞り込むか拡大してください。または、​[メトリクス API](#metrics-api)​ を使用して、API の制限内でデータを集計することもできます。

### [](#data-collection-intervals)Anypoint Monitoring でメトリクスを収集する方法

Anypoint Monitoring エージェントは 1 分ごとにメトリクスを収集して集計するため、1 分がデプロイメントのダッシュボードで調査できる可能な最短の増分時間単位です。メトリクスの収集は任意の分のランダムな秒に開始され、以降の分の同じ秒に繰り返されます。たとえば、エージェントがメトリクスを 12:00:15 に収集すると、12:01:15、12:02:15、以降同様の時間にメトリクスを再度収集します。

Mule アプリケーション内では、コネクタへのコールのメトリクスとコネクタからのコールのメトリクスでは、開始秒が異なります。たとえば、ポート 8080 へのインバウンドコールのメトリクスが 12:00:45、12:01:45、12:02:45 に収集され、エンドポイントへのアウトバウンドコールのメトリクスが 12:00:23、12:01:23、12:02:23 に収集される場合があります。 インバウンドコールのメトリクスの収集は、アウトバウンドコールのメトリクスとは、1 分間の異なる秒に実行されるため、任意の 1 分に報告されるインバウンドコールの合計数とアウトバウンドコールの合計数が異なる可能性があります。たとえば、アプリケーション A で 12:05 に 10 個のアウトバウンドコールが報告された場合、アプリケーション B では、対応するインバウンドコールの合計数が 12:04 と 12:05 の時間枠間または 12:05 と 12:06 の時間枠間で分割されて報告される可能性があります (つまり、12:04 に 4 個のコール、12:05 に 6 個のコール (合計で 10 個のコール) が報告される可能性があります)。

## [](#metrics-api)メトリクス API

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能は、すべてのサブスクリプション層で使用できます。"></span>​ 使用可能状況: この機能は、すべてのサブスクリプション層で使用できます。</p></td>
</tr>
</tbody>
</table>

Anypoint Insights は、Anypoint Monitoring メトリクス API を使用して、チャートで使用されるデータのクエリを送信します。この API を使用して、必要なデータを照会できます。

年齢ベースのデータ集計の制限により、メトリクスデータの取得で使用できる最小間隔が決まります。

- 7 日以内のデータは、1 分の最小間隔で使用できます。
- 7 日より古いのデータは、5 分の最小間隔で使用できます。

API を使用してデータ保持に関する情報を取得するには、Anypoint Exchange の API ドキュメント [「Anypoint Monitoring Metrics API (Anypoint Monitoring メトリクス API)」](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/metrics-api/)​を参照してください。