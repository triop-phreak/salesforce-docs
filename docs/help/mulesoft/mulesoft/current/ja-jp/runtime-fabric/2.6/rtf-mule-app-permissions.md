---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dbd6d2ef5554f5f76bb2ed2604bfe00bcf1d755233c3686d1ce9f2301ace5279
title: Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/rtf-mule-app-permissions.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/rtf-mule-app-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88ee26f9f6b52a335210cf013b6b19923372de45d0802644458a988fa060555e
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限

Runtime Fabric プラットフォームにデプロイされた Mule アプリケーションは基盤となる Kubernetes API サーバーにはアクセスしません。デフォルトで、Mule アプリケーションデプロイメントには RBAC 設定 (​`Role`​ と ​`Rolebindings`​) がありません。

ただし、Mule アプリケーションのユースケースに K8s (Kubernetes) API アクセスが必要な場合、カスタマイズ CRD (カスタムリソース定義) を使用して ​`automountserviceaccounttoken`​ を有効化し、​`Role`​ (お客様所有) と ​`Rolebinding`​ (お客様所有) を Runtime Fabric コアソフトウェアがデプロイメントごとに作成するサービスアカウントにアタッチすることで、この動作を上書きできます。[Mule アプリケーション Kubernetes リソースのカスタマイズ](https://docs.mulesoft.com/jp/runtime-fabric/2.6/customize-kubernetes-crd)を参照してください。

## [](#関連情報)関連情報

- [Runtime Fabric のコントロールプレーン権限](https://docs.mulesoft.com/jp/runtime-fabric/2.6/rtf-permissions)
- [RTFCTL の Kubernetes 権限の有効化](https://docs.mulesoft.com/jp/runtime-fabric/2.6/rtfctl-permissions)
- [Runtime Fabric 向けの Kubernetes の設定](#)