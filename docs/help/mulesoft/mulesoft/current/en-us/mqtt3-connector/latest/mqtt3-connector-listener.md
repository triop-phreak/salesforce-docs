---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d83598f061c70e2376ce804c06e0204c0d05bd4cab965549e139f1cdde13a37
title: Listen for New Messages with MQTT Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mqtt3-connector/latest/mqtt3-connector-listener.md
canonical_url: https://docs.mulesoft.com/mqtt3-connector/latest/mqtt3-connector-listener
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 739365ede74c6388b3a83701139a23b53e535d6421afd4ef67c1092ebb4c4c61
description: MuleSoft Documentation Site
products:
  - MQTT Connector
release: "1.1"
latest: true
---
---
product: MQTT Connector
version: 1.1
is-latest-version: true
---

# Listen for New Messages with MQTT Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In these examples, you configure the Anypoint Connector for MQTT (MQTT Connector) **On New Message**
source, which enables you to listen for new incoming messages using one or more topic filters. Each
topic filter has a specific quality of service (QoS) configured.

In the following example, you configure the **On New Message** source:

1.  In Studio > **Mule Palette**, select **MQTT3 > On New Message**.

2.  Drag **On New Message** to the Studio canvas.

3.  In the **On New Message** configuration screen, optionally change the value of the **Display
    Name** field.

4.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the source in the app.

5.  In **MQTT3 Config** > **Connection**, select one of the connection types to provide to this
    configuration:

    - **MQTT3 URL Connection**

    - **MQTT3 Fail-Over Connection**

    - **MQTT3 Form Connection**

6.  Specify a unique and intuitive **Client ID** to identify an MQTT connection to a broker.

7.  On the **General** tab, also specify connection information such as required libraries for the
    broker and advanced connection options.

8.  On the **LWT** tab, optionally specify a Last Will and Testament message.

9.  On the **TLS/SSL** tab, optionally specify a TLS configuration.

10. On the **Advanced** tab, optionally specify a reconnection strategy.

11. Click **OK** to close the window.

12. In the **On New Message** configuration screen, in **Topics**, select **Edit inline** to list
    the topics that the listener subscribes to.

13. Click the plus sign (**+**) to configure a topic.

14. In the **Topic** configuration screen, set **Topic filter** to configure a single or multilevel
    subscription to a topic.

15. Set **QoS** to any of the following quality of service levels:

    - **AT\_MOST\_ONCE**

    - **AT\_LEAST\_ONCE**

    - **EXACTLY\_ONCE**

16. Click **Finish**:

![MQTT On New Message source configuration in Studio with Topic filters configured](/mulesoft/current/en-us/mqtt3-connector/latest/_images/mqtt3-onnewmessage.png)

In the **Configuration XML** editor, the `<mqtt3:listener>`, `<mqtt3:topic>`, and `topicFilter`
configurations look like this:

```xml
    <flow name="listenerAuthorQuotes">
        <mqtt3:listener config-ref="MQTT_Config">
            <mqtt3:topics>
                <mqtt3:topic topicFilter="quotes/terryPratchett" qos="EXACTLY_ONCE"/>
                <mqtt3:topic topicFilter="quotes/neilGaiman" qos="AT_LEAST_ONCE" />
                <mqtt3:topic topicFilter="quotes/ianMcEwan" qos="AT_MOST_ONCE" />
            </mqtt3:topics>
        </mqtt3:listener>
    </flow>
```

## Configure Listener Topics Using Bean Reference

To reuse topic subscriptions across multiple listeners, in **Topics**, select **Bean reference**
instead of **Edit inline**. This option is useful when you want to centralize the list of
subscriptions and avoid manually duplicating topic filter and QoS values in each listener.

Use **Edit inline** when you configure only one listener or a small set of topics that are specific
to a single flow.

In the **Configuration XML** editor, the listener can reference a topic list bean:

```xml
<flow name="listenerWithBeanReference">
    <mqtt3:listener config-ref="MQTT_Config" topics-ref="mqttListenerTopics"/>
</flow>
```

For example, you can define a `List<Topic>` bean and reference it from the listener:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<beans xmlns="http://www.springframework.org/schema/beans"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:schemaLocation="http://www.springframework.org/schema/beans
                           http://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="topicBuenosAires" class="com.mulesoft.connectors.mqtt3.api.Topic">
        <property name="topicFilter" value="weather/Argentina/BuenosAires"/>
        <property name="qos" value="AT_LEAST_ONCE"/>
    </bean>

    <bean id="topicRosario" class="com.mulesoft.connectors.mqtt3.api.Topic">
        <property name="topicFilter" value="weather/Argentina/Rosario"/>
        <property name="qos" value="AT_LEAST_ONCE"/>
    </bean>

    <bean id="argentinaTopics" class="java.util.ArrayList">
        <constructor-arg>
            <list>
                <ref bean="topicBuenosAires"/>
                <ref bean="topicRosario"/>
            </list>
        </constructor-arg>
    </bean>

</beans>
```

## Configure Single-Level Wildcards in Topic Filters

Configure single-level wildcards to listen to multiple topics. Single-level wildcards (`+`) enable
the subscriber to receive messages published to all topics that match a specific structure.

In the following example, you configure the `topicFilter` parameter with the structure
`quotes/+/authors`:

```xml
    <flow name="quotes">
        <mqtt3:listener config-ref="${config}">
            <mqtt3:topics>
                <mqtt3:topic topicFilter="quotes/+/authors"/>
            </mqtt3:topics>
        </mqtt3:listener>

        <logger level="DEBUG" message="A quote has been published to #[attributes.topic]: #[payload]"/>
    </flow>
```

Messages published to the following topics trigger the listener:

- `quotes/british/authors`

- `quotes/american/authors`

However, messages published to the following topics do not trigger the listener:

- `names/british/authors`

- `quotes/american/writers`

## Configure Multi-Level Wildcards in Topic Filters

Configure multi-level wildcards to enable the listener to subscribe to all topics that share the
same root (everything that comes before the hash `#` symbol).

In the following example, you configure the `topicFilter` parameter with the structure
`quotes/england/#`:

```xml
    <flow name="listenerArgentinaTemperature">
        <mqtt3:listener config-ref="${config}">
            <mqtt3:topics>
                <mqtt3:topic topicFilter="quotes/england/#"/>
            </mqtt3:topics>
        </mqtt3:listener>

        <logger level="DEBUG" message="A quote has been published to #[attributes.topic]: #[payload]"/>
    </flow>
```

Messages published to the following topics trigger the listener:

- `quotes/england/authors/terryPratchett`

- `quotes/england/authors/neilGaiman`

- `quotes/england/actors`

However, messages published to the following topics do not trigger the listener:

- `quotes/american/actors`

- `phrases/england/authors/neilGaiman`

## Listeners Sharing a Configuration

Listeners that share a configuration element also share a connection and client ID. This is
important to remember, especially when one of the listeners is stopped but the other isn’t.

In the following example, the listeners of the flows `listenerReaderA` and `listenerReaderB` share
the same connection `MQTT_Config` configuration and client ID. From the broker’s perspective, both
listeners are indistinguishable:

```xml
<mqtt3:config name="MQTT_Config">
    <mqtt3:connection url="tcp://127.0.0.1:1883" >
        <mqtt3:client-id-generator>
            <mqtt3:client-id-random-suffix-generator clientId="smart-bentley-123" />
        </mqtt3:client-id-generator>
    </mqtt3:connection>
</mqtt3:config>

<flow name="listenerReaderA">
   <mqtt3:listener config-ref="MQTT_Config">
            <mqtt3:topics>
                <mqtt3:topic topicFilter="shakespeare"/>
                <mqtt3:topic topicFilter="terryPratchett"/>
            </mqtt3:topics>
   </mqtt3:listener>
   <logger level="INFO"  message="Received message '#[payload]' with at topic #[attributes.topic] with qos #[attributes.qos]">
</flow>
<flow name="listenerReaderB">
    <mqtt3:listener config-ref="MQTT_Config">
            <mqtt3:topics>
                <mqtt3:topic topicFilter="neilGaiman"/>
                <mqtt3:topic topicFilter="terryPratchett"/>
            </mqtt3:topics>
   </mqtt3:listener>
   <logger level="INFO"  message="Received message '#[payload]' with at topic #[attributes.topic] with qos #[attributes.qos]">
</flow>
```

As you can see, the listeners also share a subscription to the topic `terryPratchett`. Whichever
listener subscribes first to the topic can set the subscription quality of service (QoS). Only one
subscription with one quality of service level can exist for that topic.

If the `listenerReaderB` flow stops, the `listenerReaderA` flow still receives and processes the
messages for the `terryPratchett` topic. Even if the configuration element specifies
`cleanSession=false`, the messages processed while `listenerReaderB` was offline are not resent to
`listenerReaderB`.

## See Also

- [MQTT Connector Examples](https://docs.mulesoft.com/mqtt3-connector/latest/mqtt3-connector-examples)

- [Salesforce Help](https://help.salesforce.com)
