---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d3db2aff4dd3c787a700a7ab4e7372278d4812cb00fd1b9c9ec4026068c0e0ff
title: Runtime Fabric のインストールに向けた VM/ベアメタルクラスターの準備
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/index-vm-bare-metal.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/index-vm-bare-metal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f0142a05e9bfaead07f4b0e35e13ee87e42366de66534582994ea152c5c14178
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# Runtime Fabric のインストールに向けた VM/ベアメタルクラスターの準備

MuleSoft では、Kubernetes (K8s) の重大度の高い脆弱性に対する迅速なパッチの提供と、MuleSoft で既存の K8s への投資や運用実績をさらに活用するための方法を求めるフィードバックをお客様から頂いています。ご要望に応えるため、MuleSoft は、AWS、Microsoft、Google、IBM といった業界をリードする管理 K8s プラットフォームベンダーと提携しました。その結果、MuleSoft は、これらのベンダーが開発した安全で可用性の高い管理 K8s プラットフォーム経由での K8s の提供に積極的に移行しつつあり、可視性や拡張性に限界がある Runtime Fabric アプライアンスのブラックボックスアプローチへの投資を終了します。

Runtime Fabric は、AWS、Google、Microsoft、そして IBM の RedHat Openshift ソリューションとの互換性があります。これらのソリューションでは、一貫したセキュリティパッチが迅速に提供されます。これらのインテグレーションにより、Kubernetes エコシステムへのこれまでの投資を容易に活用できます。

パブリッククラウドとのアフィニティと組織内の Kubernetes の専門知識に応じて、以下の自己管理 Red Hat OpenShift 製品を利用して、オンプレミスと公開クラウドのベアメタルソリューションを実装できます。

- [Red Hat OpenShift Kubernetes エンジン (エントリレベル)](https://www.redhat.com/en/technologies/cloud-computing/openshift/kubernetes-engine)
- [Red Hat OpenShift Container Platform (OCP)](https://www.redhat.com/en/technologies/cloud-computing/openshift/container-platform)
- [Red Hat OpenShift Platform Plus](https://www.redhat.com/en/technologies/cloud-computing/openshift/platform-plus)

これらのいずれかのソリューションを利用してクラスター上で K8s をセットアップしたら、Runtime Fabric のインストールセクションに進んで、AKS や EKS へのインストールと同じように Runtime Fabric を設定してください。

## [](#アプライアンスユーザー向けの変更)アプライアンスユーザー向けの変更

既存のアプライアンスユーティリティユーザーは、現在 Runtime Fabric アプライアンスデプロイメントに割り当てられているライセンス済みのコア容量を、公開クラウド上の Runtime Fabric、OpenShift、Mule Runtime Standalone など、お客様がホストする任意のデプロイメントに移行できます。Flexible Hybrid Deployment 権を持つお客様は、vCore を使用するようにコアを変換して、この容量を CloudHub 2.0 上で利用することもできます。

## [](#選択可能な移行オプション)選択可能な移行オプション

- サービスとしてのインテグレーションプラットフォームを探しているのであれば、 [Cloudhub 2.0](https://www.mulesoft.com/platform/saas/cloudhub-ipaas-cloud-based-integration)​ をお勧めします。この MuleSoft のフラッグシップ製品は、運用オーバーヘッドを最小限に抑えています。
- 公開クラウドの知識と Kubernetes クラスターの管理についてある程度の専門知識がある場合は、​[公開クラウドの Kubernetes クラスター上の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-self-managed)​ に移行してください。Runtime Fabric は以下のクラウドでサポートされます。
    
    - [AWS Elastic Kubernetes Service 上の Runtime Fabric](https://developer.mulesoft.com/tutorials-and-howtos/runtime-fabric/runtime-fabric-aws-elastic-kubernetes-service/)
    - [AWS EKS-Anywhere 上の Runtime Fabric](https://aws.amazon.com/eks/eks-anywhere/)
    - [Google Kubernetes Engine 上の Runtime Fabric](https://developer.mulesoft.com/tutorials-and-howtos/runtime-fabric/runtime-fabric-azure-kubernetes-service/)
    - [Microsoft Azure Kubernetes Service 上の Runtime Fabric](https://developer.mulesoft.com/tutorials-and-howtos/runtime-fabric/runtime-fabric-google-kubernetes-engine/)
- 公開 Kubernetes ディストリビューションを使用して自社のベアメタルソリューションを標準化する場合は、 [IBM OpenShift 製品でサポートされる Runtime Fabric](https://www.youtube.com/watch?v=MYOeX5qjYew)​ の説明に従ってください。次の 7 つの製品には、事前作成された認定済みアセット、コネクタ、オペレーターが含まれているため、オンプレミスと公開クラウドのベアメタルソリューションの両方を実装できます。
- 管理クラウドサービス
    
    - [AWS の Red Hat OpenShift サービス (ROSA)](https://aws.amazon.com/rosa/)
    - [Azure Red Hat Openshift (ARO)](https://azure.microsoft.com/en-us/products/openshift/)
    - [GCP の Red Hat OpenShift Dedicated](https://cloud.google.com/blog/products/gcp/red-hats-openshift-dedicated-now-generally-available-on-google-cloud)
    - [IBM Cloud の Red Hat OpenShift](https://www.ibm.com/cloud/openshift)
- 自己管理型サービス
    
    - [Red Hat OpenShift Kubernetes エンジン (エントリレベル)](https://www.redhat.com/en/technologies/cloud-computing/openshift/kubernetes-engine)
    - [Red Hat OpenShift Container Platform (OCP)](https://www.redhat.com/en/technologies/cloud-computing/openshift/container-platform)
    - [Red Hat OpenShift Platform Plus](https://www.redhat.com/en/technologies/cloud-computing/openshift/platform-plus)
- Kubernetes に投資しておらず、自社でホストしている環境を使い続ける場合は、Mule Runtime Standalone を利用できます。このデプロイメントモデルは、ランタイムの弾力性と過剰な管理オーバーヘッドを抑えています。

## [](#ユーザーが利用できるアクションアプライアンス)ユーザーが利用できるアクションアプライアンス

EOL 期日までに上記のいずれかのオプションを選択して移行を済ませてください。

標準サポート、拡張サポート、EOL サポートの詳細は、 [「バージョン設定ポリシーとサポートポリシー」](https://www.mulesoft.com/legal/versioning-back-support-policy#support-matrix)​を参照してください。