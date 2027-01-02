---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 07a6849494d1898b5a551eb772d4102118b5de705ca79066631dc3a73724fd63
title: Anypoint Monitoring の基本アラートのセットアップ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/basic-alerts.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/basic-alerts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b6166b899f7bf417e5e92b4b62f81f5a9bb9a1d0eedf0f7d347758a7b002bc1e
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# Anypoint Monitoring の基本アラートのセットアップ

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

サーバー、Mule アプリケーション、および API の基本アラートをセットアップできます。アラートは、測定しているメトリクスが指定されたしきい値を超えたらメール通知をトリガーします。

次のメトリクスに対応する基本アラートを作成できます。

- オンプレミスサーバー、サーバーグループ、サーバークラスター、Anypoint Runtime Fabric または CloudHub にデプロイされたアプリケーションの場合:
    
    - CPU Utilization (CPU 使用率)
    - Memory Utilization (メモリ使用量)
    - Thread Count (スレッド数)
- ハイブリッド、Anypoint Runtime Fabric、CloudHub アプリケーションの場合:
    
    - Message count (メッセージ数)
    - Message error count (メッセージエラー数)
    - Message response time (メッセージ応答時間)
- API の場合:
    
    - Total request count (合計要求数)
    - Average response time (平均応答時間)
    - Response codes (応答コード)
    - Policy violations (ポリシー違反)

通常、基本アラートでは、インシデントから 5 ～ 15 分以内にメールがトリガーされます。ただし、基本アラートのタイムスタンプはインシデントの実際の時間を反映します。

## [](#基本アラートを作成する)基本アラートを作成する

基本アラートを作成するときに、基本アラートの提供元を選択したり、基本アラートがトリガーされる条件を設定したり、基本アラートのトリガーの通知を受信するメールアドレスを指定したりできます。

基本アラートを作成する手順は、次のとおりです。

1. \[Anypoint Monitoring\] に移動します。
2. サイドバーから、​**\[Alerts (アラート)\]**​ をクリックします。
3. **\[+ New Alerts (+ 新規アラート)\]**​ ボタンをクリックします。
4. **\[Basic alert (基本アラート)\]**​ をクリックします。
5. **\[Add basic alert (基本アラートを追加)\]**​ ウィンドウで、基本アラートの作成に必要な情報を入力します。
    
    - **Alert name (アラート名)**
        
        アラートの一意のわかりやすい名前。
        
        **\[Name (名前)\]**​ は 40 文字に制限されます。
    - **Severity level (重要度レベル)**
        
        アラートの重要度: **\[Critical (重大)\]**​、​**\[Warning (警告)\]**​、​**\[Info (情報)\]**​。 ​[アラートの重要度](#alert-severity)​を参照してください。
    - **Source Type (提供元種別)**
        
        アラートの提供元: アプリケーション、サーバー、または API。
    - **Environment name (環境名)**
        
        リソースがデプロイされている環境の名前。
    - **\[Resource name (リソース名)\]**​ (アプリケーション)、​**\[Server name (サーバー名)\]**​ (サーバー)、​**\[API\]**​ (API)
        
        アラートを適用するアプリケーション、サーバー、または API。
        
        API の場合、API バージョンも指定する必要があります。API のアクティブなバージョンのみを選択できます。非アクティブな API ではメトリクスは送信されません。
    - **Metric (メトリクス)**
        
        アラートをトリガーする条件。
        
        [アラート条件](#alert-conditions)​を参照してください。
    - **Subject (件名)**
        
        アラートがトリガーされたときに送信されるアラートメールの件名。
        
        件名には変数を含めることができます。 [変数定義](#alert-variables)​を参照してください。
    - **Message (メッセージ)**
        
        アラートがトリガーされたときに送信されるメールの本文テキスト
        
        メッセージ本文には変数を含めることができます。 [変数定義](#alert-variables)​を参照してください。
    - **Recipients (受信者)**
        
        アラートメールの受信者。
        
        最大 20 個のプラットフォームユーザー ID を選択し、最大 20 個のメールアドレスを入力できます。アラート受信者のメールアドレスを追加または変更すると、アラートがトリガーされるまでアラート受信者にメールは送信されません。
6. **\[Create (作成)\]**​ をクリックします。

### [](#alert-severity)アラートの重要度

基本アラートには次の重要度のレベルが使用できます。

Info (情報)

トリガーされた時点で直ちに対応する必要がないアラートに割り当てられる可能性があります。この重要度は、メトリクスを受動的に監視する必要があることを示しています。

Warning (警告)

トリガーされた時点で直ちに対応する必要があるアラートに割り当てられる可能性があります。この重要度は、アラートを綿密に監視する必要があることを示しています。

Critical (重大)

トリガーされた時点で直ちに対応する必要があるアラートに割り当てられている可能性があります。この重要度は、アラートに直ちに対応する必要があることを示しています。

### [](#alert-conditions)アラート条件

基本アラートの場合、アラート条件はメトリクス、演算子、および条件を満たしている期間で構成されます。

#### [](#アプリケーションメトリクス)アプリケーションメトリクス

アプリケーションのアラートが作成された場合、次のメトリクスを使用できます。

Message count (メッセージ数)

正常に処理された Mule メッセージの総数。

Message error count (メッセージエラー数)

フロー内で例外を返した Mule メッセージの総数。

Message response time (メッセージ応答時間)

メッセージの応答時間 (ミリ秒)。

CPU Utilization (CPU 使用率)

仮想マシンで使用された CPU の割合 (パーセント)。このメトリクスには、すべてのプロセスが含まれます。

このメトリクスは、CloudHub または Anypoint Runtime Fabric にデプロイされたアプリケーションでのみ使用できます。

Memory Utilization (メモリ使用量)

使用されたヒープの割合 (パーセント)

このメトリクスは、CloudHub または Anypoint Runtime Fabric にデプロイされたアプリケーションでのみ使用できます。

Anypoint Monitoring は、ヒープ使用状況を追跡し、​`heap_used`​/​`heap_total`​ の値に基づいてメモリアラートをトリガーします。​`heap_total`​ は、CloudHub の Mule アプリケーションに割り当てられた最大ヒープメモリとは異なります。たとえば、0.2 vCore は最大ヒープメモリが 1 GB であることを示しますが (​[CloudHub ワーカー](https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers)​の表を参照)、​`heap_total`​ の値は 1GB ではありません。​`heap_total`​ は、JVM がヒープメモリ (オブジェクトが作成および保存される場所) に使用できる最大メモリ量です。Java では、この値はメモリフラグメント、ガベージコレクション、およびその他のメモリ管理機能に応じて動的に変化します。\[JVM Heap Total Memory (JVM ヒープ合計メモリ)\] の値についての詳細は、[dashboard-config-ref.adoc#metrics\_advanced](https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref#metrics_advanced)を参照してください。

Thread Count (スレッド数)

使用されたスレッドの総数。

このメトリクスは、CloudHub または Anypoint Runtime Fabric にデプロイされたアプリケーションでのみ使用できます。

#### [](#server-metrics-サーバーメトリクス)Server Metrics (サーバーメトリクス)

サーバー、サーバーグループ、またはサーバークラスターのアラートが作成された場合、次のメトリクスを使用できます。

CPU Utilization (CPU 使用率)

使用された CPU の割合 (パーセント)。

Memory Utilization (メモリ使用量)

使用されたメモリの割合 (パーセント)。

Thread Count (スレッド数)

使用されたスレッドの総数。

#### [](#api-メトリクス)API メトリクス

API のアラートが作成された場合、次のメトリクスを使用できます。

Total request count (合計要求数)

選択された時間範囲での特定の API に対する要求数の合計。

データは 1 分ごとの増分量となります。

Average response time (平均応答時間)

選択された期間での特定の API に対する要求への応答時間の平均。

データは 1 分ごとの増分量となります。

Response codes (応答コード)

選択された期間で発生した HTTP 応答コードの合計数。

次のコードを最大 10 個選択します: 301、400、401、402、403、404、405、408、409、410、411、412、413、415、416、417、420、422、429、500、502、503、504、504、510、511

Policy violation (ポリシー違反)

アラート条件で選択したポリシー違反を返した要求数の合計。

選択した API に関連付けられたポリシーを選択します。選択した API にポリシーがない場合、リストは空になります。

#### [](#演算子)演算子

アラート条件の ​_\[operator (演算子)\]_​ 部分は、測定しているメトリクスに対して使用されるロジックです。次の演算子を使用できます。

- Above (上回る)
- Above or equal (上回るまたは等しい)
- Equal (等しい)
- Below or equal (下回るまたは等しい)
- Below (下回る)

#### [](#time-period-期間)Time Period (期間)

_\[time period (期間)\]_​ では、演算子と選択された値を使用して定義された条件に基づいて、メトリクスが有効である期間を指定します。基本アラートは、選択された期間の条件をメトリクスが (累積的にではなく) 継続的に満たす場合にのみトリガーされます。次の期間を使用できます。

- 5 分
- 10 分
- 15 分
- 20 分

## [](#基本アラートメールテンプレート)基本アラートメールテンプレート

基本アラートメールの ​**\[Subject (件名)\]**​ 項目と ​**\[Message (メッセージ)\]**​ 項目で次の変数を使用できます。 各変数の説明については、​[変数定義](#alert-variables)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. アラートの変数</caption>
<colgroup>
<col style="width: 26.3157%;">
<col style="width: 52.6315%;">
<col style="width: 21.0528%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アラートタイプ</th>
<th class="tableblock halign-left valign-top">アラート</th>
<th class="tableblock halign-left valign-top">該当する変数</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><div class="content"><div class="paragraph">
<p>CloudHub App Alerts (CloudHub アプリケーションアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>CPU Utilization (CPU 使用率)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="6"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${resource}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Memory Utilization (メモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Thread Count (スレッド数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Count (メッセージ数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Error Count (メッセージエラー数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Response Time (メッセージ応答時間)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><div class="content"><div class="paragraph">
<p>Anypoint Runtime Fabric App Alerts (Anypoint Runtime Fabric アプリケーションアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>CPU Utilization (CPU 使用率)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="6"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${resource}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Memory Utilization (メモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Thread Count (スレッド数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Count (メッセージ数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Error Count (メッセージエラー数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Response Time (メッセージ応答時間)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="paragraph">
<p>Hybrid App Alerts (ハイブリッドアプリケーションアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Count (メッセージ数)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${targetName}</code>​</p>
</li>
<li>
<p><code>${resource}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Error Count (メッセージエラー数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Message Response Time (メッセージ応答時間)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="paragraph">
<p>On-premises Server Alerts (オンプレミスサーバーアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>CPU Utilization (CPU 使用率)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${targetName}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Memory Utilization (メモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Thread Count (スレッド数)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="paragraph">
<p>Server Group Alerts (サーバーグループアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>CPU Utilization (CPU 使用率)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${memberName}</code>​</p>
</li>
<li>
<p><code>${targetName}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Memory Utilization (メモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Thread Count (スレッド数)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="paragraph">
<p>Server Cluster Alerts (サーバークラスターアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>CPU Utilization (CPU 使用率)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${memberName}</code>​</p>
</li>
<li>
<p><code>${targetName}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Memory Utilization (メモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Thread Count (スレッド数)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><div class="content"><div class="paragraph">
<p>API アラート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Total Request Count (合計要求数)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="4"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>${severity}</code>​</p>
</li>
<li>
<p><code>${operator}</code>​</p>
</li>
<li>
<p><code>${threshold}</code>​</p>
</li>
<li>
<p><code>${period}</code>​</p>
</li>
<li>
<p><code>${value}</code>​</p>
</li>
<li>
<p><code>${condition}</code>​</p>
</li>
<li>
<p><code>${organization}</code>​</p>
</li>
<li>
<p><code>${environment}</code>​</p>
</li>
<li>
<p><code>${alertLink}</code>​</p>
</li>
<li>
<p><code>${dashboardLink}</code>​</p>
</li>
<li>
<p><code>${timestamp}</code>​</p>
</li>
<li>
<p><code>${api}</code>​</p>
</li>
<li>
<p><code>${policy}</code></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Average Response Time (平均応答時間)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Response Codes (応答コード)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Policy Violations (ポリシー違反)</strong>​</p>
</div></div></td>
</tr>
</tbody>
</table> <table id="alert-variables" class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 2. 変数定義</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変数</th>
<th class="tableblock halign-left valign-top">定義</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${alertLink}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トリガーされたアラートの URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${alertState}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートがトリガーされたときのアラートの状態。</p>
<p class="tableblock">使用可能な値は ​<code>OK</code>​ または ​<code>Alerting</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${api}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーする API の名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${comparison}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Above (上回る)、Above or equal (上回るまたは等しい)、Equal (等しい)、Below or equal (下回るまたは等しい)、Below (下回る)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${condition}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートがトリガーされるメトリクス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${dashboardLink}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーするアプリケーションまたは API の組み込みダッシュボードを参照する URL</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${environment}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リソースがデプロイされている環境の名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${memberName}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループまたはクラスター内のサーバーの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${operator}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt; &gt; =</code>​ などの演算子。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${organization}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートを所有する組織の名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${period}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">測定する期間。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${policy}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーする違反があったポリシーの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${resource}</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートをトリガーする項目の名前</p>
</div>
<div class="ulist">
<ul>
<li>
<p>CloudHub Apps (CloudHub アプリケーション): アラートをトリガーするアプリケーションの名前</p>
</li>
<li>
<p>Hybrid Apps (ハイブリッドアプリケーション): アラートをトリガーするアプリケーションのリソースの名前</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${severity}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートの重要度。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${targetName}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバー、サーバーグループ、またはクラスターの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${targetState}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートがトリガーされたときのサーバーの状態。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${threshold}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーする期間での数</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${timestamp}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートがトリガーされた時間。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${value}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーするメトリクスの値。</p></td>
</tr>
</tbody>
</table>