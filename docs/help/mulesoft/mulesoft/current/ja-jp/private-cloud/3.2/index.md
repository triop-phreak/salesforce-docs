---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef5578339737a4de8113926c0d0544b40566950c62a727b1f68e8326bfd6210d
title: Anypoint Platform PCE の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/index.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a4b49ce713ae9b35ad2f1264a3f27f234103376046f20ceba1a2bb23f58a062
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE の概要

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) では、必要なセキュリティポリシーを使用して、ローカルサーバー上で Mule アプリケーションを実行して管理できます。Anypoint Platform PCE では、コントロールプレーン機能をローカルで使用でき、外部システムとのやりとりや公開インターネットへの接続は不要です。自分で Anypoint Platform ソフトウェアを設定および実行し、データの保存、処理、および転送の保守すべてを自分で行います。Anypoint Platform PCE に含まれるコンポーネントについては、次の表を参照してください。

Anypoint Platform PCE は Docker および Kubernetes を使用して組み込みの高可用性および拡張性を実現します。Docker や Kubernetes について理解していなくてもプラットフォームをインストールできますが、プラットフォームの管理およびトラブルシューティングを行うにはこれらの仕組みを理解しておく必要があります。

Anypoint Platform PCE の以前のバージョンについての詳細は、ドキュメントサイドバーでバージョンを選択してください。

## [](#anypoint-platform-pce-のコンポーネント)Anypoint Platform PCE のコンポーネント

Anypoint Platform PCE のコンポーネントの情報を下表に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">含まれる</th>
<th class="tableblock halign-left valign-top">含まれない</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Code Builder</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 仕様、実装、インテグレーションプロジェクトを作成できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイ済みの Mule アプリケーションを追跡および管理できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric の管理 (Security Edge とトークナイゼーションを含む)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">顧客がホストする Mule App と API ゲートウェイのデプロイメントとオーケストレーションを自動化します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">登録済み API を管理できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">シークレットマネージャー</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる Anypoint Platform サービスのシークレットを保存および管理します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織でさまざまなアセットを共有し、統合プロジェクト間で再利用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセス管理</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform アカウントを作成したり、外部統合 ID を設定したりすることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Analytics - インサイト</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub またはオンプレミスサーバーにデプロイした Mule アプリケーション上のビジネストランザクションやイベントを詳細に調べることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Analytics - Anypoint Visualizer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションネットワークグラフを使用してアプリケーションネットワークを調査できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Analytics - API</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API の使用状況とパフォーマンスに関するインサイトを得ることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションネットワーク内のインテグレーション、Mule フロー、コンポーネントを可視化します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストア</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store v2 を使用すると、1 つの CloudHub アプリケーション内から、または Object Store REST API を使用して、あらゆるバッチプロセスや Mule コンポーネント、およびアプリケーションにわたってデータと状態を保存できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テナントアプリケーション間で高度な非同期メッセージングシナリオを実行できる、マルチテナントのクラウドメッセージングサービスです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Testing</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インテグレーションおよび API の自動テストを簡単に構築できるテストフレームワークを提供します。</p></td>
</tr>
</tbody>
</table>

Anypoint Platform PCE バージョン 3.2 では、次のポリシーが API Manager に付属します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ポリシー</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本認証: シンプル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本認証 - LDAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.3.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアント ID 適用</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.2.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クロスオリジンリソース共有</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デトークナイゼーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tokenization (トークナイゼーション)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーの挿入</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーの削除</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP キャッシュ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP ブロックリスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP 許可リスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON 脅威保護</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT 検証</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.3.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージログ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule OAuth 2.0 アクセストークン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenAM OAuth 2.0 トークン適用</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenID Connect OAuth 2.0 トークン適用</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PingFederate アクセストークン適用</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レート制限</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.3.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レート制限 - SLA ベース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.2.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">スパイク制御</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">XML 脅威保護</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1.4</p></td>
</tr>
</tbody>
</table>

ポリシーについての詳細は、​[「ポリシー」](https://docs.mulesoft.com/gateway/latest/gateway-secure-apis)​を参照してください。

## [](#mule-runtime-バージョンの互換性)Mule Runtime バージョンの互換性

- Anypoint Platform PCE は、Mule Runtime Engine v3.9 以降と互換性があります。
- Anypoint Platform PCE は、Mule Runtime Engine LTS および Edge リリースチャネルをサポートします。推奨される顧客プロファイルは LTS です。詳細は、[Edge and LTS Releases for Mule](https://docs.mulesoft.com/jp/release-notes/mule-runtime/lts-edge-release-cadence)を参照してください。

## [](#anypoint-platform-pce-バージョン-3-2-に付属の機能)Anypoint Platform PCE バージョン 3.2 に付属の機能

詳細なリリース情報は、​[Anypoint Platform Private Cloud リリースノート](https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-release-notes)​を参照してください。

Anypoint Platform PCE バージョン 3.2 には次の機能が含まれます。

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
<td class="tableblock halign-left valign-top" rowspan="15"><p class="tableblock">Exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API メタデータサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.7.636</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットマネージャーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.0.504</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータルサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.1192</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットレビューサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.71</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムアセットファサードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.9.246</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタマイズサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.214</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">連動関係リゾルバーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.469</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.1.47</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルアップロードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.86</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">グラフノードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.2.172</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">グラフサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.584</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maven ファサードサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.7.757</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.250</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.4803</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">XAPI サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.8.2127</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST Connect サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.12.40</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="7"><p class="tableblock">API プラットフォーム</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Platform API (API プラットフォーム URI)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.7.792</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API プラットフォーム Web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.15.117</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager Web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.5.1031</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントラクトキャッシュサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.1.158</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API プロキシビルダーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.2.123</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAML パーサーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.3.102</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロキシ XAPI サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.2.206</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">API Designer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Designer API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v3.41.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Designer UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.44.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.41.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">Mozart</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Design Center UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.0.143</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mozart XAPI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.0.232</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mozart プロジェクトマネージャーサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v3.0.45</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="8"><p class="tableblock">Runtime Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cloudhub MCM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.17.155</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cloudhub UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AMC UI REST ファサード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.12.75</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド REST</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.31.269</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メタデータマネージャー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.9.49</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プラットフォームアラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.10.59</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule メッセージプロセッサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.0.37</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プラットフォームメッセージ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.7.58</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">アクセス管理</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証サーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.2.48</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コアサービス UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.81.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint サインイン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.81.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">監査ログ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.81.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランディングページ UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.81.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ナビゲーションバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.81.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE パッケージ化</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v3.2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API モデリングフレームワーク (AMF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AMF サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.2.49</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">VCS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VCS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.24+</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">VCS Git プロキシ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.2.132+</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v7.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Visualizer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ネットワークグラフ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.2.0</p></td>
</tr>
</tbody>
</table>

## [](#anypoint-platform-pce-バージョン-3-2-でサポートされるアドオン機能)Anypoint Platform PCE バージョン 3.2 でサポートされるアドオン機能

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v0.6.2.0</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [サポートされている設定](https://docs.mulesoft.com/jp/private-cloud/3.2/supported-cluster-config)
- [製品の前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/install-checklist)
- [Runtime Manager](https://docs.mulesoft.com/jp/runtime-manager/)
- [Anypoint Exchange](https://docs.mulesoft.com/jp/exchange/)
- [API Manager](https://docs.mulesoft.com/jp/api-manager/latest/)
- [Docker](https://www.docker.com/)
- [Kubernetes](https://kubernetes.io/)