---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 177591d25e402768b665b6723509e3a6a21c1296c49c5a1f77570ecdb11802ed
title: VM Connector Publish and Listen to Messages Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/vm-connector/latest/vm-publish-listen.md
canonical_url: https://docs.mulesoft.com/vm-connector/latest/vm-publish-listen
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 50bfed748f78f97450285bb8aba843fd99411aa5c781472c54a5f2d1e15be33b
description: MuleSoft Documentation Site
products:
  - VM Connector
release: "2.0"
latest: true
---
---
product: VM Connector
version: 2.0
is-latest-version: true
---

# VM Connector Publish and Listen to Messages Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following example illustrates how to publish a message that is received by a different flow:

- The first flow takes an incoming HTTP message payload, then the **VM Publish** operation publishes
  the message to a VM queue.

- In the second flow, the **VM Listener** source receives the message payload from the previous flow
  via the same VM queue.

- To do this, point both operations to the same queue which prevents message loss caused by sending
  messages to a queue with no active listener.

The following screenshot shows the Anypoint Studio app flow for this example:

![VM Connector Publish and Listen to Messages flow](/mulesoft/current/en-us/vm-connector/latest/_images/vm-example-publishlisten.png)

Figure 1. VM Connector Publish and Listen to Messages flow

## Create the VM Publishing Flow

The VM publishing flow first listens for an incoming HTTP message payload, which contains the body
attribute of a JSON object. Then, in a one-way **VM Publish** operation, the message is published in
a VM queue, and the flow continues.

To create the VM publishing flow:

1.  Create a new Mule project in Studio.

2.  In the **Mule Palette** view, select the **HTTP Listener** source and drag it on to the
    canvas.  
    The source listens for incoming HTTP messages attributes.

3.  On the **HTTP Listener** configuration screen, set the **Path** field to `/json-here`.

4.  Click the plus sign (+) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the **HTTP Listener** in the app.

5.  In the **Connection** section, enter the following values:

    - **Protocol**  
      `HTTP (Default)`

    - **Host**  
      `All Interfaces [0.0.0.0] (default)`

    - **Port**  
      `8081`

6.  Click **Test Connection** to confirm that Mule can connect with the specified server.

7.  Click **OK**.

8.  Drag the **VM Publish** operation to the right of the **HTTP Listener** source.  
    The operation publishes the message payload in the VM queue.

9.  In the **Content** field of the connector configuration, set the value to `payload.body`.  
    This field enables you to use DataWeave to build the value to send. If you do not specify a
    parameter value, the entire payload is sent.

10. On the **VM Publish** configuration screen, click the plus sign (+) next to the **Connector
    configuration** field to configure a global element for the VM queue.

11. On the **VM Config** window, for **Queues**, select **Edit inline**.

12. On the **Queue** window, enter the following values:

    - **Queue name**  
      `myQueue`

    - **Queue type**  
      `TRANSIENT (Default)`

    - **Max outstanding message** `o`

13. Click **Finish**.

14. Click **OK**.

The following screenshot shows the **VM Config** global element configuration:

![VM Config global element configuration](/mulesoft/current/en-us/vm-connector/latest/_images/vm-publishlisten2.png)

Figure 2. VM Config global element configuration

The following screenshot shows the **VM Publish** operation screen configuration:

![VM Publish operation configuration](/mulesoft/current/en-us/vm-connector/latest/_images/vm-publishlisten3.png)

Figure 3. VM Publish operation configuration

## Create the VM Listening Flow

The VM listening flow listens for the message payload in the VM queue from the previous VM Publish
flow, and then logs the message. The flow contains a **VM Listener** as a message source and points
to the same VM queue configured in the **VM Publish** operation. The processing on the listening
side happens asynchronously. You do not receive notification of its outcome.

To create the VM listening flow:

1.  In the **Mule Palette** view, select the **VM Listener** source and drag it onto the canvas
    below the first VM publishing flow.  
    The source listens for the message payload received from the previous flow.

2.  On the **VM Listener** configuration screen, click the plus sign (+) next to the **Connector
    configuration** field and select the VM queue configuration created in the VM publishing flow.

3.  Drag a **Logger** component to the right of the **VM Listener** source.

4.  Save the project and run the app.

5.  Test the app by sending a request to `http://127.0.0.1:8081/json-here`.

The following screenshot shows the **VM Listener** source screen configuration:

![VM Listen source configuration](/mulesoft/current/en-us/vm-connector/latest/_images/vm-publishlisten4.png)

Figure 4. VM Listen source configuration

## XML for Publishing and Listening to Messages

Paste this code into the Studio XML editor to quickly load the flow for this example into your Mule
app:

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:vm="http://www.mulesoft.org/schema/mule/vm" xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/vm http://www.mulesoft.org/schema/mule/vm/current/mule-vm.xsd">
	<http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config">
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<vm:config name="VM_Config" doc:name="VM Config">
		<vm:queues >
			<vm:queue queueName="myQueue" />
		</vm:queues>
	</vm:config>
	<flow name="vm-publishingFlow">
		<http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/json-here"/>
		<vm:publish doc:name="Publish" config-ref="VM_Config" queueName="myQueue">
			<vm:content ><![CDATA[payload.body]]></vm:content>
		</vm:publish>
	</flow>
	<flow name="vm-listeningFlow" >
		<vm:listener queueName="myQueue" doc:name="Listener" config-ref="VM_Config"/>
		<logger level="INFO" doc:name="Logger" />
	</flow>
</mule>
```

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
