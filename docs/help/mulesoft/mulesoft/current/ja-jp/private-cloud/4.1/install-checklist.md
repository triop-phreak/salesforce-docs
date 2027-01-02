---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bb232b6ffd466a5d8c9bf867cc7c57e1dfdabdcd22725002add5e9fe48859d4
title: Anypoint Platform PCE の前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.1/install-checklist.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.1/install-checklist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c05021eb3c30e38d613a4b787b842f722f6bc873785c7841144cace051e7ce2
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
# Anypoint Platform PCE の前提条件

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) バージョン 4.x 以降を、プロビジョニングおよび管理する Kubernetes (K8s) クラスターにインストールできます。

MuleSoft は、以下のセクションに記載されている一般的な K8s プロバイダーでインストールを実行しました。選択したプロバイダーで Anypoint Platform PCE をインストールするためのハードウェアおよびソフトウェア要件は、このドキュメントで特に指定されていない限り、各プロバイダーによって決まります。

開始する前に、組織の運用、ネットワーク、セキュリティの各チームで、記載されているインフラストラクチャの前提条件を確認してください。確認の対象には、K8s クラスター、ハードウェア、ソフトウェア、ネットワーキング、NFS ストレージ、コンテナレジストリ、インストーラーノード、ストレージ要件が含まれます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Anypoint Platform PCE をインストールする前に、インストールに関与する MuleSoft プロフェッショナルサービスに連絡してください。</p>
</div>
<div class="paragraph">
<p>Anypoint Platform PCE をインストールするには、オペレーティングシステム、NFS、および他のソフトウェアの特定のバージョンが必要です。Anypoint Platform PCE で発生するほとんどの問題は、インストールやアップグレードの前に必要な環境が設定されていなかったことに起因します。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#kubernetes-クラスターの要件)Kubernetes クラスターの要件

- サポートされる Kubernetes プロバイダー:  
    
    - Rancher Kubernetes エンジン (RKE2)
    - Red Hat OpenShift
    - Amazon EKS Anywhere
    - Amazon EKS
- クラスター設定:  
    
    - 専用ノードで Kubernetes コントロールプレーンコンポーネントを実行します。できれば、Kubernetes コントロールプレーン用に 3 つのノードを割り当ててください。
    - Anypoint Platform PCE ワークロード専用のクラスターワーカーノードを用意してください。K8s コントロールプレーンノードで Anypoint Platform PCE ポッドを実行しないでください。前提条件をチェックして、PCE ワークロードがワーカーノードでスケジュールおよび実行できることを確認してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">K8s コントロールプレーンノードで Anypoint Platform PCE ワークロードを実行すると、Anypoint Platform PCE とクラスターの両方のパフォーマンスが低下する可能性があります。</td></tr></tbody></table>

## [](#ハードウェア要件)ハードウェア要件

Anypoint Platform PCE は Kubernetes アプリケーションとして実行されます。すべてのサービスをスケジュールおよび実行するための最低限必要なハードウェアを次に示します。

- 32 vCPU
- 128 GiB メモリ
- x​86\_64​ アーキテクチャ

これらのリソースは、4 個以上のワーカーノードにプロビジョニングして分散できます。PCE では、クラスターセットアップで 3 個のレプリカを使用してデプロイおよび設定されるデータサービスのホストとして 3 個以上のワーカーノードが必要です。アンチアフィニティルールに準拠するために、これらの 3 個のレプリカが 3 個の個別のノードで実行されていることを確認してください。

クラスターノードの最小要件は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ノード数</th>
<th class="tableblock halign-left valign-top">ノード構成</th>
<th class="tableblock halign-left valign-top">合計リソース</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 vCPU および 32 GiB メモリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">32 vCPU および 128 GiB メモリ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4 vCPU および 16 GiB メモリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40 vCPU および 160 GiB メモリ</p></td>
</tr>
</tbody>
</table>

### [](#ロードバランサーの設定)ロードバランサーの設定

任意の方法を使用してクライアント要求を分散するようにロードバランサーを設定できます。ほとんどのコンテキストで優れた結果を得られるため、ラウンドロビン方式を使用してください。ネットワークのすべてのマシンで使用可能な IP アドレスを使用してロードバランサーにアクセスできることを確認してください。

ロードバランサーが次の TCP ポートにルーティングされることを確認してください。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 1. TCP ポートのルーティング要件</caption>
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ロードバランサーポート</th>
<th class="tableblock halign-left valign-top">インスタンスポート</th>
<th class="tableblock halign-left valign-top">内部用途</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>80</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30080</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPs への HTTP のリダイレクト</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>443</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30443</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS ポート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>8083</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30883</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime で証明書の認証および更新を行うための HTTPS ポート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>8889</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30889</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime を接続するための WebSocket ポート</p></td>
</tr>
</tbody>
</table>

それぞれのケースで、ロードバランサーポートでリスンし、受信要求をインスタンスポートにリダイレクトするようにロードバランサーを設定します。Anypoint Platform PCE のインストールには、設定済みの各インスタンスポートでリスンし、「内部用途」列に記載したアクションを実行する内部 NGINX サーバーが含まれます。

ロードバランサーがアドレス ​`HTTP:10256/healthz`​ をポーリングしてプラットフォームサーバーで状態チェックを実行し、アクセス可能であることを確認するようにします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ロードバランサーで SSL 証明書を設定しないでください。TLS 終了は、アクセス管理を使用して設定された証明書でプラットフォームによって処理されます。​<a href="https://docs.mulesoft.com/jp/private-cloud/4.1/config-workflow" class="xref page">「Anypoint Platform PCE の設定」</a>​を参照してください。</td></tr></tbody></table>

詳細は、プロバイダー特有の要件を参照してください。

- [Rancher Kubernetes エンジン (RKE2) - ハードウェア](https://docs.rke2.io/install/requirements#hardware)
- [Red Hat OpenShift](https://docs.openshift.com/container-platform/4.16/installing/overview/index.html)
- [Amazon EKS Anywhere (EKS-A)](https://anywhere.eks.amazonaws.com/docs/getting-started/baremetal/bare-prereq/)

## [](#ソフトウェア要件)ソフトウェア要件

要件は以下のとおりです。

- オペレーティングシステム: RHEL 8.10、9.4

詳細は、プロバイダー特有の要件を参照してください。

- [Rancher Kubernetes エンジン (RKE2) - ソフトウェア](https://docs.rke2.io/install/requirements#operating-systems)
- [Red Hat OpenShift](https://docs.openshift.com/container-platform/4.16/installing/overview/index.html)
- [Amazon EKS Anywhere (EKS-A)](https://anywhere.eks.amazonaws.com/docs/getting-started/baremetal/bare-prereq/)

## [](#ネットワーク要件)ネットワーク要件

Anypoint Platform PCE と通信するには、以下のポートを使用します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロトコル</th>
<th class="tableblock halign-left valign-top">ポート/範囲</th>
<th class="tableblock halign-left valign-top">目的</th>
<th class="tableblock halign-left valign-top">送信元</th>
<th class="tableblock halign-left valign-top">宛先</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP/UDP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">53</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">内部クラスター DNS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2379、2380、4001、7001</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">etcd 分散型データベース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4242</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes API サーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HAProxy による Kubernetes API Server の負荷分散</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Prometheus node-exporter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10248、10250</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes Kubelet</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10249</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes kube-プロキシ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10251 ～ 10252</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes コントローラーマネージャーおよびスケジューラー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10257 ～ 10259</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes コントローラーマネージャーおよびスケジューラー (セキュア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30000 ～ 32767</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">内部サービスのポート範囲</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8472</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オーバーレイ VXLAN ネットワーク</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30080</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP 公開アクセス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS 公開アクセス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30889</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Websocket</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30883</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime 認証サービス (証明書更新用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
</tbody>
</table>

Anypoint Platform PCE ノードは、HTTPS 経由でロードバランサーのプラットフォーム API アドレスにアクセスする必要があります。

詳細は、プロバイダー特有の要件を参照してください。

- [Rancher Kubernetes エンジン (RKE2) - ネットワーキング](https://docs.rke2.io/install/requirements#operating-systems)
- [Red Hat OpenShift - ネットワーキング](https://docs.openshift.com/container-platform/4.16/networking/understanding-networking.html)
- [Amazon EKS Anywhere (EKS-A) - ネットワーキング](https://anywhere.eks.amazonaws.com/docs/clustermgmt/networking/networking-and-security/)

## [](#nfs-ストレージ要件)NFS ストレージ要件

[NFS サーバーの前提条件](https://docs.mulesoft.com/jp/private-cloud/4.1/verify-nfs) 参照

## [](#コンテナレジストリ要件)コンテナレジストリ要件

要件は以下のとおりです。

- TLS を介して保護されている必要があります。
- インストーラーノードおよび Kubernetes クラスターからアクセス可能である必要があります。
- ユーザー名とパスワード、または証明書ベースの認証のいずれかで保護されている必要があります。新しい証明書や更新された証明書をすべてのノードに配布し、TLS 通信が中断しないようにしてください。

## [](#インストーラーノードの要件)インストーラーノードの要件

要件は以下のとおりです。

- オペレーティングシステム: RHEL、Ubuntu、またはその他の Linux ベースのシステム。
- ストレージは最小 100GB が必要です。
- kubeconfig.yaml を使用して Kubernetes クラスターにアクセス可能であること。
    
    - クラスターは ​`cluster:admin`​ へのアクセスが必要です。これは、Anypoint Platform PCE インストーラーがさまざまな種類のリソースを作成するためです。
    - クラスターは、Anypoint Platform PCE インストーラージョブやほかのサポートサービスを実行するため、PCE コア名前空間での​`参照/更新`​アクセス権が必要です。
- プライベートコンテナレジストリへのアクセスと接続
- OpenShift では、Anypoint Platform PCE をインストールするために SecurityContextConstraints を使用します。

Anypoint Platform PCE 4.1 の ​`pcectl`​ バイナリを実行する前に、次の要件を満たしていることを確認してください。

- Linux ベースのオペレーティングシステムを使用している
- glibc (GNU C ライブラリ) バージョン 2.28 以上を使用している  
    glibc バージョンを確認するには、次のコマンドを実行します。
    
    ldd --version
- Python バージョン 3.12 以降を使用してる  
    Python バージョンを確認するには、次のコマンドを実行します。
    
    python --version
- gpg (GnuPG) バージョン 2.1 以上を使用している  
    gpg バージョンを確認するには、次のコマンドを実行します。
    
    gpg --version

## [](#ストレージ要件)ストレージ要件

要件は以下のとおりです。

Anypoint Platform PCE バージョン 4.1 以降では、すべての永続的なデータは Persistent Volume Claim (PVC) に保存されます。Kubernetes Storage Class が PVC を制御します。

次のサービスでは、最小およびデフォルトのストレージサイズで PVC を使用します。

- SeaweedFS - S3 オブジェクトストアサービス - 合計 120Gi
- Stolon - PostgreSQL HA データベース - 合計 100 Gi
- Prometheus - TSDB for k8s メトリクス (省略可能) - デフォルト 50Gi

これらのサービスで使用するストレージクラスは同じものを使用できます。基盤として選択したインフラストラクチャまたはストレージソリューションの種類によって、ストレージクラスの設定は異なる場合があります。

`input.yaml`​ ファイルを更新することでインストール中に PVC ストレージサイズを更新できます。ストレージサイズを更新するには、次のセクションを確認してください。

```json
# Storage class configuration for persistent data services
storageConfiguration:
 pceobjectstore:
   type: "persistentVolumeClaim"
   storageClass: "<storage-class-name>"
   controlPlaneSize: "20Gi" # Optional. Defaults to 10Gi
   volumeSize: "200Gi" # Optional. Defaults to 100Gi
   volumeIndexSize: "20Gi" # Optional. Defaults to 10Gi
 stolon:
   type: "persistentVolumeClaim"
   storageClass: "<storage-class-name>"
   size: "300Gi" # Optional. Defaults to 100Gi
```

前の例では、オブジェクトストアが 240GiB、stolon が 300 Gi に増加した SeaweedFS のストレージを確認できます。

同様に、監視スタックのストレージサイズを設定するには、次の設定を使用します。

```json
# Configuration options for monitoring stack
monitoringAppConfiguration:
 monitoringStack:
   enabled:  True # Defaults to True. Must be set to False for Openshift clusters.
   values: | # Optional. If not provided, the default values will be used.
      prometheus:
        prometheusSpec:
          storageSpec:
            volumeClaimTemplate:
              spec:
                storageClassName: 'local-path',
                accessModes: ["ReadWriteOnce"]
                resources:
                  requests:
                    storage: 50Gi
```

## [](#プラットフォーム構成)プラットフォーム構成

Anypoint Platform PCE にアクセスできるようにするため、Anypoint Platform PCE をインストールする前に、入力設定ファイルで次のように指定してください。

- プラットフォーム DNS
- ファイルシステム DNS
- 最初のユーザーアカウントの詳細
    
    - 組織名
    - ユーザー名
    - メール
    - パスワード
- プラットフォーム証明書および証明書キー (プラットフォーム DNS の Subject Alternative Name (SAN) を含む)

## [](#関連情報)関連情報

- [Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のインストール](https://docs.mulesoft.com/jp/private-cloud/4.1/install-workflow)