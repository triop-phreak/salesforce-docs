---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 268b4ac14f8193542428095e8323b40de253384c36d4abe6b3cabe2ecacf5584
title: Flex Gateway の要件と制限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-review-prerequisites.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-review-prerequisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5046e1c68c0b9238383bf1ebf74355d84e48f8071fd9bcc549d6ce4f6d77c740
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# Flex Gateway の要件と制限

Anypoint Flex Gateway をダウンロードしてインストールする前に、次の要件と制限を確認してください。

## [](#権限の要件)権限の要件

Flex Gateway を実行するには以下の権限が必要です。

- Runtime Manager での​_「Manage Servers (サーバーの管理)」_​権限と​_「Read Servers (サーバーの参照)」_​権限

これらの権限は、Anypoint Platform 管理者が Access Management で追加できます。 詳細は、​[「チーム権限の管理」](https://docs.mulesoft.com/jp/access-management/configure-teams#manage-team-permissions)​を参照してください。

また、Anypoint Platform 管理者は、適切な権限を付与して接続アプリケーションを追加することもできます。 詳細は​[「接続アプリケーション」](https://docs.mulesoft.com/jp/access-management/connected-apps-overview)​を参照してください。

接続アプリケーションを使用して Flex Gateway を登録するには、次のスコープが必要です。

- サーバーの管理
- サーバーの参照
- View Organization (組織の表示)

## [](#ソフトウェア要件)ソフトウェア要件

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

Flex Gateway は、クラウドネイティブなアーキテクチャで動作するように設計されています。したがって、Linux VM ごとにゲートウェイインスタンスを 1 つだけしかインストールできません。単独の VM に複数のインスタンスをインストールすることはできません。

### [](#コンテナデプロイメントのソフトウェア要件)コンテナデプロイメントのソフトウェア要件

Flex Gateway では以下がサポートされます。

- Docker
- Podman

さらに、Flex Gateway では次のコンテナオーケストレーションサービスがサポートされます。

- Amazon Elastic Container Service (Amazon ECS)
- Azure Container Service (ACS)
- Google Cloud Run
- AWS Fargate

## [](#ハードウェア要件)ハードウェア要件

1 つの Flex Gateway で複数のバックエンド API をサポートできます。より多くのバックエンド API をサポートするには、複数のレプリカまたは追加の Flex Gateway をデプロイすることができます。サイズについての詳細は、[Flex Gateway のリソースのサイズ](https://docs.mulesoft.com/jp/gateway/1.8/flex-sizing-guide)を参照してください。

Flex Gateway には、Intel または AMD-64 プロセッサーが必要です。

## [](#limits)制限

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Limit (制限)</th>
<th class="tableblock halign-right valign-top">Value (値)</th>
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
<p>ゲートウェイインスタンスごとの API</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>600</p>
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
<p>50</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この 50 件のアップストリームは、さまざまなルートの組み合わせです。<br>
詳細は、​<a href="https://docs.mulesoft.com/jp/api-manager/latest/create-instance-task-flex#limits" class="xref page">複数のアップストリームの制限</a>​を参照してください。</p>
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
</tbody>
</table>

## [](#ポートipホスト名の許可リスト要件)ポート、IP、ホスト名の許可リスト要件

Flex Gateway が MuleSoft で管理されるオンライン Anypoint Platform API やサービスと通信できるようにするには、以下の外部リソースのホスト名とポートを許可リストに登録する必要があります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンとの接続、内部メトリクスのプッシュ、カスタムポリシーバイナリのダウンロードに必要</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>arm-mcm2-service.kprod.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートレイヤーとの通信に必要</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>logging.ingestion.us-east-1.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>metering.ingestion.us-east-1.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>monitoring.ingestion.us-east-1.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kprod.s3.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>configuration-resolver.prod.cloudhub.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>us1.ingest.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>flex-packages.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway をダウンロードおよびインストールするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンとの接続、内部メトリクスのプッシュ、カスタムポリシーバイナリのダウンロードに必要</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>arm-mcm2-service.kprod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートレイヤーとの通信に必要</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>logging.ingestion.eu-central-1.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>metering.ingestion.eu-central-1.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>eu1.ingest.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>monitoring.ingestion.eu-central-1.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンへの分析データの送信に必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>configuration-resolver.prod-eu.msap.io</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mTLS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kprod-eu.s3.eu-central-1.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポリシーをダウンロードするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>flex-packages.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway をダウンロードおよびインストールするのに必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>flex-packages.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">両方</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway をダウンロードおよびインストールするのに必須</p></td>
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