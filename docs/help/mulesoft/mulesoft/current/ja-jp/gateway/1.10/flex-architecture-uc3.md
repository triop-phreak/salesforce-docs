---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b4be9c9104a3215fe15524d82a7149c99cd7c171887fce6ad6c1169a22da5d5b
title: "ユースケース 3: 組織以外が所有している API が組織が所有している API コンシューマーに公開されている"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-architecture-uc3.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f1ade025910a3f0855761581d83f96466b05cd9f2929f784ec5208ec83b5af45
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# ユースケース 3: 組織以外が所有している API が組織が所有している API コンシューマーに公開されている

ユースケース 3 では、組織以外が所有している API が組織が所有している API コンシューマーに公開されているシナリオのすべてのパターンをカバーしています。

ユースケースの例:

- 支払サービスが外部サービスプロバイダーから換算レートを取得する必要がある。
- 内部 API コンシューマーが組織の外部 ServiceNow インスタンス (SaaS サービス) にアクセスする。

## [](#pattern-7)パターン 7: 組織以外の外部 API が組織の内部コンシューマーに公開されている

パターン A では、Flex Gateway をエグレスとしてデプロイします。Flex Gateway を使用して、外部サービスへのフローを監視、制御、強化できます。また、外部アクセスのレート制限やメトリクスおよび分析の追跡を行うこともできます。

![Flex Gateway は、外部 API からの受信トラフィックを監視するエグレスとして機能します。](/mulesoft/current/ja-jp/gateway/1.10/_images/ad-uc-1-p-3.png)

次の図は、Kubernetes で組織以外の外部 API が組織の内部コンシューマーに公開されているシナリオの物理的な実装を示しています。この図では、ファイアウォールが組織以外の外部 mTLS 受信接続を終了することを前提としています。

![Flex Gateway をサポートするために必要なサービスが含まれているパターンの詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/ad-uc-3-p-7-physical.png)

## [](#pattern-8)パターン 8: 組織以外の外部 API が組織の外部コンシューマーに公開されている

パターン 8 では、Flex Gateway が 2 つの組織の外部エンティティ間の仲介役として機能します。Flex Gateway は安全な通信とポリシーを適用するイングレスおよびエグレスとして実行されます。

![Flex Gateway は、外部アプリケーションと外部 API 間の仲介役として機能します。](/mulesoft/current/ja-jp/gateway/1.10/_images/ad-uc-1-p-4.png)

次の図は、Kubernetes で組織以外の外部 API が組織の外部コンシューマーに公開されているシナリオの物理的な実装を示しています。この図では、ファイアウォールが外部 mTLS 受信接続を終了することを前提としています。

![Flex Gateway をサポートするために必要なサービスが含まれているパターン 8 の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/ad-uc-3-p-8-physical.png)

## [](#関連情報)関連情報

- [ユースケース 1: 組織が所有している API が組織が所有している API コンシューマーに公開されている](https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc1)
- [ユースケース 2: 組織が所有している API が組織以外が所有している API コンシューマーに公開されている](https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc2)
- [ユースケース 4: 組織以外が所有している API が組織以外が所有している API コンシューマーに公開されている](https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc4)