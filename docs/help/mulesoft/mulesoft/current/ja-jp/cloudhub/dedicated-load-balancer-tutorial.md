---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b241840ea0865ebae5b9905fc476fbfd3b72928d763096c0b0aa24228bc0f337
title: CloudHub ロードバランサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/dedicated-load-balancer-tutorial.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/dedicated-load-balancer-tutorial
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c623c2d1adf346f8ef43bf8f433b9ebbabdc359710baa18ccfe9915b20d3e811
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# CloudHub ロードバランサー

CloudHub は次の 2 種類のロードバランサーを提供します。

- 共有ロードバランサー
    
    基本的な負荷分散機能を提供します。
- 専用ロードバランサー
    
    これを使用すると、Anypoint Virtual Private Cloud (Anypoint VPC) 内で 1 つ以上のカスタムロードバランサーをデプロイおよび設定できます。

## [](#共有ロードバランサー)共有ロードバランサー

CloudHub は、すべての環境で使用できるデフォルトの共有ロードバランサーを提供します。共有ロードバランサーは、TCP 負荷分散などの基本機能を提供します。共有ロードバランサーでは、カスタム SSL 証明書やプロキシルールを設定できません。

また、共有ロードバランサーでは、プラットフォームの安定性を確保できる低いレート制限が設定されます。MuleSoft はこの制限を定期的に監視し、必要に応じて拡大します。共有ロードバランサーのレート制限はリージョンに従って適用されます。アプリケーションを複数のリージョンのワーカーにデプロイしている場合、各リージョンのレート制限が異なる場合があります。

アプリケーションが共有ロードバランサーのレート制限を超えると、ロードバランサーは「429 Service Unavailable (429 サービスは使用できません)」の応答を返します。

カスタムロードバランサー設定を実行するか、レート制限のしきい値を上げるには、専用ロードバランサーを使用する必要があります。

共有ロードバランサーは TLS バージョン 1.1 および TLS 1.2 をサポートします。

## [](#専用ロードバランサー)専用ロードバランサー

専用ロードバランサーを使用すると、次のことができます。

- アプリケーションを実行するさまざまな CloudHub ワーカー内で負荷分散を処理する。
- カスタム証明書を提供し、必要に応じて双方向 SSL クライアント認証を適用するように SSL 設定を定義する。
- カスタムドメインにアプリケーションをマップするプロキシルールを設定する。
    
    これにより、アプリケーションを 1 つのドメイン下でホストできます。
- CloudHub で API を介して HTTP ストリーミングを有効にします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">アップロードできる最大ファイルサイズは 1000MB です。</td></tr></tbody></table>

専用ロードバランサーは Anypoint Platform の省略可能なコンポーネントです。

専用ロードバランサーについては、​[「専用ロードバランサー」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-dedicated-load-balancer)​を参照してください。

## [](#関連情報)関連情報

- [CloudHub](https://docs.mulesoft.com/jp/cloudhub/)
- [Virtual Private Cloud](https://docs.mulesoft.com/jp/cloudhub/virtual-private-cloud)
- [専用ロードバランサーアーキテクチャ](https://docs.mulesoft.com/jp/cloudhub/lb-architecture)
- [CloudHub API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/)
- [CloudHub で API を介して DLB ストリーミング機能を有効にする方法](https://help.mulesoft.com/s/article/How-to-Enable-DLB-Streaming-Feature-via-the-API-in-Cloudhub-1-0)