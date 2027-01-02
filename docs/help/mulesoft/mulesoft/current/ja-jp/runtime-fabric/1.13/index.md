---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 83109537943efc2ae195468188ebfa37121276b1e8cfa00ab878415d14ca76a7
title: Anypoint Runtime Fabric の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/index.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b22baeb1ad33be6ae516362de31e18fa523f9f45fa4dec3e0df5df005a6b9353
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Anypoint Runtime Fabric の概要

Anypoint Runtime Fabric は、Anypoint Platform を介した集中管理を使用して、あらゆる環境で Mule アプリケーション、複合 API、および API ゲートウェイを実行できるコンテナサービスです。

Anypoint Runtime Fabric のいくつかの機能を次に示します。

- アプリケーションサーバーごとに個別の Mule Runtime サーバーを実行することによるアプリケーション間の分離。
- 同じ一連のリソースで複数のバージョンの Mule Runtime サーバーを実行する機能。
- 複数のレプリカにわたるアプリケーションのスケーリング。
- 自動化されたアプリケーションフェールオーバー。
- Anypoint Runtime Manager を使用したアプリケーション管理。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">アカウントで Anypoint Runtime Fabric を有効にする方法については、カスタマーサクセスマネージャーにお問い合わせください。</td></tr></tbody></table>

Anypoint Runtime Fabric には、次の 2 つの管理オプションがあります。

- **自己管理型 Kubernetes の Runtime Fabric**​: 運用および管理する既存の Kubernetes 環境にインストールする Runtime Fabric のバージョン。このバージョンでは、Amazon Elastic Kubernetes Service (Amazon EKS)、Azure Kubernetes Service (AKS)、Google Kubernetes Engine (GKE) がサポートされます。
- **VM/ベアメタルの Runtime Fabric**​: MuleSoft が必要なソフトウェアインフラストラクチャコンポーネント (Docker や Kubernetes など) を提供する Runtime Fabric のバージョン。このバージョンは、運用および管理する仮想マシンにインストールします。

これらの各オプションには、独自のシステム要件とインストール手順があります。各オプションについての詳細は、​[「自己管理型 Kubernetes の Runtime Fabric」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-self-managed)​および​[「VM/ベアメタルの Anypoint Runtime Fabric」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-vm-bare-metal)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime Fabric オプション</th>
<th class="tableblock halign-left valign-top">IT 管理者</th>
<th class="tableblock halign-left valign-top">MuleSoft 組織のシステム管理者</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自己管理型 Kubernetes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IT 管理者は Amazon EKS、AKS、または GKE で Kubernetes クラスターを作成および設定する必要があります。この役割は、Runtime Fabric のインストールと Kubernetes の管理も担当します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform 内で Runtime Fabric を作成し、アプリケーションをデプロイし、その他のタスクを実行します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>VM/ベアメタル</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric を実行するインフラストラクチャを作成および設定します。この役割は、Runtime Fabric をインストールし、その運用中に基盤となるインフラストラクチャを管理する責任もあります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform 内で Runtime Fabric を作成し、アプリケーションをデプロイし、その他のタスクを実行します。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#自己管理型-kubernetes-の-runtime-fabric-と-vmベアメタルの-runtime-fabric-の機能サポートマトリックス)自己管理型 Kubernetes の Runtime Fabric と VM/ベアメタルの Runtime Fabric の機能サポートマトリックス

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. 自己管理型 Kubernetes の Runtime Fabric と VM/ベアメタルの Runtime Fabric でサポートされる機能</caption>
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">自己管理型 Kubernetes の Runtime Fabric</th>
<th class="tableblock halign-left valign-top">VM/ベアメタルの Runtime Fabric</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mules および API ゲートウェイのデプロイのサポート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Kubernetes と Docker</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>含まれない。<br>
Kubernetes および Docker のインスタンスを Amazon EKS、AKS、または GKE クラスター経由で提供します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Included (インクルード)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Linux ディストリビューションでのインストール</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RHEL および CentOS のみでサポート</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ノードの自動スケーリング</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS、Azure、または Google Cloud の機能を使用してサポート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート対象外</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>外部ログ転送</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>外部ログ転送サービスを提供する必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Included (インクルード)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部ロードバランサー</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部ロードバランサー (イングレスコントローラー) を提供する必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Included (インクルード)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Security Edge</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート対象外</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Security トークナイゼーション</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート対象外</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オペレーションセンター</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>含まれない<br>
AWS、Azure、または Google Cloud で監視とアラートを有効にできます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Included (インクルード)</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#anypoint-runtime-fabric-とスタンドアロン-mule-runtime-ハイブリッドデプロイメント)Anypoint Runtime Fabric とスタンドアロン Mule Runtime (ハイブリッドデプロイメント)

Mule アプリケーションのハイブリッドデプロイメントでは、Mule Runtime の 1 つのバージョンをサーバーにインストールし、1 つ以上のアプリケーションをサーバーにデプロイする必要があります。各アプリケーションは、Mule Runtime サーバーとそれに割り当てられたリソースを共有します。証明書やデータベース接続などの他のリソースも、ドメインを使用して共有される場合があります。

Anypoint Runtime Fabric は、異なる方法でリソースをプロビジョニングします。各 Mule アプリケーションや API ゲートウェイは、独自の Mule Runtime およびコンテナ内で実行されます。コンテナで使用できるリソースは、Mule アプリケーションや API プロキシのデプロイ時に指定します。これにより、Mule アプリケーションは他の連動関係を使用せずに複数のノードにわたって水平方向にスケールできます。また、同じノードのリソースに対して異なるアプリケーションが相互に競合しないようになります。

## [](#関連情報)関連情報

- [自己管理型 Kubernetes の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-self-managed)
- [VM/ベアメタルの Anypoint Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-vm-bare-metal)