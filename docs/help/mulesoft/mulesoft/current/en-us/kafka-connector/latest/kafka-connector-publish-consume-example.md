---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bdd034722977ea3634fcb336668714be76a25555831d7ba96fbed935ffff0c3f
title: Publish and Then Consume a Topic with Kafka Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/kafka-connector/latest/kafka-connector-publish-consume-example.md
canonical_url: https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-publish-consume-example
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d1d597d0127b1229f9c291a6f6b5c9b74ef5296d44c6a4540a1a838746ac4d2e
description: MuleSoft Documentation Site
products:
  - Apache Kafka Connector
release: "5.0"
latest: true
---
---
product: Apache Kafka Connector
version: 5.0
is-latest-version: true
---

# Publish and Then Consume a Topic with Kafka Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This example shows how to use two Apache Kafka Connector operations, **Publish** and **Consume**, to
publish a message to Apache Kafka and then retrieve it. The example contains two flows:

- The first flow is the Producer flow, which publishes a message to Apache Kafka.

- The second flow is the Consumer flow, which consumes a message from Apache Kafka.

![Apache Kafka Connector Producer flow in Studio](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-producer-studio-flow.png)

![Apache Kafka Connector Consumer flow in Studio](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-consumer-studio-flow.png)

## Configure the First Flow

Configure the first flow that publishes a message to Apache Kafka. Creating the first flow involves
configuring a **Listener** component, a **Logger** component, a **Publish** operation, and a **Set
Payload** transformer.

### Configure the HTTP Listener

Configure the **Listener** component to initiate a Mule flow when a call is made to the
`/pushMessage` path:

1.  Create a new Mule project in Studio.

2.  From the **Mule Palette** view, select **HTTP** and drag the **Listener** component to the
    canvas.

3.  In the properties window, click **+** next to the **Connector configuration** field to add a
    global element.

4.  Accept the defaults.

5.  In the properties window, set the **Path** field value to `/pushMessage`.

### Add the Logger Component

Add the **Logger** component to display the response in the Mule console:

1.  From the **Mule Palette** view, select **Core** and drag a **Logger** component to the right of
    **Listener**.

2.  In the properties window, configure the following fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td><p>Display Name</p></td><td><p>Name for the logger.</p></td></tr><tr><td><p>Message</p></td><td><p><code>#["Message: '" payload.message "' is going to be published to topic: '" payload.topic "'."]</code></p></td></tr><tr><td><p>Level</p></td><td><p>INFO (Default)</p></td></tr></tbody></table>

    The following image shows an example of the **Logger** configuration in the properties window:

    ![Logger properties window configuration](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-logger-config-publish.png)

### Add the Publish Operation

Add the **Publish** operation to publish a message to the specified Kafka topic:

1.  From the **Mule Palette** view, select **Apache Kafka** and drag the **Publish** operation to
    the right of **Logger**.

2.  In the properties window, click **+** next to the **Connector configuration** field to add a
    global element.

3.  Configure the global element as follows:

    1.  In the **Bootstrap Server URLs** field, select **Edit inline** and then click the green plus
        sign.

    2.  Enter the value `${config.basic.bootstrapServers}` and click **Finish**.

4.  In the properties window, configure the following fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td><p>Display Name</p></td><td><p>Name for the connector operation.</p></td></tr><tr><td><p>Connector configuration</p></td><td><p>Global configuration you just created.</p></td></tr><tr><td><p>Topic</p></td><td><p><code>\#[payload.topic]</code></p></td></tr><tr><td><p>Key</p></td><td><p><code>#[now()]</code></p></td></tr><tr><td><p>Message</p></td><td><p><code>payload</code></p></td></tr></tbody></table>

    The following image shows an example of the **Publish** configuration in the properties window:

    ![Publish properties window configuration](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-publish.png)

### Add the Set Payload Transformer

Add the **Set Payload** transformer to push the response builder:

1.  From the **Mule Palette** view, select **Core** and drag the **Set Payload** transformer to the
    right of **Publish**.

2.  In the properties window, configure the following fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td><p>Display Name</p></td><td><p>Name for the transformer, such as <code>Push response builder</code>.</p></td></tr><tr><td><p>Value</p></td><td><p><code>Message successfully sent to Apache Kafka topic.</code></p></td></tr></tbody></table>

    The following image shows an example of the **Set Payload** configuration in the properties
    window:

    ![Set Payload properties window configuration](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-set-payload.png)

## Configure the Second Flow

Configure the second flow that consumes a message from Apache Kafka. Creating the second flow
involves configuring a **Message listener** source and a **Logger** component.

### Add the Message Listener Source

Add the **Message listener** source to consume a message endpoint:

1.  From the **Mule Palette** view, select **Apache Kafka** and drag the **Message listener** source
    to the canvas.

2.  In the properties window, click **+** next to the **Connector configuration** field to add a
    global element.

3.  Configure the global element as follows:

    1.  In the **Bootstrap Server URLs** field, select **Edit inline** and then click the green plus
        sign.

    2.  Enter the value `${config.basic.bootstrapServers}` and click **Finish.**

    3.  In the **Group ID** field, enter `${consumer.groupId}`.

    4.  In the **Topic Subscription Patterns** field, select **Edit inline** and then click the
        green plus sign.

    5.  Enter the value `${topic1}` and click **Finish**.

4.  In the properties window, configure the following fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td><p>Display Name</p></td><td><p>Name for the connector source.</p></td></tr><tr><td><p>Connector configuration</p></td><td><p>Global configuration you just created.</p></td></tr></tbody></table>

    The following image shows an example of the **Message listener** configuration in the properties
    window:

    ![Message listener properties window configuration](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-message-listener-config.png)

### Add the Logger Component

Add the **Logger** component to display the response in the Mule console:

1.  From the **Mule Palette** view, select **Core** and drag a **Logger** component to the right of
    **Message listener**.

2.  In the properties window, configure the following fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td><p>Display Name</p></td><td><p>Name for the logger.</p></td></tr><tr><td><p>Message</p></td><td><p><code>"New message arrived: " payload ", key:" attributes.key ", partition:" attributes.partition ", offset:" ++ attributes.offset</code></p></td></tr><tr><td><p>Level</p></td><td><p>INFO (Default)</p></td></tr></tbody></table>

    The following image shows an example of the **Logger** configuration in the properties window:

    ![Logger properties window configuration](/mulesoft/current/en-us/kafka-connector/latest/_images/kafka-logger-config-consume.png)

## XML for This Example

Paste this code into the Studio XML editor to quickly load the flow for this example into your Mule
app:

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
xmlns:Kafka="http://www.mulesoft.org/schema/mule/Kafka"
	xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:spring="http://www.springframework.org/schema/beans"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/http
  http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
  http://www.springframework.org/schema/beans
	http://www.springframework.org/schema/beans/spring-beans-current.xsd
	http://www.mulesoft.org/schema/mule/core
	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
	http://www.mulesoft.org/schema/mule/http
	http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
	http://www.mulesoft.org/schema/mule/ee/core
	http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
	http://www.mulesoft.org/schema/mule/kafka
	http://www.mulesoft.org/schema/mule/kafka/current/mule-kafka.xsd">
  <configuration-properties file="mule-app.properties">
	</configuration-properties>
  <http:listener-config name="HTTP_Listener_config"
    doc:name="HTTP Listener config"  >
  <http:listener-connection host="0.0.0.0" port="8081" />
  </http:listener-config>

  <kafka:consumer-config name="Apache_Kafka_Consumer_configuration"
 	  doc:name="Apache Kafka Consumer configuration" >
	  <kafka:consumer-plaintext-connection groupId="${consumer.groupId}" >
	  <kafka:bootstrap-servers >
	    <kafka:bootstrap-server value="${config.basic.bootstrapServers}" />
	  </kafka:bootstrap-servers>
	  <kafka:topic-patterns >
	    <kafka:topic-pattern value='${topic1}
	    &lt;kafka:topic-pattern value="topic-1" /&gt;
	    &lt;kafka:topic-pattern value="topic-2" /&gt;
	    &lt;/kafka:topic-patterns&gt;]' />
	  </kafka:topic-patterns>
	  </kafka:consumer-plaintext-connection>
	</kafka:consumer-config>
	<kafka:producer-config name="Apache_Kafka_Producer_configuration"
	  doc:name="Apache Kafka Producer configuration" >
	  <kafka:producer-plaintext-connection >
	  <kafka:bootstrap-servers >
	    <kafka:bootstrap-server value="${config.basic.bootstrapServers}" />
	  </kafka:bootstrap-servers>
	  </kafka:producer-plaintext-connection>
	  </kafka:producer-config>
	<kafka:consumer-config name="Apache_Kafka_Consumer_configuration1" doc:name="Apache Kafka Consumer configuration" >
		<kafka:consumer-plaintext-connection groupId="${consumer.groupId}" >
			<kafka:bootstrap-servers >
				<kafka:bootstrap-server value="${config.basic.bootstrapServers}" />
			</kafka:bootstrap-servers>
			<kafka:topic-patterns >
				<kafka:topic-pattern value="${config.topics}" />
			</kafka:topic-patterns>
		</kafka:consumer-plaintext-connection>
	</kafka:consumer-config>
	<flow name="Producer-Flow" >
		<http:listener doc:name="Push message endpoint" config-ref="HTTP_Listener_config" path="/pushMessage" />
		<logger level="INFO" doc:name="Logger" message="&amp;quot;Message: '&amp;quot; ++ payload.message ++ &amp;quot;' is going to be published to topic: '&amp;quot; ++ payload.topic ++ &amp;quot;'.&amp;quot;" />
		<kafka:publish doc:name="Producer" topic="#[payload.topic]" key="#[now()]" config-ref="Apache_Kafka_Producer_configuration" />
		<set-payload value="Message successfully sent to Apache Kafka topic." doc:name="Push response builder" />
	</flow>
	<flow name="Consumer-Flow" >
		<kafka:message-listener doc:name="Consume message endpoint" config-ref="Apache_Kafka_Consumer_configuration"/>
		<logger level="INFO" doc:name="Logger" message="'New message arrived: ' ++ payload ++ &amp;quot;, key:&amp;quot; ++ attributes.key ++ &amp;quot;, partition:&amp;quot; ++ attributes.partition ++ &amp;quot;, offset:&amp;quot; ++ attributes.offset"/>
	</flow>
</mule>
```

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
