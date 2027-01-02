---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4882a7a91339edd025bdcb7338b824a406065114356bcd55b10fe4552155fd07
title: JMS Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/jms-connector/1.10/jms-examples.md
canonical_url: https://docs.mulesoft.com/jp/jms-connector/1.10/jms-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f8e49327135e04346fa46095247c002a437d07484d44a5c22b05c612667f04e
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "1.10"
latest: true
---
# JMS Connector の例

JMS 用 Anypoint Connector (JMS Connector) を最大限活用するには、次のコネクタ操作の設定例を参照してください。

- [ActiveMQ 接続の設定](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-activemq-configuration)
    
    ActiveMQ に接続するように JMS Connector を設定します。
- [メッセージ肯定応答の管理](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-ack)
    
    成功時の自動肯定応答、即時肯定応答、手動肯定応答など、さまざまな肯定応答設定を管理するように JMS Connector を設定します。
- [新規メッセージのリスン](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-listener)
    
    新しいメッセージが宛先に到着したときにリスンするように ​**On New Message**​ ソースを設定します。
- [新規メッセージのパブリッシュ](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-publish)
    
    新しいメッセージを作成して指定した宛先に送信するように ​**Publish**​ 操作を設定します。
- [メッセージのコンシューム](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-consume)
    
    フローの任意の時点で任意の宛先からのメッセージをコンシュームするように ​**Consume**​ 操作を設定します。
- [メッセージのパブリッシュと返信のリスン](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-publish-consume)
    
    メッセージを任意の宛先にパブリッシュし、別の宛先で応答を待機するように ​**Publish consume**​ 操作を設定します。
- [フロー内のメッセージのパブリッシュおよびコンシューム](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-publish-consume-example)
    
    2 つのフロー内でメッセージをパブリッシュおよびコンシュームするように ​**Publish consume**​ 操作を設定し、相関 ID を使用して受信メッセージが特定の送信メッセージへの返信であることを確認します。
- [トランザクションの管理](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-transactions)
    
    トランザクションがコミットされたときにのみ実行される一連の操作を実行するように JMS Connector を設定します。
- [トピックサブスクリプションの設定](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-topic-subscription)
    
    コンシューマーの接続に関するサブスクリプションの動作と、コンシューマー間の相互動作を制御するように JMS Connector のトピックサブスクリプションを設定します。
- [XA トランザクションの設定](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-xa-transactions)
    
    **\[XA Connection Pool (XA 接続プール)\]**​ および ​**\[Transaction Type (トランザクション種別)\]**​ 項目を使用して XA トランザクションを設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)