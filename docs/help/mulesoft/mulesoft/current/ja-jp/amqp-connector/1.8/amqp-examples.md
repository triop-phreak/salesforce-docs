---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 658f754fd2d923419a2454f1142102cf818f80c53946eb78a42196ce87d5ba43
title: AMQP Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amqp-connector/1.8/amqp-examples.md
canonical_url: https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba44cc3e34d2c730584c2e9c812087ef6c6768ec1fe6b37523e3b5e7b479b7e3
description: MuleSoft Documentation Site
products:
  - AMQP Connector
release: "1.8"
latest: true
---
# AMQP Connector の例

AMQP 用 Anypoint Connector (AMQP Connector) を最大限活用するには、次のコネクタ操作の設定例を参照してください。

- [メッセージ肯定応答の管理](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-ack)
    
    成功時の自動肯定応答、即時肯定応答、手動肯定応答など、さまざまな肯定応答設定を管理するように AMQP Connector を設定します。
- [新規メッセージのリスン](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-listener)
    
    新しいメッセージが AMQP キューに到着した時点でリスンするように Listener ソースを設定します。
- [新規メッセージのパブリッシュ](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-publish)
    
    新しい AMQP メッセージを作成して、指定したエクスチェンジに送信するように Publish 操作を設定します。
- [メッセージのコンシューム](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-consume)
    
    任意の AMQP キューからフローの任意の時点でメッセージをコンシュームするように Consume 操作を設定します。
- [メッセージのパブリッシュと返信のリスン](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-publish-consume)
    
    メッセージを任意のエクスチェンジにパブリッシュし、別の宛先で応答を待機するように Publish Consume 操作を設定します。
- [トランザクションの管理](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-transactions)
    
    一連の操作を実行するトランザクション接続を管理するように AMQP Connector を設定します。
- [AMQP トポグラフィの変更を回避](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-topography)
    
    AMQP のエクスチェンジとキューの宣言が無効になるように AMQP Connector のグローバル設定プロパティを設定します。
- [mTLS への接続](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-mtls)
    
    相互 TLS (mTLS) 認証を使用して AMQP ブローカーに接続するように AMQP Connector を設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)