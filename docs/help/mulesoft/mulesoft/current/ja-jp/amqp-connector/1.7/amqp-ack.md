---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d78b158dd705abbc288352ee828c173c746259cb8c83eaf9e2dd97075396cad
title: メッセージ肯定応答の処理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amqp-connector/1.7/amqp-ack.md
canonical_url: https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-ack
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54f9353704044fd0599a7aba4d1e78b2a1fa0b5fb122bc80d0cd008a901ace23
description: MuleSoft Documentation Site
products:
  - AMQP Connector
release: "1.7"
latest: false
---
# メッセージ肯定応答の処理

AMQP 用 Anypoint Connector は、さまざまな肯定応答設定を提供します。

## [](#成功時の自動肯定応答)成功時の自動肯定応答

`AUTO` ​`ackMode`​ を ​`amqp:listener`​ コンポーネントで使用し、​**フロー実行が正常に完了した場合のみ**​受信されたメッセージの自動肯定応答を実行できます。 フロー実行中にエラーが発生して途中で終了した場合、メッセージは肯定応答されず、再配信が実行されます。

## [](#即時肯定応答)即時肯定応答

`amqp:listener`​ 操作または ​`amqp:consume`​ 操作で ​`ackMode`​ を ​`IMMEDIATE`​ に設定すると、メッセージがコンシュームされた場合に自動的に、メッセージがアプリケーションによって処理される前に肯定応答されます。 メッセージが受信された場合に自動的に肯定応答されるということは、メッセージの処理中にエラーが発生しても再配信されないため、メッセージを失わずにエラーを処理するにはデッドレターキューなどのアプリケーションロジックを作成する必要があります。

## [](#手動肯定応答)手動肯定応答

予想どおり、​`MANUAL` ​`ackMode`​ によってメッセージで肯定応答を実行するすべての責任がアプリケーションロジックに委譲されます。

この設定では、​`listener`​ 操作または ​`consume`​ 操作によって受信されたすべてのメッセージの MuleMessage ​`attributes`​ で ​`ackId`​ が使用でき、これによって指定されたチャネルに対してこのメッセージが一意に識別されます。

続いて、メッセージを識別する ​`ackId`​ が ​`amqp:ack`​ 操作に渡されます。

```xml
<flow name="consumerWithManualAck">
    <amqp:consume config-ref="config" queueName="${queueName}" ackMode="MANUAL" />

    <!--Do message processing-->
    <logger message="#[payload]">

    <amqp:ack ackId="#[attributes.ackId]" />
</flow>
```

## [](#関連情報)関連情報

- [新規メッセージのリスン](https://docs.mulesoft.com/jp/amqp-connector/1.7/amqp-listener)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)