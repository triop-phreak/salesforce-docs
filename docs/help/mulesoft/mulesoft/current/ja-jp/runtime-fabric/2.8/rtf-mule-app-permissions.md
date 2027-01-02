---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d7a94f61175f75af8aa84901edc98f3951d99c1e074d792545e7594325be861
title: Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/rtf-mule-app-permissions.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtf-mule-app-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 126714c9a25c576bde6caf411cc8c18ef0f77661a90013eac41263bc66d2610f
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限

Runtime Fabric プラットフォームにデプロイされた Mule アプリケーションは基盤となる Kubernetes API サーバーにはアクセスしません。デフォルトで、Mule アプリケーションデプロイメントには RBAC 設定 (​`Role`​ と ​`Rolebindings`​) がありません。

ただし、Mule アプリケーションのユースケースに K8s (Kubernetes) API アクセスが必要な場合、カスタマイズ CRD (カスタムリソース定義) を使用して ​`automountserviceaccounttoken`​ を有効化し、​`Role`​ (お客様所有) と ​`Rolebinding`​ (お客様所有) を Runtime Fabric コアソフトウェアがデプロイメントごとに作成するサービスアカウントにアタッチすることで、この動作を上書きできます。[Mule アプリケーション Kubernetes リソースのカスタマイズ](https://docs.mulesoft.com/jp/runtime-fabric/2.8/customize-kubernetes-crd)を参照してください。

## [](#関連情報)関連情報

- [Runtime Fabric のコントロールプレーン権限](https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtf-permissions)
- [RTFCTL の Kubernetes 権限の有効化](https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtfctl-permissions)
- [Runtime Fabric 向けの Kubernetes の設定](#)