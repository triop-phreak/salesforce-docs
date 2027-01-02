---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d4e2b3475d4ff182d4acd7bbfcf9fccc22ad169f8514e1d086d4f22aa7fdd76
title: JMS Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/jms-connector/1.7/jms-examples.md
canonical_url: https://docs.mulesoft.com/jp/jms-connector/1.7/jms-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a35e6a64910b4d29a91b7267c200da7e25c7303b42908c3f6fcbfcd8cad9a740
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "1.7"
latest: false
---
# JMS Connector の例

JMS 用 Anypoint Connector (JMS Connector) を最大限活用するには、次のコネクタ操作の設定例を参照してください。

- [ActiveMQ 接続の設定](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-activemq-configuration)
    
    ActiveMQ に接続するように JMS Connector を設定します。
- [メッセージ肯定応答の管理](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-ack)
    
    成功時の自動肯定応答、即時肯定応答、手動肯定応答など、さまざまな肯定応答設定を管理するように JMS Connector を設定します。
- [新規メッセージのリスン](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-listener)
    
    新しいメッセージが宛先に到着したときにリスンするように ​**On New Message**​ ソースを設定します。
- [新規メッセージのパブリッシュ](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-publish)
    
    新しいメッセージを作成して指定した宛先に送信するように ​**Publish**​ 操作を設定します。
- [メッセージのコンシューム](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-consume)
    
    フローの任意の時点で任意の宛先からのメッセージをコンシュームするように ​**Consume**​ 操作を設定します。
- [メッセージのパブリッシュと返信のリスン](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-publish-consume)
    
    メッセージを任意の宛先にパブリッシュし、別の宛先で応答を待機するように ​**Publish consume**​ 操作を設定します。
- [フロー内のメッセージのパブリッシュおよびコンシューム](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-publish-consume-example)
    
    2 つのフロー内でメッセージをパブリッシュおよびコンシュームするように ​**Publish consume**​ 操作を設定し、相関 ID を使用して受信メッセージが特定の送信メッセージへの返信であることを確認します。
- [トランザクションの管理](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-transactions)
    
    トランザクションがコミットされたときにのみ実行される一連の操作を実行するように JMS Connector を設定します。
- [トピックサブスクリプションの設定](https://docs.mulesoft.com/jp/jms-connector/1.7/jms-topic-subscription)
    
    コンシューマーの接続に関するサブスクリプションの動作と、コンシューマー間の相互動作を制御するように JMS Connector のトピックサブスクリプションを設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)