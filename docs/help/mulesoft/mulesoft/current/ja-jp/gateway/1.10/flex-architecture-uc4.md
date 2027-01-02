---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd03e49d437d970d54e55547a90bfa6800e8a38a5223778ab376ef582f0752de
title: "ユースケース 4: 組織以外が所有している API が組織以外が所有している API コンシューマーに公開されている"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-architecture-uc4.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bfb7429ab115d37771a28997fa5a2ff27f1977f62ad2d7ca7706a57a0b29f0dc
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# ユースケース 4: 組織以外が所有している API が組織以外が所有している API コンシューマーに公開されている

ユースケース 4 には、組織以外の API が組織以外の API コンシューマーに公開されているシナリオをサポートする 1 つのパターンがあります。

## [](#pattern-9)パターン 9: 組織以外の外部 API が組織以外の外部コンシューマーに公開されている

パターン 9 では、Flex Gateway が 2 つの外部エンティティ間の仲介役として機能します。たとえば、外部顧客が外部の航空会社から提供される旅行情報サービスをコンシュームする場合などがこれに該当します。

![Flex Gateway は、外部アプリケーションと外部 API 間の仲介役として機能します。](/mulesoft/current/ja-jp/gateway/1.10/_images/ad-uc-1-p-4.png)

次の図は、Kubernetes で組織以外の外部 API が組織以外の外部コンシューマーに公開されているシナリオの物理的な実装を示しています。この図では、ファイアウォールが外部 mTLS 受信接続を終了することを前提としています。

![Flex Gateway をサポートするために必要なサービスが含まれているパターン 9 の詳細なビュー](/mulesoft/current/ja-jp/gateway/1.10/_images/ad-uc-4-p-9-physical.png)

## [](#関連情報)関連情報

- [ユースケース 1: 組織が所有している API が組織が所有している API コンシューマーに公開されている](https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc1)
- [ユースケース 2: 組織が所有している API が組織以外が所有している API コンシューマーに公開されている](https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc2)
- [ユースケース 3: 組織以外が所有している API が組織が所有している API コンシューマーに公開されている](https://docs.mulesoft.com/jp/gateway/1.10/flex-architecture-uc3)