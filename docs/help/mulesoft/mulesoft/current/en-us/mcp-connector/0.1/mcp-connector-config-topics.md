---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7334d8f1ae80c7b8ce824bd6031cf1745dbfd17137c06ce605cbd19f16b1537
title: MCP Connector 0.1.0-BETA - Applying Security to the MCP Server
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mcp-connector/0.1/mcp-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/mcp-connector/0.1/mcp-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2873ca496ce410470e27d7a95353c998cb25df91038e8bcd1c7f29449ef92f15
description: MuleSoft Documentation Site
products:
  - MCP Connector
release: "0.1"
latest: false
---
---
product: MCP Connector
version: 0.1
---

# MCP Connector 0.1.0-BETA - Applying Security to the MCP Server

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MCP Connector enables server-side authentication for MCP clients. In these examples, it uses the
stateful Server-Sent Events (SSE) connection and the **On New Session Listener** source to implement
custom security logic, including OAuth access token validation.

## Server-Side Authentication With On New Session Listener

The MCP specification emphasizes session management and SSE connections maintain state. The **On New
Session Listener** source offers a key point for implementing server-side authentication. This
example illustrates a basic flow triggered by this listener, showing how to access the
auto-generated `sessionId` and the HTTP headers sent by the connecting client, which can then be
used for custom authentication logic.

This is an example flow that uses the **On New Session Listener** source:

```xml
<flow name="onNewSession">
   <mcp:on-new-session-listener config-ref="MCP_Server"/>

   <logger level="INFO" message="#['new session id: $(payload.sessionId)']"/>
   <logger level="INFO" message="#['http headers:  $(payload.additionalProperties)']"/>
</flow>
```

The flow executes each time a new client connects to the MCP server application. The payload
contains the auto-generated `sessionId` and the `additionalProperties`, which when using the SSE
connection type, maps to the request HTTP headers.

At this point, you can implement your own authentication logic. For instance, the
`#[payload.additionalProperties.authorization]` expression gets the HTTP authorization header, which
you can validate later.

### Validate OAuth Access Tokens

Optionally, you can use the
[Mule OAuth 2.0 Provider](https://docs.mulesoft.com/api-manager/latest/mule-oauth-provider-landing-page) to implement
and validate OAuth access tokens.

In this example flow, the access token is validated using the OAuth provider, and the session is
rejected if the token is invalid:

```xml
<flow name="onNewSession">
  <mcp:on-new-session-listener config-ref="MCP_Server">
<mcp:rejection rejectWithStatusCode="#[vars.rejectStatusCode]" rejectWithMessage="#[vars.rejectMessage]" />
  </mcp:on-new-session-listener>
  <oauth2-provider:validate-token scopes="#[['PUBLIC_READ']]" config-ref="external-oauth2-provider" accessToken="#[payload.additionalProperties.authorization]"/>
        <error-handler>
                <on-error-continue type="OAUTH2-PROVIDER:TOKEN_UNAUTHORIZED">
                    <set-variable variableName="rejectWithStatusCode" value="401" />
                    <set-variable variableName="rejectWithMessage" value="#[error.description]" />
                </on-error-continue>
            </error-handler>
</flow>
```

The new session is rejected if one of two things happens:

- The `rejectWithStatusCode` parameter is assigned a non null value (or an expression that resolves
  to a non null value), or

- The flow fails, in which case a status code 500 is reported.

In this example, the OAuth validation error is handled so that the status code is mapped to a
`401 - UNAUTHORIZED` code.

## Client-Side Authentication

In the client, the authentication parameter accepts all the authentication strategies defined in
HTTP Connector, and [OAuth Module](https://docs.mulesoft.com/oauth-module/latest/) if it’s also added to the project.

Operations like **Call Tool** also accept additional properties, which in the case of SSE map to
request headers. This makes it possible to add custom authentication headers like API keys, for
example:

```xml
<mcp:call-tool config-ref="MCP_GMaps_Client" toolName="maps_geocode">
    <mcp:arguments ><![CDATA[#[output application/java
---
{
	address: payload.address
}]]]></mcp:arguments>
<mcp:additional-properties ><![CDATA[
#[output application/java
---
{
	"API_KEY" : p('api.key')
}]]]>
</mcp:additional-properties>
</mcp:call-tool>
```

## Next Step

After you complete configuring the connector, you can try the [Examples](https://docs.mulesoft.com/mcp-connector/0.1/mcp-connector-examples).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
