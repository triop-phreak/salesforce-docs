---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1181f15b6be2c62d8202be98a2f05a34f5c6eec191fef2a81723675ab0ec5cfd
title: 共有ストレージモデル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-architecture-shared-storage.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-shared-storage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34b0ed192d6d8179ea0e8353a9412cbf9d969bb7528f35614f64bd23347abe97
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 共有ストレージモデル

共有ストレージを設定する場合、できる限り Flex Gateway の近くに Redis 共有ストレージサービスを配置することをお勧めします。

Redis 共有ストレージサービスが同じクラスターまたは Virtual Private Cloud (VPC) 内でローカルに使用できる場合、相互認証トランスポートレイヤーセキュリティ (mTLS) 接続がなくても、共有ストレージと通信できます。

Flex Gateway と共有ストレージサービス間の接続を設定するには、以下を参照してください。

- [接続モードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-shared-storage-config)
- [ローカルモードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-shared-storage-config)

次の図では、Kubernetes の用語が使用されていますが、このアーキテクチャは、適切なネットワーク制御が適用された他の技術スタックに拡張できます。

Redis 共有ストレージを同じ Kubernetes クラスター内に Flex Gateway として配置することも、同じ VPC 内で Flex Gateway としてインスタンス化することもできます。

## [](#同じクラスター内の共有ストレージ)同じクラスター内の共有ストレージ

![Redis 共有ストレージは、Flex Gateway レプリカとして同じクラスター内にあります](/mulesoft/current/ja-jp/gateway/1.10/_images/redis-same-cluster.png)

## [](#同じ-vpc-内の共有ストレージ)同じ VPC 内の共有ストレージ

![Redis 共有ストレージは、Flex Gateway レプリカとして同じ VPC 内にありますが、同じクラスター内にはありません](/mulesoft/current/ja-jp/gateway/1.10/_images/redis-same-vpc.png)

## [](#関連情報)関連情報

- [接続モードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-shared-storage-config)
- [ローカルモードで共有ストレージを設定する](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-shared-storage-config)
- [接続モードでの Flex Gateway 設定キャッシュの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-replica-caching)