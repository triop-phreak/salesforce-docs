---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ac646476e6a5cb890d11094de179df7520bb5af97d189d9cfdd2e71162973d7
title: 共有ストレージモデル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-architecture-shared-storage.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-architecture-shared-storage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: decea7db28a050093a7726b2cb9bd64dbea708e9b627f126cca13c96c18c597b
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# 共有ストレージモデル

共有ストレージを設定する場合、できる限り Flex Gateway の近くに Redis 共有ストレージサービスを配置することをお勧めします。

Redis 共有ストレージサービスが同じクラスターまたは Virtual Private Cloud (VPC) 内でローカルに使用できる場合、相互認証トランスポートレイヤーセキュリティ (mTLS) 接続がなくても、共有ストレージと通信できます。

Flex Gateway と共有ストレージサービス間の接続を設定するには、以下を参照してください。

- [接続モードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-shared-storage-config)
- [ローカルモードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-shared-storage-config)

次の図では、Kubernetes の用語が使用されていますが、このアーキテクチャは、適切なネットワーク制御が適用された他の技術スタックに拡張できます。

Redis 共有ストレージを同じ Kubernetes クラスター内に Flex Gateway として配置することも、同じ VPC 内で Flex Gateway としてインスタンス化することもできます。

## [](#同じクラスター内の共有ストレージ)同じクラスター内の共有ストレージ

![Redis 共有ストレージは、Flex Gateway レプリカとして同じクラスター内にあります](/mulesoft/current/ja-jp/gateway/1.9/_images/redis-same-cluster.png)

## [](#同じ-vpc-内の共有ストレージ)同じ VPC 内の共有ストレージ

![Redis 共有ストレージは、Flex Gateway レプリカとして同じ VPC 内にありますが、同じクラスター内にはありません](/mulesoft/current/ja-jp/gateway/1.9/_images/redis-same-vpc.png)

## [](#関連情報)関連情報

- [接続モードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-shared-storage-config)
- [ローカルモードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-shared-storage-config)
- [接続モードでの Flex Gateway 設定キャッシュの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-replica-caching)