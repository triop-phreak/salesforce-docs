---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a2c56b6862cb8b41296c640aa9032954a957eee541524b36d7e3a93e6628fa9d
title: Anypoint Monitoring の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/index.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cd696b3426ac6ad1767232761cc9fe918d9366068ff3818e79685191bd97b4a
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# Anypoint Monitoring の概要

サービスの信頼性と安定性を確保するには、インフラストラクチャとシステムの状態を把握することが重要です。Anypoint Platform の一部である Anypoint Monitoring は、アプリケーションネットワーク全体のインテグレーションを可視化します。監視ツールはアプリケーションネットワークの Mule フローとコンポーネントからのフィードバックを提供します。

運用チームと開発チームは監視ツールを使用して問題を診断し、デジタルパフォーマンスに悪影響を与える動作への解決策を決定できます。監視ツールは、集約されたメトリクス、データ視覚化ツール、問題のアラート、ログ集約システムを通じてこうした問題の特定と解決にかかる時間を短縮できるように設計されています。具体的には、Anypoint Monitoring では次のようなことができます。

- 連動するシステムのメトリクスをリアルタイムに集約してマップする。
- 平均問題特定時間 (MTTI) を短縮できるようにダッシュボードとアラートを設定する。
- 大規模にログデータを保存および検索する。

## [](#features)コントロールプレーンごとの監視機能

Anypoint Monitoring の使用可能な機能は、Anypoint Platform インスタンスのコントロールプレーンや ​[Anypoint Platform パッケージまたはプラン](#billing)​によって異なります。 データは、Anypoint Platform の個別のインスタンス間で共有されません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Anypoint Monitoring の機能</th>
<th class="tableblock halign-left valign-top"><a href="https://anypoint.mulesoft.com/monitoring">US</a>​ クラウド、 <a href="https://eu1.anypoint.mulesoft.com/monitoring">EU</a>​ クラウド</th>
<th class="tableblock halign-left valign-top"><a href="https://ca1.platform.mulesoft.com/monitoring">カナダ</a>​クラウド、 <a href="https://jp1.platform.mulesoft.com/monitoring">日本</a>​クラウド (Hyperforce)</th>
<th class="tableblock halign-left valign-top">Government Cloud</th>
<th class="tableblock halign-left valign-top">Private Cloud (3.x)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p></p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="#alerts">アラート</a>​</p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector" class="xref page">Custom metrics (カスタムメトリクス)</a></p>
</li>
<li>
<p><a href="#dashboards">ダッシュボード</a>​</p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/monitoring/tools" class="xref page">通知</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/monitoring/reports" class="xref page">レポート</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/monitoring/tools" class="xref page">ツール</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#insights">Anypoint Insights</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#functional-monitoring">API 機能監視</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#logging">ログ管理</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい (​<a href="#single-app">制限付きのログ検索</a>​)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>
  ​<a href="https://docs.mulesoft.com/jp/monitoring/telemetry-exporter" class="xref page">テレメトリーエクスポート</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>

MuleSoft Government Cloud および Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) についての詳細は、​[「コントロールプレーンホスティングオプション」](https://docs.mulesoft.com/hosting-home/#control-plane-hosting-options)​を参照してください。

### [](#insights)Anypoint Insights

デプロイ済み Mule アプリケーションおよび API (​_エンティティ_​) 全体のパフォーマンスデータと問題を監視し、特定のデプロイメントに関する詳細なインサイトを取得します。

[Anypoint Insights の監視メトリクス](https://docs.mulesoft.com/jp/monitoring/anypoint-insights)を参照してください。

### [](#dashboards)組み込みダッシュボードとカスタムダッシュボード

組み込みダッシュボードを使用したり、独自のダッシュボードをカスタマイズしたりして、アプリケーションのパフォーマンスを即座に可視化し、ネットワークを詳細に分析できます。

![組み込みダッシュボードの例](/mulesoft/current/ja-jp/monitoring/_images/intro-dashboard-built-in.png)

組み込みダッシュボードとカスタムダッシュボード (​[Advanced 層と Titanium 層でのみ使用可能](#billing)​) には、アプリケーションネットワークに関するメトリクスが表示されます。リソースが視覚的に表現されるので、異常の検出、問題のトラブルシューティング、未加工の形式ではわかりづらいトレンドの把握が可能です。

カスタムダッシュボードは、組織にとって重要な特定のメトリクスとデータポイントを 1 画面にまとめて提供します。カスタムダッシュボードにはグラフやその他のチャート (Singlestat など) を表示できます。

アプリケーションやあらゆるシステムのダッシュボードの複数のサービスを参照するカスタムダッシュボードから、多くのデータポイントやメトリクスを追跡できます。

[ダッシュボードの監視メトリクス](https://docs.mulesoft.com/jp/monitoring/dashboards)を参照してください。

### [](#alerts)イベント駆動アラート

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能を使用するには、Advanced またはコアベースサブスクリプションが必要です。"></span> 使用可能状況: <a href="#billing">Advanced およびコアベース層のみ</a></p></td>
</tr>
</tbody>
</table>

トレンドを追跡し、独自のアラートを追加して、アプリケーションネットワークの異常な動作や問題を特定します。

![Anypoint Monitoring のアラート](/mulesoft/current/ja-jp/monitoring/_images/intro-alerts.png)

リソースに関するルール (またはしきい値) やポリシーに基づいてアラートをトリガーできます。一定期間内にこれらのしきい値を超えると、通知が送信されてアクションを実行することができます。通知方法は、定義したアラートの重要度によって異なります。

[Anypoint Monitoring のアラートの取得](https://docs.mulesoft.com/jp/monitoring/alerts)を参照してください。

### [](#logging)ログ管理

次のログ機能を使用して、デプロイメントのログおよびログデータを管理します。

- [ログ検索](#log-search)
- [ログポイント](#log-points)
- [未加工データのダウンロード](#raw-data-downloads)

#### [](#log-search)ログ検索

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能を使用するには、使用量ベースまたは Titanium サブスクリプションが必要です。"></span> 使用可能状況: <a href="#billing">使用量ベースおよび Titanium 層のみ</a></p></td>
</tr>
</tbody>
</table>

アーカイブ済みのログを含む、複数のログファイルを検索して、特定のクエリに基づいて情報とイベントを検出できます。ログには、アプリケーションネットワーク全体からの未加工のログおよびイベントデータが含まれているため、問題の根本原因を正確に特定できます。

![Anypoint Monitoring のログ](/mulesoft/current/ja-jp/monitoring/_images/intro-logs.png)

[Anypoint Monitoring でのログの使用](https://docs.mulesoft.com/jp/monitoring/logs)を参照してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>個別のアプリケーションに制限されたログ検索は、すべてのサブスクリプション層の CloudHub および CloudHub 2.0 にデプロイされたアプリケーションの Runtime Manager で使用できます。Runtime Manager に移動してアプリケーションを開き、​<strong>[Logs (ログ)]</strong>​ をクリックできます。</p>
</div>
<div class="paragraph">
<p>ログアグリゲーターシステムは、未加工の操作データを保持し、オペレーティングシステムまたは Mule アプリケーションで発生したイベントを記録します。ログ集約によってログファイルをまとめ、整理し、インデックスを付けて、管理、検索、分析をしやすくします。集約されたログは、操作上の問題の原因特定と障害の調査を促進し、監視システムを補完します。</p>
</div>
<div class="paragraph">
<p>ログオプションについての詳細は、​<a href="https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies#logging" class="xref page">「Logging by Deployment Model (ログデプロイメントモデルごとのログ)」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

#### [](#log-points)ログポイント

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能を使用するには、Advanced または Titanium サブスクリプションが必要です。"></span> 使用可能状況: <a href="#billing">Advanced および Titanium 層のみ</a></p></td>
</tr>
</tbody>
</table>

Mule アプリケーションおよび API のログをコードを記述せずにリアルタイムで生成します。

[リアルタイムログの生成](https://docs.mulesoft.com/jp/monitoring/log-points)を参照してください。

#### [](#raw-data-downloads)未加工データのダウンロード

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能を使用するには、Advanced または Titanium サブスクリプションが必要です。"></span> 使用可能状況: <a href="#billing">Advanced および Titanium 層のみ</a></p></td>
</tr>
</tbody>
</table>

Mule アプリケーションの保管されている (アーカイブされている) ログデータをダウンロードして、セキュリティやコンプライアンスなどログで明らかにできる問題の調査に役立てます。

[未加工データのダウンロード](https://docs.mulesoft.com/jp/monitoring/raw-data)を参照してください。

### [](#tools)監視インテグレーションツール

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/monitoring/_images/info.png" alt="info" width="15" height="15" title="この機能を使用するには、Advanced または Titanium サブスクリプションが必要です。"></span> 使用可能状況: <a href="#billing">Advanced および Titanium 層のみ</a></p></td>
</tr>
</tbody>
</table>

Custom Metrics Connector を含む、さまざまなコネクタに使用して、Anypoint Monitoring 通知を外部システムに配信します。

[外部システムへの通知の送信](https://docs.mulesoft.com/jp/monitoring/tools)を参照してください。

### [](#functional-monitoring)API 機能監視

予定した間隔で API とエンドポイントを監視します。テストの合否に関するレポートを受信し、API およびエンドポイントのパフォーマンスに関する統計を表示できます。

[「API 機能監視」](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-in-anypoint-platform)​を参照してください。

## [](#data-storage-retention)データの保存と保持

データの保存と保持の制限は、料金プランによって決まります。 組織に Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションがある場合、この機能はより高いリソース割り当てを提供します。

- Anypoint Integration Starter パッケージ、または Gold および Platinum サブスクリプション向け
    
    - メトリクスデータをコントロールプレーンと同じリージョンに保存する
- Anypoint Integration Advanced パッケージ、または Titanium サブスクリプション向け:
    
    - ストレージを大幅に増やす
    - ログおよびメトリクスデータをコントロールプレーンと同じリージョンに保存する

[Anypoint Platform パッケージおよびプラン](#billing)​を参照してください。価格設定についての詳細は、カスタマーサポート担当者にお問い合わせください。

## [](#billing)Anypoint Platform パッケージおよびプラン

Anypoint Monitoring の使用可能な機能は、Anypoint Platform 価格設定パッケージおよびプランの層によって異なります。

- [使用量ベースパッケージの Anypoint Monitoring 機能](#plans-usage-based)​ (Starter および Advanced 層)
- [従来のコアベースのプランの Anypoint Monitoring 機能](#plans-legacy)​ (Gold、Platinum、Titanium 層)

### [](#plans-usage-based)使用量ベースパッケージの Anypoint Monitoring 機能

Anypoint Monitoring には、問題をすばやく識別して解決するために Mule アプリケーションと API のパフォーマンスを監視する標準ツールが用意されています。

- **Anypoint Integration Starter**​ パッケージは、すべての Anypoint Platform リージョンで使用できます。
- **Anypoint Integration Advanced**​ パッケージは、現時点では [US](https://anypoint.mulesoft.com/monitoring)​ および [EU](https://eu1.anypoint.mulesoft.com/monitoring)​ リージョンでのみ使用できます。

すべての組織は、価格設定モデルに関係なく基本的な監視機能を利用できます。ただし、Anypoint Integration Advanced パッケージを持つ組織は、ストレージが増加されており、リソースが保証されるとともに、より厳密な制御と柔軟性を実現する高度な機能を利用できます。詳細は、 [「Anypoint Platform 価格設定」](https://www.mulesoft.com/anypoint-pricing)​を参照してください。

組織でサブスクリプションモデルを Anypoint Integration Advanced パッケージから Anypoint Integration Starter パッケージに変更する場合は、Anypoint Platform 外のログが保持されていることを確認してください。以前にログデータが保持されていたストレージは、価格設定モデルを変更してから 1 時間以内に MuleSoft によってクリアされます。

これらの機能は、使用量ベースプランの Anypoint Platform ユーザー向けに提供されています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">Anypoint Integration Starter パッケージ</th>
<th class="tableblock halign-left valign-top">Anypoint Integration Advanced パッケージ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/telemetry-exporter" class="xref page">テレメトリーデータ (監査ログおよびトレース)</a>​ のリアルタイムエクスポート。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector" class="xref page">カスタムメトリクス</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/alerts" class="xref page">アラート</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config" class="xref page">カスタムダッシュボード</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards" class="xref page"><strong>組み込みアプリケーションダッシュボード</strong></a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>個別の Mule アプリケーションに関するメトリクスを持つ標準チャート:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Overview (概要)、Inbound (インバウンド)、Outbound (アウトバウンド)、Performance (パフォーマンス)、Failures (失敗)、JVM、Infrastructure (インフラストラクチャ)</p>
</li>
<li>
<p>Canada Cloud および Japan Cloud の Anypoint Platform リージョンでは、Starter パッケージ機能である ​<a href="https://docs.mulesoft.com/jp/monitoring/anypoint-insights" class="xref page">Anypoint Insights</a>​ を使用してください。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards#built-in-charts-app" class="xref page">[Inbound (インバウンド)</a> および [Outbound (アウトバウンド)]]​ チャートの高度なメトリクス</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards#built-in-charts-app" class="xref page">[Flow (フロー)</a> チャート]</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards#built-in-charts-app" class="xref page">[Connector (コネクタ)</a> チャート]</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Monitoring の Anypoint Visualizer アプリケーションネットワークインテグレーションデータの ​<a href="#visualizer-widget"><strong>[Application Network (アプリケーションネットワーク)]</strong>​ タブ</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>30 日を超える​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">データ保持</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/api-analytics-dashboard" class="xref page"><strong>組み込み API ダッシュボード</strong></a>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>個別の API に関するメトリクスを持つ標準チャート:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Overview (概要)、Requests (要求)、Failures (失敗)、Performance (パフォーマンス)、Client Application (クライアントアプリケーション)</p>
</li>
<li>
<p>Canada Cloud および Japan Cloud の Anypoint Platform リージョンでは、Starter パッケージ機能である ​<a href="https://docs.mulesoft.com/jp/monitoring/anypoint-insights" class="xref page">Anypoint Insights</a>​ を使用してください。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>30 日を超える​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">データ保持</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p><strong>ログ管理</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>分散ログ管理</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログ検索</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい (単一アプリケーションのみ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい (クロスアプリケーション)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/log-points" class="xref page">ログポイント</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/raw-data" class="xref page">未加工ログデータのダウンロード</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログテーリング</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p><strong>追加の Anypoint Monitoring 機能</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/api-analytics-dashboard#anypoint-monitoring-archive-api" class="xref page">Anypoint Monitoring アーカイブ API</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-functional-monitoring/" class="xref page">API 機能監視</a>​<br></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/monitoring/reports" class="xref page">レポート</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>拡張されたサポート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Visualizer アプリケーションネットワークインテグレーションでは Anypoint Monitoring 内の ​<strong>[Application Network (アプリケーションネットワーク)]</strong>​ タブの機能が参照されます。すべてのコアベースのサブスクリプション層 (Gold、Platinum、Titanium) の組織は、Anypoint Monitoring の外部で Anypoint Visualizer 製品を使用できます。</td></tr></tbody></table>

### [](#plans-legacy)従来のコアベースのプランの Anypoint Monitoring 機能

コアベースのサブスクリプションは、使用量ではなく vCore の割り当てに基づきます。すべての組織は、各自のサブスクリプションで基本的な監視機能を利用できます。ただし、Titanium 層でサブスクライブしているお客様は、ストレージが増加されており、リソースが保証されるとともに、より厳密な制御と柔軟性を実現する高度な機能を利用できます。

組織でサブスクリプションモデルを Titanium から Gold または Platinum サブスクリプションに変更する場合は、Anypoint Platform 外のログが保持されていることを確認してください。以前にログデータが保持されていたストレージは、サブスクリプションモデルを変更してから 1 時間以内に MuleSoft によってクリアされます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Feature</th>
<th class="tableblock halign-left valign-top">Gold および Platinum サブスクリプション機能</th>
<th class="tableblock halign-left valign-top">MuleSoft Government Cloud 機能の Platinum サブスクリプション</th>
<th class="tableblock halign-left valign-top">Titanium サブスクリプション機能</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ処理およびストレージ専用のインフラストラクチャ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">監査ログおよびトレースの ​<a href="https://docs.mulesoft.com/jp/monitoring/telemetry-exporter" class="xref page">Telemetry Exporter</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/anypoint-custom-metrics-connector" class="xref page">カスタムメトリクス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards" class="xref page">組み込みアプリケーションダッシュボード</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Overview (概要)]、[Inbound (インバウンド)]、[Outbound (アウトバウンド)]、[Performance (パフォーマンス)]、[Failures (失敗)]、[JVM (JVM)]、および [Infrastructure (インフラストラクチャ)] のカテゴリのメトリクスを対象とする 80 個を超える標準チャート。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards#built-in-charts-app" class="xref page">[Inbound (インバウンド)</a> および [Outbound (アウトバウンド)]]​ チャートの高度なメトリクス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards#built-in-charts-app" class="xref page">[Flow (フロー)</a> チャート]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/app-dashboards#built-in-charts-app" class="xref page">[Connector (コネクタ)</a> チャート]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#note-visualizer">Anypoint Visualizer</a>​: Anypoint Visualizer アプリケーションネットワークインテグレーションの ​<strong>[Application Network (アプリケーションネットワーク)]</strong>​ タブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日を超える​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">データ保持</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/api-analytics-dashboard" class="xref page">組み込み API ダッシュボード</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Overview (概要)]、[Requests (要求)]、[Failures (失敗)]、[Performance (パフォーマンス)]、および [Client Application (クライアントアプリケーション)] のカテゴリのメトリクスを対象とする 16 個の標準チャート。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日を超える​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">データ保持</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config" class="xref page">カスタムダッシュボード</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">チャートの基本モードの設定 (グラフ、Singlestat、テーブル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">チャートの高度なモードの設定 (グラフ、Singlestat、テーブル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (機能の制限あり)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (機能の制限あり)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">追加機能での高度なモード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>アラート</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション、サーバー、および API の​<a href="https://docs.mulesoft.com/jp/monitoring/basic-alerts" class="xref page">基本アラート</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#data-retention-and-aggregation" class="xref page">より高い制限</a>​)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/custom-dashboard-alerts" class="xref page">カスタムダッシュボードのアラート</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>ログ管理</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログ検索</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (単一アプリケーションのみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい (クロスアプリケーション)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/log-points" class="xref page">ログポイント</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/raw-data" class="xref page">未加工データ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログテーリング</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="4"><p class="tableblock"><strong>追加の Anypoint Monitoring 機能</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/api-analytics-dashboard#anypoint-monitoring-archive-api" class="xref page">Anypoint Monitoring アーカイブ API</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#functional-monitoring">API 機能監視</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/reports" class="xref page">レポート</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Visualizer アプリケーションネットワークインテグレーションでは Anypoint Monitoring 内の ​<strong>[Application Network (アプリケーションネットワーク)]</strong>​ タブの機能が参照されます。Anypoint Visualizer (Anypoint Monitoring 外の製品) は、料金プランに関係なく組織で使用できます。</td></tr></tbody></table>

## [](#ユースケース)ユースケース

次のユースケースは、Anypoint Monitoring の使用方法の例を示しています。

- パフォーマンス関連の KPI を理解する  
    DevOps エンジニアの Gary は、トランザクション処理システムに関連する一連の API を管理しています。TPS には迅速な応答が必要なため、Gary は API 応答時間ダッシュボードとアラートを使用して、ボトルネックが発生した場合にメールを送信します。いくつかのデータを収集したら、Gary はアプリケーションのサイズを決定できます。
- アプリケーションネットワーク全体でリソース割り当てを計画する
    
    IT スペシャリストの Peyton は Anypoint Visualizer を使用してアプリケーションネットワークを参照します。Peyton は、統合された Anypoint Monitoring を使用して、CloudHub および Anypoint Runtime Fabric アプリケーションの CPU 使用率、メモリ使用量、アイドル容量を確認します。
- 問題の根本原因を特定する  
    サポートチームメンバーの Darius は、システムの実行が遅いとの連絡を受けます。Darius はダッシュボードを調べて、応答時間、失敗要求数などを確認し、要求数に応じてバックエンドが拡大していないことを特定します。Darius は Mule アプリケーションの容量を追加するか、バックエンドの他の問題に関する要求を抑制することができます。
- API のトレンドを測定する  
    ダッシュボードを使用していくつかの API を監視しているアーキテクトの Kara は、API コールのトレンドをリーダーに報告します。Kara は 1 か月の上位 10 個の API のトレンドを表示するダッシュボードを作成しました。これで、コール数の多い API や問題のある API を容易に特定できます。
- API の安定性を評価する  
    運用管理者の Vic は、Anypoint Monitoring の集約されたビューと計算機能を使用して、主要な API のエラー率と成功率を定期的に評価できます。Vic はこの観測値に基づいてアプリケーションを安定化させたり、適切に実行されるアプリケーションを再設計したりできます。
- ログを分析する  
    サポートエンジニアの Carole は Anypoint Monitoring ログ全体を検索し、一部のアプリケーションでエラーが頻繁に発生していることに気付きます。Carole はこのデータを使用して頻繁な問題を含む領域のダッシュボードを作成し、ログで特定されたエラーの種別に基づいてエンドプロセスを改善するための計画を作成します。
- リージョンベースまたはプロジェクトベースの消費を視覚化する  
    ビジネスオーナーの Devon には、さまざまなランタイムプレーンにまたがるアプリケーションがあります。Devon にはリージョンまたはプロジェクトに固有のアプリケーションの集約されたダッシュボードがあり、これで、最も多くのリソースを消費しているものを容易に特定し、必要に応じて伝えることができます。

## [](#see-also)関連情報

- [監視の作成](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)