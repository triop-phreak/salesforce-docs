---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8c9fc4f36af93a9b0d6c6f04b5340c92740ad3c8a5762a6e760d5dc4c184da75
title: Zuora Connector 6.0 Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/zuora-connector/latest/zuora-connector-examples.md
canonical_url: https://docs.mulesoft.com/zuora-connector/latest/zuora-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e74929ec4ba5e457451ed699bf518c9ed9d11d2dd6c45faf22a0396ae3bde2e6
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "6.0"
latest: true
---
---
product: Zuora Connector
version: 6.0
is-latest-version: true
---

# Zuora Connector 6.0 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Example: Retrieve Details for an Account

This example retrieves the account details for the specified account ID and returns them in JSON
format.

## Studio Flows

- Listener (HTTP) - Accepts data from HTTP requests.

- Zuora API Connector - Connects with Zuora and executes a query to retrieve the account details for
  the specified account ID.

- Transform message - Outputs the results of the `Get account` operation in JSON format.

  ![Studio flow with Listener, Get account, and Transform Message](/mulesoft/current/en-us/zuora-connector/latest/_images/zuora-5-studio-use-case.png)

## XML Flows

Paste this XML code into Anypoint Studio to experiment with the flow described in the previous
section.

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core" xmlns:http="http://www.mulesoft.org/schema/mule/http"
xmlns:mule-zuora-connector="http://www.mulesoft.org/schema/mule/mule-zuora-connector"
xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/mule-zuora-connector http://www.mulesoft.org/schema/mule/mule-zuora-connector/current/mule-mule-zuora-connector.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">
<mule-zuora-connector:config name="Zuora_Connector___Mule_4_Config" doc:name="Zuora Connector - Mule 4 Config" doc:id="ab77ca79-6f70-4c6f-98f6-be22cfc8eecc" >
<mule-zuora-connector:basic-auth-connection
        username="${zuora.username}"
        password="${zuora.password}"
        baseUri="${zuora.baseUri}" />
</mule-zuora-connector:config>
<http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" doc:id="dc0c431a-8608-446d-9a43-cb8515a36a90" >
<http:listener-connection host="localhost" port="8081" />
</http:listener-config>
<flow name="zuora-demo-testFlow" doc:id="83fb740f-9c7b-4c98-8b32-ae8c84c3c1e4" >
<http:listener doc:name="Listener" doc:id="e623ac5d-cab7-4bf2-a6e0-27a78462ab1a" config-ref="HTTP_Listener_config" path="/getAccount"/>
<mule-zuora-connector:get-v1-accounts-by-account-key doc:name="Get account" doc:id="eedfd82c-b8d3-4b83-88b3-50e284aa217b" config-ref="Zuora_Connector___Mule_4_Config" accountKey="#[payload]"/>
<ee:transform doc:name="Transform Message" doc:id="d4607f1d-7d2e-4d84-a079-c436050767f0" >
<ee:message >
<ee:set-payload ><![CDATA[%dw 2.0
output application/json
---
payload
]]></ee:set-payload>
</ee:message>
</ee:transform>
</flow>
</mule>
```

## See Also

[Salesforce Help](https://help.salesforce.com)
