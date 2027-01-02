---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 163a26fc0d1b585834b392dcf79066b05acfcf37c54732aa9fbd0a40fa0a07ba
title: APIkit for AsyncAPI でサポートされているバインドとパラメーター化されたチャネル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-for-asyncapi-supported-bindings.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-for-asyncapi-supported-bindings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 05a2fce7198c119a4efb3b7e6cdb0a46c4e3f7f369db02944b9860ff68b9880b
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit for AsyncAPI でサポートされているバインドとパラメーター化されたチャネル

APIkit for AsyncAPI は、メッセージ駆動型アーキテクチャを可能にするさまざまなバインドをサポートしています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コネクタ</th>
<th class="tableblock halign-left valign-top">パブリッシュ</th>
<th class="tableblock halign-left valign-top">メッセージリスナー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">参照</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MQ (Anypoint MQ Connector) 用 Anypoint コネクタ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>destination</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>destination</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトでは、AnypointMQ Connector は ​<code>destination</code>​ としてチャネル名を使用します。チャネル名が実際の ​<code>destination</code>​ 名と異なる場合、またはチャネル名が有効な ​<code>destination</code>​ 名でない場合は、​<code>destination</code>​ (キューまたはエクスチェンジ) 名を指定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/asyncapi/bindings/blob/b1e7736071ccddc6c3d652bb2071cad4549f8a08/anypointmq/README.md">「Anypoint MQ Bindings (Anypoint MQ バインド)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">Solace PubSub+ Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deliveryMode</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deliveryMode</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Solace PubSub+ Connector は、​<code>direct</code>​ モードまたは ​<code>persistent</code>​ モードで動作します。デフォルトモードは ​<code>persistent</code>​ です。​<code>deliveryMode</code>​ パラメーターは、メッセージのパブリッシュのサービス品質を決定します。​<code>Direct</code>​ モードは、レイテンシーは低くなりますが、メッセージ配信が保証されません。「persistent」モードでは、ブローカーに障害が発生した場合でも、メッセージが確実に配信されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/asyncapi/bindings/blob/master/solace/README.md">「Solace Bindings (Solace バインド)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>destinationType</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>destinationType</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Solace PubSub+ Connector は、APIkit for AsyncAPI の ​<code>queue</code>​ をサポートしています。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/asyncapi/bindings/blob/master/solace/README.md">「Solace Bindings (Solace バインド)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>topicSubscriptions</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Solace PubSub+ Connector は、​<code>destinationType</code>​ が ​<code>queue</code>​ の場合にキューがサブスクライブするトピックのリストを指定します。トピックを指定しない場合、​<code>queue</code>​ はチャネル名が表すトピックに自動的にサブスクライブします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/asyncapi/bindings/blob/master/solace/README.md">「Solace Bindings (Solace バインド)」</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Apache Kafka 用 Anypoint Connector (Apache Kafka Connector) および Solace PubSub+ Connector は、バインドをサポートしていません。</td></tr></tbody></table>

## [](#パラメーター化されたチャネル)パラメーター化されたチャネル

APIkit for AsyncAPI はパラメーター化されたチャネルをサポートしているため、動的で再利用可能な設定を定義し、インテグレーションをより効果的に拡張し、インテグレーションのさまざまな部分で一貫した設定を作成できます。

APIkit for AsyncAPI は、バインドで定義されたパラメーターをサポートしていません。たとえば、AnypointMQ の ​`destination`​ など。

次のコードは、パラメーター化された ​`destination`​ を含む部分的な API 仕様の例を示しています。

```yaml
channels:
  orderAcknowledgement:
    description: new Order Acknowledgment
    servers:
      - anypointMQ
    bindings:
      anypointmq:
        destination: '{env}.amq-asyncapi-poc.orderAcknowledgement'
        destinationType: queue
    parameters:
      env:
        $ref: '#/components/parameters/env'
    publish:
      operationId: listen-order-ack
      description: publish a new Order Acknowledgment event to this channel and we will process it
      message:
        $ref: '#/components/messages/orderAckMessage'
```

パラメーター化されたチャネルは、設計時に設定する必要があります。実行時にパラメーター化されたチャネルを設定することはできません。

パラメーター化されたチャネルを使用した完全な API の例を示します。

asyncapi: '2.6.0'
info:
  title: AMQ-AsyncAPI-PoC
  version: '1.0.11'
  description: Proof of Concept for Anypoint MQ AsyncAPI interface
  contact:
    name: Example Company
    email: address@example.com
tags:
  - name: WMS
    description: Warehouse Management System
  - name: PoC
    description: Proof of Concept
  - name: Order Acknowledgement

servers:
  anypointMQ:
    url: https://{region}.anypoint.mulesoft.com/api/{version}/organizations/{organizationId}/environments/{environmentId}
    protocol: anypointmq
    protocolVersion: v1
    description: The Anypoint MQ broker
    variables:
      region:
        $ref: '#/components/serverVariables/region'
      version:
        $ref: '#/components/serverVariables/version'
      organizationId:
        $ref: '#/components/serverVariables/organizationId'
      environmentId:
        $ref: '#/components/serverVariables/environmentId'

channels:
  orderAcknowledgement:
    description: new Order Acknowledgment
    servers:
      - anypointMQ
    bindings:
      anypointmq:
        destination: '{env}.amq-asyncapi-poc.orderAcknowledgement'
        destinationType: queue
    parameters:
      env:
        $ref: '#/components/parameters/env'
    publish:
      operationId: listen-order-ack
      description: publish a new Order Acknowledgment event to this channel and we will process it
      message:
        $ref: '#/components/messages/orderAckMessage'

components:
  parameters:
    env:
      description: The Mule runtime environment
      schema:
        type: string
        enum:
          - dev
          - tst
          - acc
          - prd
        default: tst
  serverVariables:
    region:
      description: The CloudHub region where the endpoint is situated
      enum:
        - mq-eu-west-1
      default: mq-eu-west-1
    version:
      description: The version of the Anypoint MQ API
      enum:
        - v1
      default: v1
    organizationId:
      description: The identifier of our organization (business group)
      enum:
        - 7a2b1c3d-4e5f-6g7h-8i9j-0k1l2m3n4o5p
    environmentId:
      description: The identifier of the runtime environment within the organization
      enum:
        - a1b2c3d4-5e6f-7g8h-9i0j-1k2l3m4n5o6p
        - b2c3d4e5-6f7g-8h9i-0j1k-2l3m4n5o6p
        - c3d4e5f6-7g8h-9i0j-1k2l-3m4n5o6p
      default: a1b2c3d4-5e6f-7g8h-9i0j-1k2l3m4n5o6p
  messages:
    orderAckMessage:
      name: OrderAckMessage
      description: An order acknowledgment message.
      payload:
        $ref: 'schemas/orderAcknowledgement.json'

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">APIkit for AsyncAPI は、​<code>listeners</code>​ でのみパラメーター化されたチャネルを使用します。</td></tr></tbody></table>