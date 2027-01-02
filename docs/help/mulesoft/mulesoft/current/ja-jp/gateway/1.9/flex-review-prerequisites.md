---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aae263db8b5f10047e63fdd087a18911f83817d68f11178da7f7ae1e4f3a93b8
title: Flex Gateway の要件と制限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-review-prerequisites.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-review-prerequisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 400800c6735f9e6ff79804974ca3e6460c490470e45fe3bc187f8faf788ab659
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# Flex Gateway の要件と制限

Anypoint Flex Gateway をダウンロードしてインストールする前に、次の要件と制限を確認してください。

## [](#flex-gateway-の要件)Flex Gateway の要件

### [](#権限の要件)権限の要件

Flex Gateway を使用するには、次の権限が必要です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 30%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">可能な操作</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage Servers (サーバーの管理)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーおよび Flex Gateway リソースを作成、更新、削除する。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループの特定の環境に割り当てられる Runtime Manager 権限。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Servers (サーバーの参照)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーおよび Flex Gateway リソースを参照する。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループの特定の環境に割り当てられる Runtime Manager 権限。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Usage Viewer (使用状況閲覧者)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ゲートウェイメトリクスを参照する。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織管理者のみがルート組織レベルで追加できる使用状況権限。</p>
</div></div></td>
</tr>
</tbody>
</table>

これらの権限は、Anypoint Platform 管理者が Access Management で追加できます。 詳細は、​[「チーム権限の管理」](https://docs.mulesoft.com/jp/access-management/configure-teams#manage-team-permissions)​を参照してください。

### [](#接続アプリケーションのスコープの要件)接続アプリケーションのスコープの要件

接続アプリケーションを使用して自己管理 Flex Gateway を登録するには、次のスコープが必要です。

- Manage Servers (サーバーの管理)
- Read Servers (サーバーの参照)
- View Organization (組織の表示)

## [](#管理-flex-gateway-リソースの要件)管理 Flex Gateway リソースの要件

管理 Flex Gateway your を使用するには、ビジネスグループに次の管理 Flex Gateway リソースの 1 つ以上が必要です。

- Large Managed Flex Gateways (大規模管理 Flex Gateway)
- Small Managed Flex Gateways (小規模管理 Flex Gateway)

これらのリソースは継承されません。管理 Flex Gateway リソースをビジネスグループに再配信するには、​[「既存のビジネスグループ間のリソースの再配信」](https://docs.mulesoft.com/jp/access-management/business-groups#redistribute-resources)​を参照してください。

## [](#管理-flex-gateway-非公開スペースの要件)管理 Flex Gateway 非公開スペースの要件

管理 Flex Gateway を使用するには、CloudHub 2.0 に非公開スペースを作成したか、他の誰かが作成した非公開スペースへのアクセス権があることを確認します。

非公開スペースを作成するには、[Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)を参照してください。

## [](#自己管理-flex-gateway-のソフトウェア要件)自己管理 Flex Gateway のソフトウェア要件

Flex Gateway は Windows、または Windows で実行されている Docker ではサポートされません。

### [](#kubernetes-および-openshift-デプロイメントのソフトウェア要件)Kubernetes および OpenShift デプロイメントのソフトウェア要件

Flex Gateway を実行するためには以下のソフトウェアが必要です。

- 少なくとも Kubernetes 1.21 または OpenShift 4.8。
- Ingress v1 (安定)。設定リソースで ​`apiVersion: networking.k8s.io/v1`​ を API バージョンとして指定する必要があります。
- プライベートクラウドまたはデータセンター。
    
    または、次のようなクラウドプロバイダー。
    
    - Google Kubernetes Engine (GKE)
    - Amazon Elastic Kubernetes Service (Amazon EKS)
    - Azure Kubernetes Service (AKS)

- Helm バージョン 3.0.0 以降が必要です。

### [](#linux-デプロイメントのソフトウェア要件)Linux デプロイメントのソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンの Linux で動作します。

- Amazon Linux 2023
- CentOS 8
- Debian (Bullseye, Bookworm)
- Red Hat Enterprise Linux (9)
- IBM Power (ppc64le) の Red Hat Enterprise Linux (9)
- SUSE Linux Enterprise (SLES 15 SP3)
- IBM Power (ppc64le) の SUSE Linux Enterprise (SLES 15 SP3)
- Ubuntu (Focal, Jammy)

Flex Gateway は、クラウドネイティブなアーキテクチャで動作するように設計されています。そのため、単独の Linux VM への複数のインストールはサポートされません。Linux VM ごとにゲートウェイインスタンスを 1 つだけしかインストールできません。

### [](#コンテナデプロイメントのソフトウェア要件)コンテナデプロイメントのソフトウェア要件

Flex Gateway では以下がサポートされます。

- Docker
- Podman

さらに、Flex Gateway では次のコンテナオーケストレーションサービスがサポートされます。

- Amazon Elastic Container Service (Amazon ECS)
- Azure Container Service (ACS)
- Google Cloud Run
- AWS Fargate

## [](#自己管理-flex-gateway-のハードウェア要件)自己管理 Flex Gateway のハードウェア要件

1 つの Flex Gateway で複数のバックエンド API をサポートできます。より多くのバックエンド API をサポートするには、複数のレプリカまたは追加の Flex Gateway をデプロイすることができます。サイズについての詳細は、[自己管理 Flex Gateway のリソースのサイズ変更](https://docs.mulesoft.com/jp/gateway/1.9/flex-sizing-guide)を参照してください。

Flex Gateway には、Intel または AMD-64 プロセッサーが必要です。

## [](#ポートipホスト名の許可リスト要件)ポート、IP、ホスト名の許可リスト要件

Flex Gateway が MuleSoft で管理されるオンライン Anypoint Platform API やサービスと通信できるようにするには、次の外部リソースのホスト名とポートを許可リストに登録する必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プレーン</th>
<th class="tableblock halign-left valign-top">ホスト</th>
<th class="tableblock halign-left valign-top">ポート</th>
<th class="tableblock halign-left valign-top">モード</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">プロトコル</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンとの接続、内部メトリクスのプッシュ、カスタムポリシーバイナリのダウンロードに必要。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>arm-mcm2-service.kprod.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートレイヤーとの通信に必要。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>logging.ingestion.us-east-1.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>metering.ingestion.us-east-1.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>monitoring.ingestion.us-east-1.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kprod.s3.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>configuration-resolver.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>us1.ingest.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>flex-packages.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway をダウンロードおよびインストールするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンとの接続、内部メトリクスのプッシュ、カスタムポリシーバイナリのダウンロードに必要。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>arm-mcm2-service.kprod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートレイヤーとの通信に必要。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>logging.ingestion.eu-central-1.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>metering.ingestion.eu-central-1.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>eu1.ingest.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>monitoring.ingestion.eu-central-1.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>configuration-resolver.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kprod-eu.s3.eu-central-1.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>flex-packages.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway をダウンロードおよびインストールするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>flex-packages.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway をダウンロードおよびインストールするのに必須。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ポート 9998 は内部プロセス用に予約されているため、​<code>ApiInstance</code>​ 定義では使用しないでください。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#limits)Flex Gateway の制限

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限</th>
<th class="tableblock halign-right valign-top">値</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リクエストヘッダー</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>60 KB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求がこの制限を超えると、​<code>「431」</code>​応答を受信します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ペイロード</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>1 MB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この制限は、ペイロードのバッファ (メッセージログを使用したペイロードのログなど) のみに適用されます。ペイロードにアクセスしない場合、ペイロードサイズに制限はありません。<br>
ペイロードがこの制限を超えると、「413」応答を受信します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ごとのコントラクト</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>1,000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この制限を超えることはサポートされていませんが、エラーは発生しません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ゲートウェイインスタンスごとのコントラクト</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>10,000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この制限を超えることはサポートされていませんが、エラーは発生しません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ごとのアップストリーム</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>100</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>100 個のアップストリームは、さまざまなルートの組み合わせで構成できます。<br>
詳細は、​<a href="https://docs.mulesoft.com/jp/api-manager/latest/create-instance-task-flex#limits" class="xref page">複数のアップストリームの制限</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API あたりのルート数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>100</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルートあたりのアップストリーム数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>10</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#managed-flex-gateway-limits)管理 Flex Gateway の制限

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限</th>
<th class="tableblock halign-right valign-top">値</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>大規模管理ゲートウェイインスタンスごとの API</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>500</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この制限を超えることはサポートされていませんが、エラーは発生しません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>小規模管理ゲートウェイインスタンスごとの API</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>50</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この制限を超えることはサポートされていませんが、エラーは発生しません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>大規模管理ゲートウェイの 1 秒あたりの要件</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>500</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>小規模管理ゲートウェイの 1 秒あたりの要件</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>100</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#自己管理-flex-gateway-の制限)自己管理 Flex Gateway の制限

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限</th>
<th class="tableblock halign-right valign-top">値</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リクエストヘッダー</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>60 KB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>要求がこの制限を超えると、​<code>「431」</code>​応答を受信します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自己管理ゲートウェイインスタンスごとの API</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>1,000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この制限を超えることはサポートされていませんが、エラーは発生しません。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#flex-gateway-環境変数)Flex Gateway 環境変数

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">環境変数</th>
<th class="tableblock halign-right valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">機能</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FLEX_CONNECTION_IDLE_TIMEOUT_SECONDS</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>60</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続がタイムアウトになるまでアイドル状態を維持できる最大秒数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>1048576 (1 MB)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい接続の読み書きバッファの最大サイズ (バイト)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FLEX_ENVOY_HEADERS_ENABLED</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Envoy ヘッダーを許可 (​<code>true</code>​) または要求から削除 (​<code>false</code>​) します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FLEX_STREAM_IDLE_TIMEOUT_SECONDS</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>300</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリームがインバウンド (クライアントから Flex Gateway) またはアウトバウンド (Flex Gateway からアップストリームサービス) 方向のデータを受信せずにアイドル状態を続けられる最大秒数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FLEX_UPSTREAM_CONNECTION_IDLE_TIMEOUT_SECONDS</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>60</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway とアップストリームサービス間のストリームが要求から要求までの間にアイドル状態を続けられる最大秒数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FLEX_UPSTREAM_RESPONSE_TIMEOUT_SECONDS</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>15</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway がアップストリームサービスからの応答を待機する最大秒数。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#関連情報)関連情報

- [接続モードでのタイムアウトの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-timeout)
- [ローカルモードでのタイムアウトの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-timeout)