---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bbb861a1a61ecf69c8ded465007c0fed72ac4f4652398023ae5b4017297cbc17
title: JMS Connector 1.10
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/jms-connector/1.10/index.md
canonical_url: https://docs.mulesoft.com/jp/jms-connector/1.10/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 65c660999f46ed07bf80de83fa6eb7fb12c8c5aef43b25cd282b9b902526dab1
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "1.10"
latest: true
---
# JMS Connector 1.10

JMS (Java Message Service) 用 Anypoint Connector (JMS Connector) を使用すると、JMS 仕様を実装する任意のメッセージサービスのキューおよびトピックとの間でメッセージを送受信できます。JMS は、メッセージ指向ミドルウェアで広く使用されている API です。分散型アプリケーションの異なるコンポーネント間の通信を疎結合、高信頼性、および非同期にすることができます。JMS Connector の主な機能は次のとおりです。

- 特定の宛先でのパブリッシュおよびサブスクライブパターンのサポート。
- 特定の宛先でのリスンおよび応答パターンのサポート
- 特定の宛先での固定または一時応答キューを使用したパブリッシュおよびコンシュームパターンのサポート。
- JMS 2.0、1.1、および 1.0.2 仕様に完全に準拠。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Java Message Service
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成するには、Anypoint Platform および Anypoint Studio へのアクセスが必要です。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

JMS Connector では、次の操作を実行できます。

- 指定した宛先に到着した新しいメッセージをリスンします。
- 新しいメッセージをパブリッシュし、指定した宛先に送信します。
- 指定した任意の宛先からフローの任意の時点でメッセージをコンシュームします。
- 指定した宛先にメッセージをパブリッシュし、指定した別の宛先で応答をコンシュームします。

例については、​[「JMS Connector の例」](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-examples)​を参照してください。

## [](#jms-メッセージングサポートモデル)JMS メッセージングサポートモデル

JMS はメッセージングの 2 つのモデルをサポートしています。

- ポイントツーポイントキュー
- トピックのパブリッシュおよびサブスクライブ

### [](#ポイントツーポイントキュー)ポイントツーポイントキュー

ポイントツーポイントキューモデルでは、送信者がメッセージを特定のキューに投稿し、受信者が同じキューからそのメッセージを読み取ります。このモデルでは、送信者がメッセージの宛先を知っていて、メッセージをその宛先に直接投稿します。

ポイントツーポイントキューモデルは次のように動作します。

- 受信したメッセージをコンシュームするのは 1 人の受信者のみです。
- 送信者は受信者がメッセージをコンシュームする時点で実行中である必要はなく、受信者はメッセージが送信された時点で実行中である必要はありません。
- 正常に処理されたすべてのメッセージは受信者によって肯定応答されます。

### [](#トピックのパブリッシュおよびサブスクライブ)トピックのパブリッシュおよびサブスクライブ

パブリッシュおよびサブスクライブモデルでは、送信者はメッセージを特定のキューに直接パブリッシュするのではなく特定のメッセージトピックにパブリッシュできます。受信者は、特定のメッセージトピックに関する受信メッセージをコンシュームするようにサブスクライブします。このモデルでは、送信者と受信者は共に互いを認識していません。この概念は、匿名の掲示板に似ています。

パブリッシュおよびサブスクライブモデルは次のように動作します。

- 複数の受信者が受信メッセージをコンシュームします。トピックのサブスクライバーがいない場合は、何も含まれません。
- 送信者は受信者がトピックをサブスクライブできるようにメッセージトピックを作成する必要があります。
- 受信メッセージをコンシュームするには、永続的なサブスクリプションが確立されていない限り、受信者は常にアクティブである必要があります。永続的なサブスクリプションが確立されてる場合、受信者が接続されていない間に送信されたメッセージは、受信者が再接続されたときに再配信されます。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-studio-configuration)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)