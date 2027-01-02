---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f79303c5d69a73742a343c36d8edb61f415c2b5c588a7e9e587c048387132825
title: Flex Gateway の複数リージョンデプロイメント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-architecture-multi-region.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-multi-region
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 25e0baa7546aef1d2a0fb12aa0e5d5f8d23abc2e7337eeecd1f8b9c61831b869
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# Flex Gateway の複数リージョンデプロイメント

Flex Gateway を複数のリージョンにインストールして、レイテンシーを低減し、ライブフェールオーバーを確実に実行します。ほとんどの実装は、複数の Flex Gateway または複数の Flex レプリカを使用して設定できます。どちらを選択するかによって、Redis 共有ストレージ、ポリシー、ログに関する考慮事項が異なります。Flex レプリカについての詳細は、​[「Flex レプリカ」](https://docs.mulesoft.com/jp/gateway/1.10/#replicas)​を参照してください。

以下のすべての図は、接続モードで実行されている Flex Gateway を示しています。ローカルモードで実行されている Flex Gateway での唯一の違いは、Anypoint Platform がデプロイメントモデルに存在しないことです。これは、Flex Gateway とアップストリームおよびダウンストリームサービス間の情報の流れには影響しません。

実装図では、Kubernetes の用語が使用されていますが、このアーキテクチャは、適切なネットワーク制御が適用された他の技術スタックに拡張できます。

## [](#implementation-1)実装 1: 2 つの個別のリージョンで同じ API を使用する高可用性

実装 1 では、リージョン固有ではないトラフィックに対して高可用性を提供します。DNS サービスはアクティブ-アクティブフェールオーバー用に設定されます。つまり、常に各リージョンでトラフィックを処理します。

### [](#implementation-1a)実装 1A: クロスリージョン Flex Gateway

この実装では、次のようになります。

- 1 つの Flex Gateway には、複数のリージョンに分散する Flex レプリカがあります。
- Flex Gateway は Anypoint Platform に 1 回登録され、複数のリージョンと可用性ゾーンにデプロイされます。
- 各 Flex Gateway のログとメトリクスは Anypoint Platform で統合されます。
- DNS サービスはアクティブ-アクティブフェールオーバー用に設定され、常にトラフィックをいずれかのリージョンに転送します。
- Gateway にデプロイされた API は、すべてのリージョンおよび可用性ゾーンで使用できます。
- アップストリームサービスやポリシーを含む API 設定はすべてのリージョンで同じです。アップストリームサービスはリージョンに依存しない必要があります。つまり、DNS がローカルであるか、DNS にリージョンへの参照がないかのいずれかです。
- Redis クラスターをリージョン間で複製する必要があります。複製しない場合、Redis 共有ストレージを使用できません。Redis の複製は、トラフィックがリージョン固有でない場合に必要です。
- 唯一のクロスリージョントラフィックは Redis 同期です。

次の図では、異なるリージョンおよび可用性ゾーンの Flex レプリカに個別の Kubernetes デプロイメントがあります。

![さまざまなリージョンにデプロイされた Flex レプリカの高可用性をサポートするために必要なサービスが含まれている実装 1A の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/high-availability-1a.png)

### [](#implementation-1b)実装 1B: リージョン固有の Flex Gateway

この実装では、次のようになります。

- 各リージョンに個別の Flex Gateway があり、すべてのリソースが独立したエンティティとして存在します。
- リージョンごとに個別の Flex Gateway が登録されます。
- リージョン固有の各 API インスタンスには、Anypoint Platform の個別のメトリクス、アラート、ログがあります。
- 設定がリージョン間で似ている場合でも、ポリシーはリージョン固有です。
- DNS サービスはアクティブ-アクティブフェールオーバー用に設定され、常にトラフィックをいずれかのリージョンに転送します。
- API デプロイメントは Flex Gateway ごとに固有です。リージョンでサポートされる API ごとに、API インスタンスをリージョンの Flex Gateway にデプロイする必要があります。
- API グループはコントラクト (アクセス要求) をリージョン間で共有できます。設定で API グループが必要でない場合があります。
- Redis 共有ストレージでは同期は不要です。
- クロスリージョントラフィックはありません。

次の図では、すべての API が重複しているため、同一の設定は不要です。

![リージョン固有の Flex Gateway の高可用性をサポートするために必要なサービスが含まれている実装 1B の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/high-availability-1b.png)

## [](#implementation-2)実装 2: API の障害回復

この実装は、​[実装 1A: クロスリージョン Flex Gateway](#implementation-1a)​と似ています。ただし、DNS サービスがアクティブ-パッシブのため、スタンバイリージョンは、プライマリリージョンが健全でなくなった場合のみトラフィックを受信します。この実装では、実装 1A よりも設定の複雑さが軽減されます。

フェールオーバー中のキャッシュ損失が受け入れられる場合、Redis 同期は不要です。

次の図では、異なる可用性ゾーンの Flex レプリカに個別の Kubernetes デプロイメントがあります。リージョン B は高可用性を提供しますが、リージョン A が健全でない場合のみトラフィックを受信します。

![Flex Gateway で API の障害回復を有効にするために必要なサービスが含まれている実装 2 の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/high-availability-2.png)

## [](#implementation-3)実装 3: 最も近いリージョンへのトラフィックの転送

[実装 3A: 同じポリシーを使用する API へのトラフィックの転送](#implementation-3a)​と​[実装 3B: 異なるポリシーを使用する API へのトラフィックの転送](#implementation-3b)​の両方で、Flex Gateway は最も都合の良いリージョンにトラフィックを転送して、レイテンシーを低減します。ポリシー要件に従って実装を選択します。

### [](#implementation-3a)実装 3A: 同じポリシーを使用する API へのトラフィックの転送

この実装は​[実装 1A: クロスリージョン Flex Gateway](#implementation-1a)​と似ており、考慮事項は同じです。ただし、要求が特定のリージョンに送信されるため、Redis の複製は不要です。各リージョンの高可用性または障害回復ゾーンを設定し、API の可用性を確保します。

![顧客の要求を最も近いリージョンに転送するために必要なサービスが含まれている実装 3A の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/high-availability-3a.png)

### [](#implementation-3b)実装 3B: 異なるポリシーを使用する API へのトラフィックの転送

この実装は​[実装 1B: リージョン固有の Flex Gateway](#implementation-1b)​と似ており、考慮事項は同じです。リージョン固有のゲートウェイをデプロイし、必要なポリシーを各 API に適用します。各リージョンの高可用性または障害回復ゾーンを設定し、API の可用性を確保します。

![顧客の要求を最も近いリージョンに転送するために必要なサービスが含まれている実装 3B の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/high-availability-3b.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">SLA のレート制限をすべてのリージョンに適用するには、すべてのリージョンでレート制限が同じである必要があります。コントラクトを統合するには、API グループを使用します。</td></tr></tbody></table>