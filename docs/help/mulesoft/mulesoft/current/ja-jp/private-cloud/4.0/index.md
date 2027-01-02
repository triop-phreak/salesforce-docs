---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d8f88f4ff11b397bfe59bd6f364fb5b25b6ae6738bb6c3d71470404195813ece
title: Anypoint Platform PCE の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/index.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b29858bf8f68acb6f99a371eafe7738ebc4148a0cb0c57239242c8694ddaabc
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
# Anypoint Platform PCE の概要

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) を使用して、セキュリティポリシーに準拠するローカルサーバーで Mule アプリケーションを実行および管理します。Anypoint Platform PCE には、すべてのデータの保存、処理、トランスミッションを管理するローカル MuleSoft コントロールプレーン機能が用意されているため、外部システムとのインタラクションやインターネット接続は必要ありません。 Anypoint Platform PCE は Kubernetes を使用して組み込みの高可用性および拡張性を実現します。Kubernetes の深い知識がなくてもインストールできますが、これらのツールを理解することは、管理やトラブルシューティングに不可欠です。

Anypoint Platform PCE バージョン 4.0 は、エンタープライズ対応の Kubernetes Red Hat OpenShift、Amazon EKS Anywhere (EKS-A)、Rancher Kubernetes Engine (RKE2) で実行されます。また、Java 8 および 11 に加えて Java 17 もサポートされています。

Anypoint Platform PCE の以前のバージョンについての詳細は、ドキュメントサイドバーでバージョンを選択してください。

## [](#始める前に)始める前に

### [](#anypoint-platform-pce-バージョン-4-0-へのアップグレード)Anypoint Platform PCE バージョン 4.0 へのアップグレード

Anypoint Platform PCE のバージョン 3.2.3 をバージョン 4.0 にアップグレードする場合は、​[「Upgrading Anypoint Platform PCE 3.2.3 to 4.0 (Anypoint Platform PCE 3.2.3 から 4.0 へのアップグレード)」](https://docs.mulesoft.com/jp/private-cloud/4.0/upgrade)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">3.2.3 より前のバージョンの Anypoint Platform PCE を使用している場合、まずバージョン 3.2.3 にアップグレードします。その後、バージョン 4.0 へのアップグレードに進みます。</td></tr></tbody></table>

### [](#anypoint-platform-pce-4-0-のインストール)Anypoint Platform PCE 4.0 のインストール

Anypoint Platform PCE バージョン 4.0 を初めてインストールする場合は、​[「Anypoint Platform PCE のインストール」](https://docs.mulesoft.com/jp/private-cloud/4.0/install-workflow)​を参照してください。

OpenShift で Anypoint Platform PCE をインストールするには、​[「OpenShift での Anypoint Platform PCE のインストール」](https://docs.mulesoft.com/jp/private-cloud/4.0/install-openshift)​を参照してください。

## [](#anypoint-platform-pce-のコンポーネント)Anypoint Platform PCE のコンポーネント

Anypoint Platform PCE のコンポーネントの情報を下表に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">含まれる</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセス管理</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform アカウントを作成したり、外部統合 ID を設定したりすることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">登録済み API を管理できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Analytics - API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API の使用状況とパフォーマンスに関するインサイトを得ることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Analytics - Anypoint Visualizer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションネットワークグラフを使用してアプリケーションネットワークを調査できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Analytics - インサイト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub またはオンプレミスサーバーにデプロイした Mule アプリケーション上のビジネストランザクションやイベントを詳細に調べることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Code Builder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 仕様、実装、インテグレーションプロジェクトを作成できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織でさまざまなアセットを共有し、統合プロジェクト間で再利用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションネットワーク内のインテグレーション、Mule フロー、コンポーネントを可視化します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テナントアプリケーション間で高度な非同期メッセージングシナリオを実行できる、マルチテナントのクラウドメッセージングサービスです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Fabric 管理</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">顧客がホストする Mule App と API ゲートウェイのデプロイメントとオーケストレーションを自動化します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイ済みの Mule アプリケーションを追跡および管理できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Testing</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インテグレーションおよび API の自動テストを簡単に構築できるテストフレームワークを提供します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store (オブジェクトストア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store v2 を使用すると、1 つの CloudHub アプリケーション内から、または Object Store REST API を使用して、あらゆるバッチプロセスや Mule コンポーネント、およびアプリケーションにわたってデータと状態を保存できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">シークレットマネージャー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる Anypoint Platform サービスのシークレットを保存および管理します。</p></td>
</tr>
</tbody>
</table>

## [](#mule-runtime-バージョンの互換性)Mule Runtime バージョンの互換性

- Anypoint Platform PCE は、Mule Runtime Engine バージョン 4.3 ～ 4.6 と互換性があります。すべての Anypoint Platform コネクタの最適なパフォーマンスを得るには、バージョン 4.6 の LTS を使用してください。
- Anypoint Platform PCE は、Mule Runtime Engine LTS および Edge リリースチャネルをサポートします。推奨される顧客プロファイルは LTS です。詳細は、[Edge and LTS Releases for Mule](https://docs.mulesoft.com/jp/release-notes/mule-runtime/lts-edge-release-cadence)を参照してください。

## [](#java-バージョンの互換性)Java バージョンの互換性

Anypoint Platform PCE は、Java バージョン 17、11、8 と互換性があります。

## [](#anypoint-platform-pce-バージョン-4-0-に付属の機能)Anypoint Platform PCE バージョン 4.0 に付属の機能

詳細なリリース情報は、​[Anypoint Platform Private Cloud リリースノート](https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-release-notes)​を参照してください。

Anypoint Platform PCE バージョン 4.0 には次の機能が含まれます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">機能の説明</th>
<th class="tableblock halign-left valign-top">機能のバージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">アクセス管理</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">監査ログ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v5.1.45</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証サーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.2.460</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証サーバー UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.1.240-56.develop</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint サインイン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v3.2.143</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint ロールクライアント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.1.1573</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ARC インフォーマー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.374</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">API Designer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Designer DC プロジェクトサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v3.13.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Designer DC XAPI サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.11.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Designer DC UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.10.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="9"><p class="tableblock">API Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager API DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.451</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager API プラットフォーム Web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.15.204</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager API プロキシビルダーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.3.69</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.31.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager コントラクトキャッシュ DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.238</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager コントラクトキャッシュサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.1.418</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager プロキシ XAPI サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager RAML パーサーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.3.159</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager Web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.29.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API モデリングフレームワーク (AMF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AMF サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.4.61</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connectivity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST Connect サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.14.53</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="24"><p class="tableblock">Exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットマネージャー DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.0.20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットマネージャーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.808</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータル DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.0.25</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータルサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.1503</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテンツプロバイダー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.12</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムアセットファサードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.9.436</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタマイズサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.214</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">連動関係リゾルバーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.27</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.1.47</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルアップロードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.1.226</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maven ファサードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.47</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">リージョンシンクロナイザーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.2.147</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange API メタデータ DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.7.324</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange API メタデータサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.7.954</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange アセットレビュー DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.6.359</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange アセットレビューサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.353</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange カスタマイズ DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.264</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange カスタマイズサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.576</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange カスタマイズサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.576</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange グラフノードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.2.563</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange 検索 DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.7.283</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange 検索サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.90</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.126</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange XAPI サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.2717</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.68.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock">Runtime Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションマネージャー DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.92</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションマネージャーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.33.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Atlas サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.9.109</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule エージェント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.6.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCM サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.17.322</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">ランタイムサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Flash プラットフォームメッセージ DB 移行</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.1.31</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プラットフォームメッセージ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.2.21</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule メッセージプロセッサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v3.2.17</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Anypoint Platform PCE の前提条件](https://docs.mulesoft.com/jp/private-cloud/4.0/install-checklist)
- [Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のインストール](https://docs.mulesoft.com/jp/private-cloud/4.0/install-workflow)
- [Anypoint Platform PCE v3.2.3 から v4.0.0 へのアップグレード](https://docs.mulesoft.com/jp/private-cloud/4.0/upgrade)