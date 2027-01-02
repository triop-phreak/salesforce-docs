---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 554d94fba330a5ee719f14cba0cd0dfdf226412df89bd66cb63f1eb262aefbd2
title: MQTT Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mqtt3-connector/1.0/mqtt3-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: abdbe1342b3b2fe3c506241eabb375b4d1b903edd70ab6e5592ebc8a5118571d
description: MuleSoft Documentation Site
products:
  - MQTT Connector
release: "1.0"
latest: true
---
# MQTT Connector の例

MQTT 用 Anypoint Connector (MQTT Connector) を最大限活用するには、次のコネクタの設定例を参照してください。

- [サービス品質の設定](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-quality-of-service)
    
    サービス品質 (QoS) を設定して、インバウンドまたはアウトバウンドメッセージの配信保証のレベルを指定します。
- [LWT (Last Will and Testament) メッセージの設定](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-lwt-message)
    
    すべてのトピックサブスクライバーにブローカーからのクライアントの切断を通知するように LWT (Last Will and Testament) メッセージを設定します。
- [MQTT Connector を使用したクライアント ID の設定](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-client-id)
    
    クライアント ID を設定できるクライアント ID ジェネレーターを設定します。
- [新規メッセージのリスン](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-listener)
    
    一意または複数のトピックでメッセージをリスンするように ​**On New Message**​ ソースを設定し、単一レベルまたはマルチレベルのワイルドカードを使用して複数のトピックでメッセージをリスンします。
- [メッセージのパブリッシュ](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-publish)
    
    特定のサービス品質を持つ目的のトピックにメッセージをパブリッシュするように ​**Publish**​ 操作を設定します。
- [メッセージのリスンとパブリッシュ](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-publish-receive)
    
    メッセージをリスンして特定のトピックにパブリッシュするように ​**On New Message**​ ソースと ​**Publish**​ 操作を設定します。
- [クラスターへの MQTT Connector アプリケーションのデプロイ](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-cluster)
    
    クラスターに Mule アプリケーションをデプロイするときの MQTT Connector のクライアント ID の動作について理解します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)