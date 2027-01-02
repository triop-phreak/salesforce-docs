---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f18c2e4089064d7ebdaa712922ec6876f3e4fe87915e1f2eaefa773a9c2e1727
title: パフォーマンスを向上させるための JMS Connector のチューニング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/jms-connector/1.8/jms-performance.md
canonical_url: https://docs.mulesoft.com/jp/jms-connector/1.8/jms-performance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9d92ccf1fd5c3c61d4380099038dce44ce05507b1e6574bd26ace60970b15dfe
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "1.8"
latest: false
---
# パフォーマンスを向上させるための JMS Connector のチューニング

メッセージによりパフォーマンスに悪影響が及ぶことがあります。次の推奨事項は、Mule アプリケーションで JMS 用 Anypoint Connector (JMS Connector) を最大限活用するのに役立つ可能性があります。

## [](#接続キャッシュの再利用)接続キャッシュの再利用

接続の作成には多くのリソースが使用されるため、接続はできる限り再利用します。デフォルトでは、JMS Connector では、できる限り多くのコンシューマーとプロデューサーを再利用するキャッシュ戦略が使用されます。パフォーマンスの低下を避けるため、接続キャッシュは無効にしないでください。

## [](#同時メッセージ処理数の増大)同時メッセージ処理数の増大

アプリケーションのパフォーマンスを高めるには、同じ宛先からのメッセージを受信するコンシューマーの数を増やします。JMS Connector では、​**On New Message**​ ソースの ​**\[Number of consumers (コンシューマー数)\]**​ 項目を設定することでコンシューマー数を増やすことができます。デフォルトでは、このソースでは、4 つのコンシューマーが同じ宛先のメッセージを同時に受信できますが、この数をニーズに最も適した数に増やすことができます。

次の例では、メッセージを同時に受信するコンシューマーの数を増やします。

1. Studio で、フローから ​**\[On New Message\]**​ ソースを選択します。
2. **On New Message**​ ソースの設定画面で、​**\[Number of consumers (コンシューマー数)\]**​ 項目を ​`20`​ に設定します。

![「On New Message」 設定画面で、「Number of consumers (コンシューマー数)」 項目を 20 に設定する](/mulesoft/current/ja-jp/jms-connector/1.8/_images/jms-performance-1.png)

Figure 1. JMS Connector のコンシューマー数の設定

XML エディターでは、​`numberOfConsumers`​ 設定は次のように記述されます。

```xml
<jms:listener config-ref="config" destination="#[vars.destination]" numberOfConsumers="20"/>
```

## [](#クラスター設定の最適化)クラスター設定の最適化

クラスターで動作するアプリケーションの場合は、プライマリノードとコネクタの動作を考慮します。アプリケーションがクラスターで動作する場合、​**On New Message**​ ソースのデフォルトの動作では、どのような種類の宛先をアプリケーションでコンシュームする場合でも、プライマリノードでのみメッセージを受信します。

キューからメッセージをコンシュームする場合、デフォルトのコネクタ動作では、プライマリノードだけではなく、クラスターのすべてのノードでメッセージを受信します。JMS Connector では、​**On New Message**​ ソースの ​**\[Primary node only (プライマリノードのみ)\]**​ 項目を設定できます。コネクタでクラスター内のキューからメッセージをコンシュームする場合、​**\[Primary node only (プライマリノードのみ)\]**​ 項目を選択しないでください。これはデフォルトで ​`false`​ になります。

次の例では、すべてのノードでメッセージを受信するようにコネクタを設定します。

1. Studio で、フローから ​**\[On New Message\]**​ ソースを選択します。
2. **\[Advanced (詳細)\]**​ タブで ​**\[Primary node only (プライマリノードのみ)\]**​ 項目を選択解除したままにします。

![On New Message ソースの 「Advanced (詳細)」 タブの 「Primary node only (プライマリノードのみ)」 項目をオフにする](/mulesoft/current/ja-jp/jms-connector/1.8/_images/jms-performance-2.png)

Figure 2. JMS Connector のプライマリノードのみの設定

XML エディターでは、​`primaryNodeOnly`​ 設定は次のように記述されます。

```xml
<jms:listener config-ref="config" destination="${inputQueue}" primaryNodeOnly="false"/>
```

トピックからメッセージをコンシュームする場合、デフォルトのコネクタ動作では、プライマリノードでのみメッセージを受信するため、クラスター間で同じメッセージを複数回処理することが回避されます。  

クラスター内のトピックからメッセージをコンシュームする場合、​**\[Primary node only (プライマリノードのみ)\]**​ の設定をオフにすると、共有サブスクリプションも設定していない限りクラスターで同じメッセージが複数回処理されます。  
JMS 2.0 共有サブスクリプションメカニズムを使用していて、すべてのノードからメッセージをコンシュームするようにクラスター設定を変更する場合、同じように ​**\[Primary node only (プライマリノードのみ)\]**​ 項目を ​`false`​ に設定します。

次の例では、2.0 仕様の共有サブスクリプションメカニズムを使用してコネクタを設定します。

1. Studio で、フローから ​**\[On New Message\]**​ ソースを選択します。
2. **On New Message**​ ソースの設定画面で、​**\[Topic consumer (トピックコンシューマー)\]**​ を選択します。
3. **\[Shared (共有)\]**​ オプションを選択します。
4. **\[Subscription name (サブスクリプション名)\]**​ を ​`clusteredEventListener`​ に設定します。
5. **\[Advanced (詳細)\]**​ タブで ​**\[Primary node only (プライマリノードのみ)\]**​ 項目を選択解除したままにします。

![On New Message ソースの 「Advanced (詳細)」 タブの 「Primary node only (プライマリノードのみ)」 項目をオフにする](/mulesoft/current/ja-jp/jms-connector/1.8/_images/jms-performance-3.png)

Figure 3. JMS Connector のプライマリノードのみの設定

XML エディターでは、​`jms:topic-consumer`​、​`shared`​、および ​`primaryNodeOnly`​ の設定は次のように記述されます。

```xml
<jms:listener config-ref="JMS_20_config" destination="${inputTopic}" primaryNodeOnly="false">
     <jms:consumer-type>
         <jms:topic-consumer shared="true" subscriptionName="clusteredEventListener"/>
     </jms:consumer-type>
 </jms:listener>
```

## [](#関連情報)関連情報

- [メッセージのコンシューム](https://docs.mulesoft.com/jp/jms-connector/1.8/jms-consume)
- [トピックサブスクリプションの設定](https://docs.mulesoft.com/jp/jms-connector/1.8/jms-topic-subscription)