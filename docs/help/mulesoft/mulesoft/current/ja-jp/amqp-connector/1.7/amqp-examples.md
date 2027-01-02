---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e26ab38af6d7299f2a85c0ad2226eb61e4bebdf26d351609a3ada86fbb04d62b
title: AMQP Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amqp-connector/1.7/amqp-examples.md
canonical_url: https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 860b2d5f92f6c8795f7652bf3fd5705b3c3d573f2d5594c1027bf2f2e61b303f
description: MuleSoft Documentation Site
products:
  - AMQP Connector
release: "1.7"
latest: false
---
# AMQP Connector の例

AMQP 用 Anypoint Connector (AMQP Connector) を最大限活用するには、次のコネクタ操作の設定例を参照してください。

- [メッセージ肯定応答の管理](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-ack)
    
    成功時の自動肯定応答、即時肯定応答、手動肯定応答など、さまざまな肯定応答設定を管理するように AMQP Connector を設定します。
- [新規メッセージのリスン](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-listener)
    
    新しいメッセージが AMQP キューに到着した時点でリスンするように Listener ソースを設定します。
- [新規メッセージのパブリッシュ](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-publish)
    
    新しい AMQP メッセージを作成して、指定したエクスチェンジに送信するように Publish 操作を設定します。
- [メッセージのコンシューム](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-consume)
    
    任意の AMQP キューからフローの任意の時点でメッセージをコンシュームするように Consume 操作を設定します。
- [メッセージのパブリッシュと返信のリスン](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-publish-consume)
    
    メッセージを任意のエクスチェンジにパブリッシュし、別の宛先で応答を待機するように Publish Consume 操作を設定します。
- [トランザクションの管理](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-transactions)
    
    一連の操作を実行するトランザクション接続を管理するように AMQP Connector を設定します。
- [AMQP トポグラフィの変更を回避](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-topography)
    
    AMQP のエクスチェンジとキューの宣言が無効になるように AMQP Connector のグローバル設定プロパティを設定します。
- [mTLS への接続](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-mtls)
    
    相互 TLS (mTLS) 認証を使用して AMQP ブローカーに接続するように AMQP Connector を設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)