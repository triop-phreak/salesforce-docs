---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fcfd25d39c457bcb256d107a8e3f2e7745e654821300140a9ebcb447b2df6645
title: Amazon Kinesis Data Streams Connector 2.1 Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-kinesis-connector/latest/amazon-kinesis-connector-examples.md
canonical_url: https://docs.mulesoft.com/amazon-kinesis-connector/latest/amazon-kinesis-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb23eb55a79d0fbe6d640d7bb682eb21f69f4f2bced9abe1aacdfd2978fa986f
description: MuleSoft Documentation Site
products:
  - Amazon Kinesis Connector
release: "2.1"
latest: true
---
---
product: Amazon Kinesis Connector
version: 2.1
is-latest-version: true
---

# Amazon Kinesis Data Streams Connector 2.1 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following example shows how to use Anypoint Connector for Amazon Kinesis Data Streams (Amazon
Kinesis Data Streams Connector) to put data records and listen from an Amazon Kinesis data stream.

> [!NOTE] Amazon Kinesis Data Streams Connector supports
> [Enhanced Fan-Out (EFO)](https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html)
> by default. This means that the connector automatically subscribes to all shards of the configured
> stream using EFO.
>
> The connector’s behavior aligns with AWS Kinesis Client Library (KCL) version 2.0 and later. The
> connector uses the same implementation as shown in
> [Develop enhanced fan-out consumers using KCL 2.x in Java](https://docs.aws.amazon.com/streams/latest/dev/building-enhanced-consumers-kcl-java.html).

Before you try the example, access Anypoint Studio (Studio) and verify that the **Mule Palette**
view displays entries for Kinesis. If not, follow the instructions in
[Add the Connector to Your Project](https://docs.mulesoft.com/amazon-kinesis-connector/latest/amazon-kinesis-connector-studio#add-connector-to-project).

## Flows for This Example

The following screenshots show the Anypoint Studio app flows for this example:

- This flow uses the **Put Records** operation to put data into the Amazon Kinesis data stream. In
  this flow, **HTTP > Listener** receives a query parameter named **data** that sets the payload for
  the **Put Record** operation. It uses a query parameter named **partitionKey** to set the
  partition key value for the **Put Record** operation.

  ![Put Record operation flow](/mulesoft/current/en-us/amazon-kinesis-connector/latest/_images/amazon-kinesis-example-put-record.png)

- This flow uses the **Listener** source to listen for new data records:

  ![Listener source flow](/mulesoft/current/en-us/amazon-kinesis-connector/latest/_images/amazon-kinesis-example-listener.png)

- This flow uses the **Listener** source to listen for new data records. After receiving the new
  records, it calls the **Checkpoint** operation to set a manual checkpoint:

  ![Checkpoint operation flow](/mulesoft/current/en-us/amazon-kinesis-connector/latest/_images/amazon-kinesis-example-checkpoint.png)

## XML Code for This Example

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:os="http://www.mulesoft.org/schema/mule/os" xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
      xmlns:http="http://www.mulesoft.org/schema/mule/http"
      xmlns:kinesis="http://www.mulesoft.org/schema/mule/kinesis" xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/kinesis http://www.mulesoft.org/schema/mule/kinesis/current/mule-kinesis.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
http://www.mulesoft.org/schema/mule/os http://www.mulesoft.org/schema/mule/os/current/mule-os.xsd">

    <configuration-properties doc:name="Configuration properties" file="mule-artifact.properties" />

    <kinesis:config name="Kinesis_config" doc:name="Kinesis config">
        <kinesis:connection accessKey="${config.accessKey}" secretKey="${config.secretKey}" />
    </kinesis:config>
    <http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" >
        <http:listener-connection host="0.0.0.0" port="8081" />
    </http:listener-config>

    <flow name="kinesis-demo-put-record" >
        <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/putrecord"/>
        <kinesis:put-record doc:name="Put Record"  config-ref="Kinesis_config" streamName="${streamName}"
                            partitionKey="#[attributes.queryParams.partitionKey]">
            <kinesis:data ><![CDATA[#[attributes.queryParams.data]]]></kinesis:data>
        </kinesis:put-record>
        <ee:transform doc:name="Transform Message" >
            <ee:message >
                <ee:set-payload ><![CDATA[%dw 2.0
output application/json
---
payload]]></ee:set-payload>
            </ee:message>
        </ee:transform>
        <logger level="INFO" doc:name="Logger" message="Sent message: #[payload]"/>
    </flow>

    <!-- Stop the following flow and enable/start the other one in order to run it -->
    <flow name="kinesis-demo-listener-latest">
        <kinesis:listener doc:name="Listener" config-ref="Kinesis_config"
                          streamName="${streamName}" applicationName="${applicationName}"
                          absolutePosition="LATEST"/>
        <ee:transform doc:name="Transform Message"  >
            <ee:message >
                <ee:set-payload ><![CDATA[%dw 2.0
output application/json
---
payload]]></ee:set-payload>
            </ee:message>
        </ee:transform>
        <logger level="INFO" doc:name="Logger" message="Received message:  #[payload]" />
    </flow>

    <flow name="kinesis-demo-checkpoint" initialState="stopped">
        <kinesis:listener doc:name="Listener" config-ref="Kinesis_config"
                          streamName="${streamName}" applicationName="${applicationName}"
                          absolutePosition="LATEST" checkpointOnComplete="false"/>
        <ee:transform doc:name="Transform Message" >
            <ee:message >
                <ee:set-payload ><![CDATA[%dw 2.0
output application/json
---
payload]]></ee:set-payload>
            </ee:message>
        </ee:transform>
        <logger level="INFO" doc:name="Logger" message="Received message:  #[payload]" />
        <kinesis:checkpoint doc:name="Checkpoint" config-ref="Kinesis_config" applicationName="${applicationName}" streamName="${streamName}"/>
    </flow>

</mule>
```

### See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
