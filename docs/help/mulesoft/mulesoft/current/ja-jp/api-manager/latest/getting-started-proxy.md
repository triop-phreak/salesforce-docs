---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 433281a41ee9d025d9e29216806f0e878408a92d60b2956a52cfcb45ee924a92
title: API 管理の入門
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/getting-started-proxy.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/getting-started-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1e0a71aea69e8caa9ac2eca636f4e6c9f33d89fcc3c38cee6d748dfed0d23dad
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API 管理の入門

API Manager を使用して、API インスタンスにポリシーを適用したり、コントラクト、アラート、SLA 層を追加したりできます。さらに、CloudHub または CloudHub 2.0 で実行される API のランタイムを設定できます。Mule Runtime Engine (Mule) やハイブリッドを使用して API ランタイムをデプロイすることもできますが、最短で最も簡単な方法は API プロキシを直接 CloudHub にデプロイすることです。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">スタンドアロンサーバーで API を実行している場合、​<a href="#manage-exchange-api-task.adoc" class="xref unresolved">従来の API 作成フロー</a>​を使用して API を管理します。</td></tr></tbody></table>

次の手順を使用して API を管理できます。

1. [Exchange での API アセットの作成](https://docs.mulesoft.com/jp/exchange/to-create-an-asset#create-an-api-asset)
    
    Exchange で REST、HTTP、または SOAP API アセットを作成し、API Manager でそれを API インスタンスとして管理できます。
2. [API Manager での API インスタンスの追加](https://docs.mulesoft.com/jp/api-manager/latest/api-instance-landing-page)
    
    API インスタンスは、アップストリーム用の API のプロキシです。API インスタンスはポリシーの適用をサポートし、API ゲートウェイにデプロイできます。
3. [API Manager でのポリシーの適用](https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-secure-conn)
    
    ポリシーは API の機能を拡張し、セキュリティなど特定の機能を適用します。ポリシーはアクセスとトラフィックを制御できます。たとえば、ポリシーは通常、認証、アクセス、割り当てられたコンシューム量、サービスレベルアクセス (SLA) を制御できます。

## [](#関連情報)関連情報

- [SLA 層について](https://docs.mulesoft.com/jp/api-manager/latest/defining-sla-tiers)
- [API へのアクセス権の付与について](https://docs.mulesoft.com/jp/api-manager/latest/api-contracts-landing-page)
- [API プロキシについての詳細](https://docs.mulesoft.com/jp/api-manager/latest/api-proxy-landing-page)