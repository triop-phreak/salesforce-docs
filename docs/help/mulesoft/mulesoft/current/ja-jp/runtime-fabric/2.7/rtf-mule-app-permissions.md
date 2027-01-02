---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e69011d8e415c90c27c83884787aced5061e8d5b568a2059cac9c9c92a75d390
title: Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/rtf-mule-app-permissions.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtf-mule-app-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d374b38a6b6f3e6d4ac321b5208590678aa9d854c59d5b1f3e2e138c4ef9b39c
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限

Runtime Fabric プラットフォームにデプロイされた Mule アプリケーションは基盤となる Kubernetes API サーバーにはアクセスしません。デフォルトで、Mule アプリケーションデプロイメントには RBAC 設定 (​`Role`​ と ​`Rolebindings`​) がありません。

ただし、Mule アプリケーションのユースケースに K8s (Kubernetes) API アクセスが必要な場合、カスタマイズ CRD (カスタムリソース定義) を使用して ​`automountserviceaccounttoken`​ を有効化し、​`Role`​ (お客様所有) と ​`Rolebinding`​ (お客様所有) を Runtime Fabric コアソフトウェアがデプロイメントごとに作成するサービスアカウントにアタッチすることで、この動作を上書きできます。[Mule アプリケーション Kubernetes リソースのカスタマイズ](https://docs.mulesoft.com/jp/runtime-fabric/2.7/customize-kubernetes-crd)を参照してください。

## [](#関連情報)関連情報

- [Runtime Fabric のコントロールプレーン権限](https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtf-permissions)
- [RTFCTL の Kubernetes 権限の有効化](https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtfctl-permissions)
- [Runtime Fabric 向けの Kubernetes の設定](#)