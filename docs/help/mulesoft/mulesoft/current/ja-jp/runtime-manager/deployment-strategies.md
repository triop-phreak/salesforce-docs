---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ad32551d39950b08798deebe7d903c75695b46490055200f9d8feab5d29f516e
title: デプロイメントオプション
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/deployment-strategies.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies
source_site: docs.mulesoft.com
content_type: documentation
content_hash: baa53470ef419cbd01d593d416b235d15cc98de27542a34d5bdceea9aa40dcf0
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# デプロイメントオプション

Anypoint Studio でアプリケーションを実行すると、Studio の埋め込みテストサーバーにアプリケーションがデプロイされます。このサーバーは本番デプロイメント用ではなく、アップタイム制限が適用されるため、Anypoint Runtime Manager でサポートされているいずれかのデプロイメントオプションを使用して Mule アプリケーションをデプロイしてください。

## [](#cloudhub-2-0)CloudHub 2.0

CloudHub 2.0 は、完全に管理されコンテナ化されたサービスとしてのインテグレーションプラットフォーム (iPaaS) であり、API とインテグレーションを軽量コンテナとしてクラウドにデプロイできます。

[Anypoint Platform](https://anypoint.mulesoft.com)​ Runtime Manager のクラウドコンソールからアプリケーションをデプロイして、​[CloudHub](https://docs.mulesoft.com/cloudhub-2/)​ でホストできます。CloudHub 2.0 へのアプリケーションのデプロイ方法については、[Deploying Apps to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)を参照してください。

## [](#cloudhub)CloudHub

CloudHub は完全なサービスとしてのインテグレーションプラットフォーム (iPaaS) であり、ホスト環境を設定せずにアプリケーションをデプロイするためのサーバー機能を提供します。アプリケーションに割り当てるリソース数は、コントラクトによって制限されます。

[Anypoint Platform](https://anypoint.mulesoft.com)​ Runtime Manager のクラウドコンソールからアプリケーションをデプロイして、​[CloudHub](https://docs.mulesoft.com/cloudhub/)​ でホストできます。CloudHub へのアプリケーションのデプロイ方法については、[Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)を参照してください。

## [](#ハイブリッドデプロイメント)ハイブリッドデプロイメント

ハイブリッドデプロイメントオプションを使用すると、Runtime Manager のクラウドコンソールから Mule サーバーにアプリケーションをデプロイして、Runtime Manager を使用してアプリケーションを管理できます。このオプションにより、オンプレミスのセキュリティを柔軟に制御できますが、ホストインフラストラクチャを自分で用意する必要があります。

ハイブリッドオプションを使用するには、最初に Mule サーバーを Runtime Manager エージェントに登録します。その後、必要に応じて Runtime Manager からこれらのサーバーをサーバーグループやクラスターに追加することで、可用性を高めることができます。最後に、アプリケーションを Runtime Manager からサーバー、サーバーグループ、またはクラスターにデプロイします。

Mule サーバーにアプリケーションをデプロイする方法については、[自分のサーバーへのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)を参照してください。

## [](#anypoint-platform-private-cloud-edition)Anypoint Platform Private Cloud Edition

[Anypoint Platform Private Cloud Edition](https://docs.mulesoft.com/private-cloud/latest/)​ は、Anypoint Platform の管理機能とエンゲージメント機能をコンテナ化した配布であり、オンプレミスまたは組織のプライベートクラウド環境でホストします。

自分の組織では厳格な規制やコンプライアンス要件によってクラウドソリューションの使用が制限されている場合は、Anypoint Platform PCE を使用してアプリケーションをオンプレミスでデプロイしてホストできます。

アプリケーションを Anypoint Platform Private Cloud Edition にデプロイする方法の詳細については、[自分のサーバーへのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)を参照してください。

## [](#anypoint-runtime-fabric-デプロイメント)Anypoint Runtime Fabric デプロイメント

Anypoint Runtime Fabric は、Mule アプリケーションや API ゲートウェイのデプロイメントおよびオーケストレーションを自動化するコンテナサービスです。Runtime Fabric は AWS、Azure、仮想マシン (VM)、またはベアメタルサーバーの顧客の管理対象インフラストラクチャ内で実行されます。

Runtime Fabric には、必要なすべてのコンポーネントが含まれています。これらのコンポーネント (Docker や Kubernetes など) は、Mule Runtime や他の MuleSoft サービスと効率的に連携するように最適化されています。

Runtime Fabric オプションを使用するには、最初に Runtime Manager を使用して Runtime Fabric を作成する必要があります。その後、Runtime Fabric をインフラストラクチャにインストールします。最後に、Runtime Manager のクラウドコンソールから、作成した Runtime Fabric にアプリケーションをデプロイします。

[Anypoint Platform](https://anypoint.mulesoft.com)​ Runtime Manager のクラウドコンソールからアプリケーションをデプロイして、​[Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)​ でホストできます。Runtime Fabric へのアプリケーションのデプロイ方法の詳細については、[Deploying Mule Apps to Runtime Fabric Using Runtime Manager](https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-runtime-fabric)を参照してください。

## [](#デプロイメントオプションのアイコン)デプロイメントオプションのアイコン

Runtime Manager ドキュメントの各ページの先頭には、そのページのコンテンツが適用されるデプロイメントオプションを示すアイコンが表示されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">アイコン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><a class="image" href="#cloudhub-2-deployments"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/logo-cloud2-active.png" alt="logo cloud2 active" title="CloudHub 2.0"></a></span></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><a class="image" href="#cloudhub-deployments"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/logo-cloud-active.png" alt="logo cloud active" title="CloudHub"></a></span></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><a class="image" href="#hybrid-deployments"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/logo-hybrid-active.png" alt="logo hybrid active" title="Hybrid"></a></span></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><a class="image" href="#anypoint-platform-pce-deployments"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/logo-server-active.png" alt="logo server active" title="Anypoint Platform PCE"></a></span></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><a class="image" href="#anypoint-runtime-fabric-deployments"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/logo-rtf-active.png" alt="logo rtf active" title="Runtime Fabric"></a></span></p></td>
</tr>
</tbody>
</table>

## [](#runtime-manager-の機能)Runtime Manager の機能

各デプロイメントオプションで使用できる Runtime Manager の機能については、以下を参照してください。

- [高可用性](#高可用性)
- [\[JDK のバージョン\]](<#JDK のバージョン>)
- [負荷分散](#負荷分散)
- [ログ](#ログ)
- [監視](#監視)
- [\[Object Store\]](<#Object Store>)
- [スケジュール](#スケジュール)
- [セキュリティの更新](#セキュリティの更新)
- [共有リソースのサポート](#共有リソースのサポート)
- [トラブルシューティング](#トラブルシューティング)

### [](#高可用性)高可用性

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 17.647%;">
<col style="width: 52.9411%;">
<col style="width: 29.4119%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 つ以上のレプリカと Anypoint VPN によるクラスタリング経由。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-clustering#replica-scale-out" class="xref page">クラスタリング</a>​<br>
  ​<a href="https://docs.mulesoft.com/cloudhub-2/ps-vpn-about#vpn-ha" class="xref page">VPN 高可用性</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 つ以上のワーカーと Anypoint VPN によるクラスタリング経由。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/cloudhub-fabric" class="xref page">CloudHub High Availability Features</a><br>
  <a href="https://docs.mulesoft.com/cloudhub/vpn-high-availability" class="xref page">Anypoint VPN High Availability</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループまたはクラスター経由。クラスター化された Mule インスタンスには、永続的な VM キュー、トランザクション、クラスター全体のデータストレージを提供する分散共有メモリがあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/server-group-about" class="xref page">サーバーグループ</a><br>
  <a href="https://docs.mulesoft.com/jp/runtime-manager/cluster-about" class="xref page">クラスター</a><br>
  <a href="https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters" class="xref page">On-Premises Mule Runtime High Availability Cluster Overview</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループまたはクラスター経由。クラスター化された Mule インスタンスには、永続的な VM キュー、トランザクション、クラスター全体のデータストレージを提供する分散共有メモリがあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/server-group-about" class="xref page">サーバーグループ</a><br>
  <a href="https://docs.mulesoft.com/jp/runtime-manager/cluster-about" class="xref page">クラスター</a><br>
  <a href="https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters" class="xref page">On-Premises Mule Runtime High Availability Cluster Overview</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">自動アプリケーションフェールオーバー経由。アプリケーションごとに 2 つ以上のレプリカをデプロイすることにより、高可用性を実現できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-runtime-fabric" class="xref page">Deploying Mule Apps to Runtime Fabric Using Runtime Manager</a></p></td>
</tr>
</tbody>
</table>

### [](#jdk-バージョン)JDK バージョン

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">バージョン</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK 8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes" class="xref page">CloudHub 2.0 Runtime and Infrastructure Patch Update Release Notes</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK 8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/release-notes/cloudhub/cloudhub-runtimes-release-notes" class="xref page">CloudHub Runtime and Operating System Patch Update Release Notes</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる JDK の最小バージョンについては、Mule Runtime Engine のリリースノートを参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb" class="xref page">Mule Runtime Release Notes</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる JDK の最小バージョンについては、Mule Runtime Engine のリリースノートを参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb" class="xref page">Mule Runtime Release Notes</a></p></td>
</tr>
</tbody>
</table>

### [](#負荷分散)負荷分散

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 19.0476%;">
<col style="width: 38.0952%;">
<col style="width: 42.8572%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">サポートされる負荷分散</th>
<th class="tableblock halign-left valign-top">Alternative/Workaround</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションを 2 つ以上のレプリカにデプロイすると、CloudHub HTTP 負荷分散サービスはこれらのレプリカで要求を分散します。​<a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#scale-out-and-data-center-redundancy" class="xref page">「スケールアウトとデータセンターの冗長性」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションが複数のワーカーで動作している場合、CloudHub の共有ロードバランサーが自動的に受信トラフィックを分散します。​<a href="https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer" class="xref page">「専用ロードバランサー」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必要に応じて専用ロードバランサー (DLB) コンポーネントを使用することで、Anypoint Virtual Private Cloud (VPC) 内の CloudHub ワーカーにデプロイされている複数の Mule アプリケーションに外部トラフィックを転送できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされていません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">負荷分散は、オンプレミスリソースに接続されているツールで管理できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされていません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">負荷分散は、オンプレミスリソースに接続されているツールで管理できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本的な負荷分散を行うための内部ロードバランサー。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">また、Runtime Fabric から rsyslog サーバーにログを転送できます。</p></td>
</tr>
</tbody>
</table>

### [](#ログ)ログ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 18.1818%;">
<col style="width: 31.8181%;">
<col style="width: 31.8181%;">
<col style="width: 18.182%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">Alternative/Workaround</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 により、各レプリカのデプロイメントのメッセージとイベントおよび Mule Runtime Engine ログを含むログデータへのアクセスが可能になります。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-view-logs" class="xref page">Viewing Log Data for Deployed Apps</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub は、ログレベルのカスタマイズ、ログの検索、ログのダウンロードを行うためのログサービスを提供しています。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/viewing-log-data" class="xref page">View Log Data</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager のログ機能は、ハイブリッドデプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オンプレミスアプリケーションを設定することで、Splunk や ELK などの外部分析ソフトウェアにデータを送信できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software" class="xref page">Runtime Manager から外部分析ツールへのデータのエクスポート</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager のログ機能は、ハイブリッドデプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager のログ機能は、ハイブリッドデプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software" class="xref page">Runtime Manager から外部分析ツールへのデータのエクスポート</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric は、Anypoint Monitoring の Titanium ログをサポートしています。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">また、Runtime Fabric から rsyslog サーバーにログを転送できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/runtime-fabric/latest/manage-monitor-applications#logs" class="xref page">ログ</a></p></td>
</tr>
</tbody>
</table>

### [](#監視)監視

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 29.1666%;">
<col style="width: 37.5%;">
<col style="width: 16.6668%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 にデプロイされているアプリケーション用に、​<a href="https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager" class="xref page">Runtime Manager</a>​ でアラートを作成できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スレッドダンプを実行します。アプリケーションアラートを設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-monitor-apps" class="xref page">CloudHub 2.0 にデプロイされたアプリケーションの監視</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager のダッシュボードは、デプロイされているすべてのアプリケーションのパフォーマンスメトリクスを表示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイされたアプリケーションのアラート条件に基づくアラート。アプリケーションでイベントが発生したときに通知する標準的な通知。CloudHub Connector をアプリケーションのフローに追加し、任意のイベントによってトリガーされるカスタムアラートと通知を設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/monitoring" class="xref page">アプリケーションとサーバーの監視</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager のダッシュボードは、デプロイされているすべてのアプリケーションのパフォーマンスメトリクスを表示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイされたアプリケーションのアラート条件に基づくアラート。アプリケーションでイベントが発生したときに通知する標準的な通知。アラートが実行されているサーバーに関連するイベントによってトリガーされます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/monitoring" class="xref page">アプリケーションとサーバーの監視</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE は、Runtime Manager ダッシュボードをサポートしていません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイされたアプリケーションのアラート条件に基づくアラート。アプリケーションでイベントが発生したときに通知する標準的な通知。アラートが実行されているサーバーに関連するイベントによってトリガーされます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/monitoring" class="xref page">アプリケーションとサーバーの監視</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric エージェントでは、​<code>rtf.mulesoft.com/id</code>​ という表示ラベルの付いた Kubernetes デプロイメントを監視します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes によってデプロイメントの状態が更新されると、エージェントによってその更新がコントロールプレーンに送信されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/runtime-fabric/latest/#monitoring-application-deployments" class="xref page">アプリケーションデプロイメントの監視</a>​<br>
   ​<a href="https://docs.mulesoft.com/runtime-fabric/latest/manage-monitor-applications#logs" class="xref page">ログ</a></p></td>
</tr>
</tbody>
</table>

### [](#オブジェクトストア)オブジェクトストア

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 16.6668%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
<th class="tableblock halign-left valign-top">注記</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 でオブジェクトストアを使用するようにアプリケーションを設定する必要はありません。さらに、Mule 4 アプリケーションでは、Anypoint Runtime Manager コンソールから有効化できる Object Store v2 がサポートされています。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 で Object Store v2 を有効にする場合、レート制限がある点に注意してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/object-store/" class="xref page">Object Store v2 の概要</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub には、独自の事前設定されたデフォルトのオブジェクトストアがあり、オブジェクトストア用 Anypoint Connector を使用して参照できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Idempotent ルーターはメモリ内ストアでのみ動作します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/managing-application-data-with-object-stores" class="xref page">オブジェクトストアを使用したアプリケーションデータストレージの管理</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッドデプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアを使用するには、データを保存するためのデータベースを設定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/object-store-connector/latest/" class="xref page">Object Store Connector</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE デプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアを使用するには、データを保存するためのデータベースを設定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/object-store-connector/latest/" class="xref page">Object Store Connector</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric デプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアを使用するには、データを保存するためのデータベースを設定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/object-store-connector/latest/" class="xref page">Object Store Connector</a></p></td>
</tr>
</tbody>
</table>

### [](#スケジュール)スケジュール

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 19.0476%;">
<col style="width: 28.5714%;">
<col style="width: 28.5714%;">
<col style="width: 23.8096%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
<th class="tableblock halign-left valign-top">注記</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager を使用して、実行中のアプリケーションを変更することなく、デプロイされたアプリケーションのフロー内の Scheduler コンポーネントの表示と制御を行うことができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションスケジュールを表示するには、「Read Applications (アプリケーションの読み取り)」権限に加えて「Exchange Viewer (Exchange 閲覧者)」権限が必要です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules" class="xref page">Managing App Schedules</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager を使用して、デプロイされたアプリケーションのフロー内の Scheduler コンポーネントの表示と制御を行うことができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スクリプトを使用して CloudHub のスケジュールを管理することはできません。CloudHub のスケジュールを管理するには、​<strong>[Schedules (スケジュール)]</strong>​ タブまたは CloudHub API を使用してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/managing-schedules" class="xref page">Manage Schedules</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッドデプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タスクをスケジュールするには、フロー内で [Scheduler endpoint (Scheduler エンドポイント)] 要素を使用する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/mule-runtime/latest/scheduler-concept" class="xref page">Scheduler エンドポイント</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE デプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タスクをスケジュールするには、フロー内で [Scheduler endpoint (Scheduler エンドポイント)] 要素を使用する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/mule-runtime/latest/scheduler-concept" class="xref page">Scheduler エンドポイント</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric デプロイメントでは使用できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タスクをスケジュールするには、フロー内で [Scheduler endpoint (Scheduler エンドポイント)] 要素を使用する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/mule-runtime/latest/scheduler-concept" class="xref page">Scheduler エンドポイント</a></p></td>
</tr>
</tbody>
</table>

### [](#セキュリティの更新)セキュリティの更新

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 18.75%;">
<col style="width: 56.25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 によって必要に応じてセキュリティパッチが定期的に適用されるため、アプリケーションが保護されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-patch-updates" class="xref page">CloudHub 2.0 オペレーティングシステムのパッチ更新</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub によって必要に応じてセキュリティパッチが適用されるため、アプリケーションは保護され、月に 1 回 Mule が更新されてアプリケーションの安定性が保たれます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/cloudhub-app-runtime-version-updates" class="xref page">CloudHub Runtime の継続的な更新</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションをデプロイメントして実行を開始したら、選択したランタイムバージョンのセキュリティの更新を手動で適用する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#ハイブリッドデプロイメントのセキュリティ">ハイブリッドデプロイメントのセキュリティ</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションをデプロイメントして実行を開始したら、選択したランタイムバージョンのセキュリティの更新を手動で適用する必要があります。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションのランタイムバージョンでセキュリティの更新が利用できる場合は、Runtime Manager で更新を表示して適用できます。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#共有リソースのサポート)共有リソースのサポート

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 17.647%;">
<col style="width: 58.8235%;">
<col style="width: 23.5295%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
<th class="tableblock halign-left valign-top">詳細情報</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">共有スペースは、マルチテナント環境で実行される Mule インスタンスを含むリソースの拡張性の高いクラウドです。CloudHub 2.0 は、サポートされているリージョンごとに 1 つの共有スペースを提供し、そこにインテグレーションアプリケーションをデプロイします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-shared-space-about" class="xref page">Shared Spaces</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub にデプロイされた各アプリケーションは個別の仮想サーバーで実行されます。ドメインを使用してアプリケーション間のポートやその他のリソースの共有する必要はありません。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オンプレミスにデプロイする場合は、​<code>Domain</code>​ Mule プロジェクトを作成することができます。このプロジェクトでは、フローを定義せずに、同じサーバー上にデプロイされる他のアプリケーションとの間で共有するグローバル設定要素のセットを定義します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#オンプレミスアプリケーションデプロイメントでの共有リソースのサポート">オンプレミスアプリケーションデプロイメントでの共有リソースのサポート</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オンプレミスにデプロイする場合は、​<code>Domain</code>​ Mule プロジェクトを作成することができます。このプロジェクトでは、フローを定義せずに、同じサーバー上にデプロイされる他のアプリケーションとの間で共有するグローバル設定要素のセットを定義します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#オンプレミスアプリケーションデプロイメントでの共有リソースのサポート">オンプレミスアプリケーションデプロイメントでの共有リソースのサポート</a></p></td>
</tr>
</tbody>
</table>

### [](#トラブルシューティング)トラブルシューティング

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメントオプション</th>
<th class="tableblock halign-left valign-top">実装</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 は​<a href="https://docs.mulesoft.com/jp/runtime-manager/insight" class="xref page">インサイト</a>​トラブルシューティングツールをサポートしていません。代わりに ​<a href="https://docs.mulesoft.com/jp/monitoring/" class="xref page">Anypoint Monitoring</a>​ を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/insight" class="xref page">インサイト</a>​というトラブルシューティングツールを使用すると、Runtime Manager を使用してデプロイした Mule アプリケーション上のビジネストランザクションやイベントを詳細に調べることができます。[Insight (インサイト)] タブではインサイト分析機能を有効にしてメタデータオプションを指定できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/insight" class="xref page">インサイト</a>​というトラブルシューティングツールを使用すると、Runtime Manager を使用してデプロイした Mule アプリケーション上のビジネストランザクションやイベントを詳細に調べることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private Cloud Edition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE には、​<a href="https://docs.mulesoft.com/jp/runtime-manager/insight" class="xref page">インサイト</a>​トラブルシューティングツールはありません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring を使用して、Runtime Fabric にデプロイされたアプリケーションの情報を表示します。クラスターとコンポーネントの健全性状況を取得するには、Runtime Fabric コマンドラインツールを使用します。​<a href="https://docs.mulesoft.com/runtime-fabric/latest/manage-monitor-applications" class="xref page">「Runtime Fabric にデプロイされたアプリケーションの監視」</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>

## [](#ハイブリッドデプロイメントのセキュリティ)ハイブリッドデプロイメントのセキュリティ

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](#hybrid-deployments)

デフォルトでは、各 Mule Runtime Engine で Runtime Manager エージェントによってプッシュされたメタデータのみがクラウドに転送されます。アプリケーションデータは公開されません。

エージェントは Mule の監視と制御を行い、データをコントロールプレーンにパブリッシュします。Runtime Manager エージェント API をコールして、外部システムから Mule を制御できます。また、Mule が外部システムにデータを公開するように指定することもできます。

ID や最終平均値など、アプリケーションの監視や制御に有用なデータをエージェントが転送するようにデフォルトの動作を変更できます。 [「Runtime Manager エージェント」](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)​を参照してください。

また、機密データをトークナイズすることもできます。​[「トークナイゼーションをサービスとして Mule アプリケーションに直接公開」](https://docs.mulesoft.com/jp/anypoint-security/tokenization-from-a-mule)​を参照してください。

## [](#オンプレミスアプリケーションデプロイメントでの共有リソースのサポート)オンプレミスアプリケーションデプロイメントでの共有リソースのサポート

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](#hybrid-deployments) [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](#anypoint-platform-pce-deployments)

オンプレミスにデプロイする場合は、​`Domain`​ Mule プロジェクトを作成することができます。このプロジェクトでは、フローを定義せずに、同じサーバー上にデプロイされる他のアプリケーションとの間で共有するグローバル設定要素のセットを定義します。

この方法により、各アプリケーションで同じ設定やログイン情報を繰り返し定義する手間を省くことができます。 また、同じ HTTP ホストおよびポート、あるいは他の排他的なリソースでリスンするように複数のアプリケーションを設定することもできます。

[「共有リソースの定義」](https://docs.mulesoft.com/mule-runtime/latest/shared-resources)​を参照してください。

## [](#関連情報)関連情報

- [ホスティングオプション](https://docs.mulesoft.com/hosting-home/)
- [Anypoint Studio](https://docs.mulesoft.com/studio/)
- [CloudHub のアプリケーションの開発](https://docs.mulesoft.com/cloudhub/developing-applications-for-cloudhub)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)
- [CloudHub 2.0 へのアプリケーションのデプロイ](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)
- [CloudHub 2.0 の機能](https://docs.mulesoft.com/cloudhub-2/ch2-features)
- [自分のサーバーへのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)
- [Runtime Fabric へのアプリケーションおよび API プロキシのデプロイ](https://docs.mulesoft.com/runtime-fabric/latest/deploy-index)