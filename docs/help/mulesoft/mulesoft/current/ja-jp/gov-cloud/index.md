---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 042776f3270fe6bb5d651a529f64297438a62e6b452301590817e00bb4770226
title: Government Cloud の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gov-cloud/index.md
canonical_url: https://docs.mulesoft.com/jp/gov-cloud/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 18362469fac3a38a7ffef71f2fb2f86cc2d0f78beda56bd3e3923ebef9507615
description: MuleSoft Documentation Site
products:
  - Government Cloud
latest: true
---
# Government Cloud の概要

MuleSoft Government Cloud はセキュアで FedRAMP モデレート認証済みのデプロイメント環境であり、政府機関がクラウドで Anypoint Platform を使用できます。

機関はすでにオンプレミスで Anypoint Platform を使用してアプリケーションを作成している場合があります。Government Cloud を使用すれば、サービスとしてのインテグレーションプラットフォーム (iPaaS) を活用して従来のオンプレミスインテグレーションに関連したインフラストラクチャおよび管理のコストを削減できます。

Anypoint Platform インフラストラクチャを管理する MuleSoft を使用することで、IT チームはインテグレーションの設計に集中できます。1 つのセキュアなクラウドベースの管理コンソールからすべての政府のインテグレーションアセットを管理して監視できます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">MuleSoft Government Cloud のデプロイメントでは、Mule Runtime Engine インスタンスをオンプレミス環境にデプロイできます (スタンドアロン Mule インスタンス)。スタンドアロン Mule インスタンスとスタンドアロン Mule に対する MuleSoft のサポートは、FedRAMP のスコープ外です。Salesforce と共有するデータがすべてのデータおよび情報保護のポリシー、要件、標準に従うことを確認するのはお客様の責任です。FedRAMP スコープの MuleSoft システムセキュリティプランを確認してください。</td></tr></tbody></table>

## [](#government-cloud-に含まれる機能)Government Cloud に含まれる機能

MuleSoft Government Cloud には、Anypoint Platform ランタイムプレーン (サービスと Mule Runtime Engine) のすべての機能と Anypoint Platform コントロールプレーン (API および Mule Runtime Engine インスタンスのブラウザーベースの管理) の機能の一部が含まれます。

Government Cloud では、すべての API 主導の接続方式とエンドツーエンドの API ライフサイクル管理がサポートされます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ハイブリッドの対象に ​<a href="https://docs.mulesoft.com/jp/api-manager/latest/proxy-latest-concept" class="xref page">API プロキシをデプロイ</a>​する機能は、Government Cloud では使用できません。</td></tr></tbody></table>

MuleSoft Government Cloud では、Mule Runtime Engine v3.9 以降がサポートされますが、いくつか制限があります。

- Government Cloud では、Mule Runtime Engine LTS リリースチャネルがサポートされます。Mule Runtime Engine Edge リリースチャネルは FedRAMP の承認を得ていないため、サポートされません。詳細は、[Edge and LTS Releases for Mule](https://docs.mulesoft.com/jp/release-notes/mule-runtime/lts-edge-release-cadence)を参照してください。
- MuleSoft Government Cloud では自己署名証明書を使用する Mule エージェントがサポートされないため、特定のバージョンの Mule エージェントが必要です。
    
    - Mule 3: v1.12.0 以降 (クラウドのデプロイメントの場合のみサポート)
    - Mule 4: v2.2.0 以降

FIPS サポートのあるサーバーの作成についての詳細は、​[「Runtime Manager へのサーバーの追加」](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​を参照してください。

デフォルトでは、Mule Runtime Engine は FIPS に準拠するモードで実行されるように設定されています。詳細は、​[「FIPS 140-2 コンプライアンスサポート」](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support)​を参照してください。

Anypoint Studio は Government Cloud に含まれていませんが、Anypoint Studio をオフラインで使用してアプリケーションを作成し、手動で Government Cloud にデプロイできます。

### [](#design-api-specs)API 仕様の設計

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/design-center/design-create-publish-api-specs" class="xref page">API Designer</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Designer Web UI を使用して、次の API 仕様を設計します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>RESTful API Modeling Language (RAML) バージョン 0.8 または 1.0</p>
</li>
<li>
<p>OpenAPI 仕様 (OAS) バージョン 2.0 または 3.0</p>
</li>
<li>
<p>AsyncAPI 2.0</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/design-center/design-create-publish-api-visual-editor" class="xref page">Visual API Designer</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Designer のビジュアル API エディターを使用して、RAML 1.0、OAS 2.0 または 3.0 (JSON) で API 仕様をスキャフォールディングします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/design-center/design-create-publish-api-specs#documenting" class="xref page">API Console (API コンソール)</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">仕様やフラグメントに説明を追加するときに、テキストエディターで自動生成される対話型ドキュメントでそれらを表示できます。</p></td>
</tr>
</tbody>
</table>

詳細は、​[Design Center](https://docs.mulesoft.com/design-center/)​ のドキュメントを参照してください。

### [](#share-discover-apis)API の共有と検出

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/exchange/to-describe-an-asset" class="xref page">API 開発者ポータル</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">非公開 Exchange インスタンスと Exchange 公開ポータルでアセットをパブリッシュします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/exchange/ex2-to-simulate-api-data" class="xref page">API シミュレーション (モッキングサービス)</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange では、OAS または RAML REST API をテストするためのデータをシミュレーションします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/exchange/about-documenting-an-api" class="xref page">API Notebooks</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API の各機能を説明し、ユーザーがさまざまな値の API への送信と出力の受信を試すことができるテスト領域を提供するための API Notebook を作成します。</p></td>
</tr>
</tbody>
</table>

詳細は、​[Exchange](https://docs.mulesoft.com/jp/exchange/)​ のドキュメントを参照してください。

### [](#build-test-apis)API の構築とテスト

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/apikit/latest/" class="xref page">APIKit</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit を使用して、次のいずれかのモデリング言語で Mule REST または SOAP API を構築します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>RESTful API Modeling Language (RAML) 1.0 および 0.8 バージョン</p>
</li>
<li>
<p>Web Service Description Language (WSDL)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/munit/latest/" class="xref page">MUnit</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このテストフレームワークを使用して、インテグレーションおよび API の自動テストを構築します。</p></td>
</tr>
</tbody>
</table>

### [](#manage-api-communities)API コミュニティの管理

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-community-manager/brand-intro" class="xref page">API コミュニティのブランディングとカスタマイズ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">簡単なポイント &amp; クリック操作だけで Salesforce Experience Cloud サイトのブランディング、外観、およびサイト構造をカスタマイズして細かく調整します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-community-manager/publish-apis" class="xref page">API のパブリッシュ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Exchange から自分の Salesforce Experience Cloud サイトに API および API グループを追加してパブリッシュし、マイナー/メジャー更新を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-community-manager/publish-content" class="xref page">コンテンツと CMS 記事のパブリッシュ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ニュース、チュートリアル、開発者ブログの投稿、イベントなどのコミュニティのコンテンツを作成、整理、パブリッシュします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-community-manager/moderate-forums" class="xref page">フォーラムのモデレート</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API コミュニティマネージャーフォーラムを利用して、質問を投稿したり、他のコミュニティメンバーと協力したりします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-community-manager/client-apps-contracts" class="xref page">クライアントアプリケーションとコントラクトの管理</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンシューマー開発者がコミュニティの API および API グループへのアクセスを要求し、クライアントアプリケーションとコントラクトを管理できるようにします。</p></td>
</tr>
</tbody>
</table>

詳細は、​[コミュニティマネージャー](https://docs.mulesoft.com/jp/api-community-manager/)​のドキュメントを参照してください。

### [](#manage-anypoint-platform)Anypoint Platform の管理

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/access-management/" class="xref page">Anypoint アクセス管理</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform アカウントを作成し、外部 ID を設定して、アクセスと権限を設定します。
 
 </p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
API アラートや分析情報など、アクセス管理 UI に表示される一部の項目はアクセスまたは設定できません。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mq/" class="xref page">Anypoint MQ</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>異なるアプリケーション間、またはアプリケーション内のコンポーネント間でメッセージを送信します。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
クライアントアプリケーションや暗号化されないキューなど、一部の Anypoint MQ 機能はアクセスまたは設定ができません。
詳細は、​<a href="https://docs.mulesoft.com/jp/mq/#mq-in-govcloud" class="xref page">「Anypoint MQ in MuleSoft Government Cloud (MuleSoft Government Cloud の Anypoint MQ)」</a>​を参照してください。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/object-store/" class="xref page">Object Store</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>単一のアプリケーション内の Mule Runtime ワーカー間でデータと状態を共有します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-manager/latest/latest-overview-concept" class="xref page">API Manager</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform にデプロイする API を管理、統括、保護します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/" class="xref page">Runtime Manager</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがクラウドまたはオンプレミスのどちらにデプロイされているかには関係なく、Sandbox 環境、ステージング環境、本番環境で、1 か所から Mule アプリケーションをデプロイし、管理して監視します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/" class="xref page">CloudHub</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>高度なクロスクラウドインテグレーションアプリケーションをクラウドにデプロイし、既存のデータソース上に新しい API を作成し、オンプレミスアプリケーションをクラウドサービスと統合します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/" class="xref page">Anypoint Monitoring</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>システム間でメトリクスを集計およびマップし、ダッシュボードとアラートを設定し、大規模にログデータを保存および検索します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/visualizer/" class="xref page">Anypoint Visualizer</a></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションネットワークのアーキテクチャのレビュー、トラブルシューティング、ポリシーコンプライアンスの保証を行います。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#mulesoft-government-cloud-のセキュリティ)MuleSoft Government Cloud のセキュリティ

MuleSoft Government Cloud は FedRAMP のすべてのセキュリティおよびコンプライアンス標準を満たしており、次のセキュリティプロトコルに準拠しています。

- Federal Information Processing Standards (FIPS 140-2)
- Transport Layer Security (TLS) 1.2 暗号化
- NIST 800-53
- CIS ベンチマーク

詳細は、​[MuleSoft Government Cloud ドキュメントの「セキュリティ」](https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-security)​を参照してください。

## [](#スタンドアロン-mule-のサポート)スタンドアロン Mule のサポート

詳細は、​[スタンドアロン Mule サポートドキュメント](https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-standalone)​を参照してください。

## [](#現在-mulesoft-government-cloud-でサポートされていない製品)現在 MuleSoft Government Cloud でサポートされていない製品

現在サポートされていない製品は次のとおりです。

- Anypoint Analytics
- API データゲートウェイ
- API Governance
- Anypoint Flex Gateway
- Anypoint Runtime Fabric
- Anypoint Security
- Anypoint Service Mesh

## [](#コントロールプレーンホスティングオプション)コントロールプレーンホスティングオプション

コンポーネントの詳細なリストとコントロールプレーン別の各コンポーネントのサポート情報については、​[「コントロールプレーンホスティングオプションのサポートマトリックス」](https://docs.mulesoft.com/hosting-home/#support-matrix-for-control-plane-hosting-options)​を参照してください。