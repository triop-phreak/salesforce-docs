---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb9df3d3b37b4e011f330454122bc76ca3b07271134e0a4a4a97f1e3f9588954
title: Anypoint DataGraph のホスティングオプションとネットワーキング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/hosting-options.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/hosting-options
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fbba7e8db256d2670b2d5bfa1b5c593d662e3121523454a548e581067d9b3971
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# Anypoint DataGraph のホスティングオプションとネットワーキング

Anypoint DataGraph では、次の Anypoint Platform ホスティングオプションとネットワーク設定がサポートされています。

## [](#anypoint-platform-コントロールプレーンホスティングオプション)Anypoint Platform コントロールプレーンホスティングオプション

Anypoint DataGraph は、米国および EU のクラウドコントロールプレーンホスティングで使用できます。

## [](#anypoint-platform-ランタイムプレーンホスティングオプション)Anypoint Platform ランタイムプレーンホスティングオプション

Anypoint DataGraph は、API を統合スキーマに追加するときに指定した宛先 URL に接続する必要があります。次のシナリオのいずれかを満たす場合は、ランタイムプレーンで追加の設定を行う必要はありません。

- API 実装が CloudHub で実行されている。
- API 実装がスタンドアロンインスタンスで実行され、Anypoint Virtual Private Cloud (Anypoint VPC) に接続されている。
- API 実装がランタイムプレーンホスティングオプションで実行され、公開されている。

API インスタンスがスタンドアロンインスタンスで実行され、公開されておらず、Anypoint VPC に接続されていない場合は、最初にスタンドアロンランタイムを Anypoint VPC とペアリングする必要があります。詳細は、​[「ネットワークとの Anypoint VPC 接続の申請」](https://docs.mulesoft.com/cloudhub/to-request-vpc-connectivity)​を参照してください。

## [](#anypoint-datagraph-アーキテクチャとネットワーキング)Anypoint DataGraph アーキテクチャとネットワーキング

Anypoint DataGraph は、ビジネスグループのデフォルトリージョン内の Anypoint Platform で実行される完全に管理されたサービスです。次の図は、DataGraph の一般的なネットワークアーキテクチャを示しています。

![Anypoint DataGraph および Anypoint Platform の一般的なネットワークアーキテクチャ](/mulesoft/current/ja-jp/datagraph/_images/datagraph-network-architecture.png)

公開インターネットからのコンシューマーの要求は、CloudHub または Anypoint Virtual Private Cloud (Anypoint VPC) の設定に応じて、共有または専用のロードバランサーを介して Anypoint DataGraph に転送されます。DataGraph は、統合スキーマを構成する基盤となる API に要求を送信します。同様に、Anypoint DataGraph UI で変更を行うと、それらの変更により、ランタイムプレーンの Anypoint DataGraph の更新がトリガーされます。

ロードバランサーのポート 8082 を使用できない場合は、​[CloudHub 専用ロードバランサー (DLB) を使用するための新しい URL を Anypoint DataGraph に設定](https://docs.mulesoft.com/jp/datagraph/set-dlb)​する必要があります。

## [](#関連リソース)関連リソース

- [Anypoint Platform ホスティングオプション](https://docs.mulesoft.com/hosting-home/)