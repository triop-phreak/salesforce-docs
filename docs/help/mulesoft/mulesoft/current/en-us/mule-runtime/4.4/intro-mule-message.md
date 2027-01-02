---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 23ccb760c6607825a2bd14d7d47d26747be4d113bc4a8c8e3ef26bcdf411d7f5
title: "Introduction to Mule 4: Mule Message"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.4/intro-mule-message.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.4/intro-mule-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88afbd14ef58dfd02d11311f5e479c77802d936722e81accf064134d679e9f71
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
---
product: Mule Runtime
version: 4.4
---

# Introduction to Mule 4: Mule Message

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule 4 includes a simplified Mule message model in which each Mule event has a message and
associated variables.

- A Mule message is composed of a payload and its attributes (metadata, such as file size).

- Variables (`vars`) which hold arbitrary user information such as operation results, auxiliary
  values, and so on. In general, operations do not automatically propagate variables to other
  components, like a listener. Though, if you use the Flow Reference component it does propagate
  variables within flows.

This simplified message model makes it easier to work with data in a consistent way across
connectors without overwriting information.

![Mule Event and Message](/mulesoft/current/en-us/mule-runtime/4.4/_images/mruntime-message-diagram.png)

Figure 1. Mule Event and Message.

## Inbound Properties Are Now Attributes

In Mule 3, inbound properties stored additional information about a payload obtained through a Mule
event source, such as the query parameters coming through an HTTP listener. **Attributes** in Mule 4
replace inbound properties and have these advantages:

- They are strongly typed, so you can easily see what data is available.

- They can easily be stored in variables that you can access throughout your flow. Here’s an HTTP
  listener example of a typical Mule Message in Mule 4:

![Mule Message structure in Mule 4](/mulesoft/current/en-us/mule-runtime/4.4/_images/mule-message.png)

Attributes can be easily accessed through expressions, just as inbound properties were in Mule 3,
for example:

```text
#[attributes.requestPath]
#[attributes.queryParams.searchCriteria]
```

When any Source or Operation produces a new Message as a result of its execution, **both parts of
the Message (the payload and attributes) are replaced with the new values**, and the previous
attributes are lost. If you need to preserve any information from the attributes across operation
invocations, you can either store the previous attributes in a variable or
[set the `target` parameter in the invoked operation](https://docs.mulesoft.com/mule-runtime/4.4/target-variables).

Here is an example of how the Message is updated during the execution of a flow:

```xml
<flow name="messageExample">
  <http:listener config-ref="HTTP_Listener_config" path="/invoices"/> (1)
  <logger level="INFO" message="#['New invoice from customer' ++ attributes.queryParams.customer_id]"> (2)
  <set-variable name="requestAttributes" value="#[attributes]"> (3)
  <jms:publish-consume config-ref="JMS_Config" destination="invoiceProcessor">
    <jms:message>
      <jms:body>#[output application/xml --- {
        data: payload,
        customer: attributes.queryParams.customer_id (4)
      }]</jms:body>
    </jms:message>
  </jms:publish-consume> (5)
  <jms:publish config-ref="JMS_Config" destination="eventTracker">
    <jms:message>
      <jms:body>#[output application/json --- {
        customer: requestAttributes.queryParams.customer_id, (6)
        invoiceTrackingNumber: attributes.properties.userProperties.invoiceTrackingNumber
      }]</jms:body>
    </jms:message>
  </jms:publish>(7)
  <logger level="INFO" message="#['Invoice accepted ' ++ attributes.properties.userProperties.invoiceTrackingNumber]"> (8)
</flow>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>A request is received, and the <code>http:listener</code> produces a Message with the request payload and the HTTP Attributes.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Because the <code>logger</code> is a void operation and does not produce any output, the Message remains the same after its execution.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>The example stores the current HTTP Attributes in a variable to make use of them later in the flow because the next operation will replace the current Message.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>HTTP Attributes are still available to configure the <code>jms:publish-consume</code> operation input.</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>Once the <code>jms:publish-consume</code> is invoked, the output of the operation is a Message with a different payload and the JMS Attributes.</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td>Since the HTTP Attributes are stored in a variable, it is possible to use both the current JMS Attributes (as <code>attributes</code>) and the previously stored HTTP information.</td></tr><tr><td><i data-value="7"></i><b>7</b></td><td>The <code>jms:publish</code> operation is also void. Because no output is produced, the Message remains unmodified.</td></tr><tr><td><i data-value="8"></i><b>8</b></td><td>At this point, JMS Attributes from the <code>jms:publish-consume</code> invocation still exist.</td></tr></tbody></table>

## Outbound Properties

In Mule 3, Mule connectors and transports that need to send additional data, such as headers, must
explicitly specify Outbound properties. For example, with the HTTP listener, you might want to
specify the outgoing status code response or headers. In Mule 4, you can set each of those
separately using an individual DataWeave expression for each one of them, without introducing any
side effects in the main flow:

```xml
<http:request path="issues" config-ref="http" method="GET">
    <http:headers>#[{'path':'input/issues-list.json'}]</http:headers>
    <http:query-params>#[{'provider':'memory-provider'}]</http:query-params>
</http:request>
```

The previous example performs an HTTP request in which individual DataWeave scripts generate headers
and query parameters without the need to set message properties and without generating any side
effects on the message.

The same concept can be applied for Mule event sources that emit responses, such an HTTP listener:

```xml
<http:listener config-ref="api-httpListenerConfig" path="/api/*" doc:name="Listener">
    <http:response statusCode="#[vars.httpStatus default 200]">
        <http:headers>#[vars.outboundHeaders default {}]</http:headers>
    </http:response>
    <http:error-response statusCode="#[vars.httpStatus default 500]">
        <http:body>#[payload]</http:body>
        <http:headers>#[vars.outboundHeaders default {}]</http:headers>
    </http:error-response>
</http:listener>
```

In the previous example, `http:headers` settings like `vars.httpStatus default 200` set a default
value for a variable if the actual value resolves to `null`.

## Session Properties

Session properties are no longer needed and have been removed in Mule 4. Instead, store data in
target variables using the Target (`target`) parameter.

These properties are not needed because Mule 3 transports and their associated transport barriers do
not exist in Mule 4. Mule 3 transport barriers determine how to handle Mule message data that moves
through Mule 3 flows. Transports are replaced by corresponding Mule connectors (such as the FTP
connector) in Mule 4, which handle networking transport protocols differently.

For examples, see [Migrating the Enricher to a Target Variable](https://docs.mulesoft.com/mule-runtime/4.4/migration-core-enricher) and
[Enrich Data with Target Variables](https://docs.mulesoft.com/mule-runtime/4.4/target-variables).

## Attachments

Inbound and outbound attachments have been removed. The affected connectors now handle the
attachment concept on their own:

- HTTP now relies on DataWeave’s multipart format support.

- Email and Web Service Consumer allow attachments to be explicitly added using DataWeave.

## Message Collections

One of the benefits of the new Mule Message structure is when dealing with collections. In Mule 3,
components that returned multiple payloads, used a special structure called the
`MuleMessageCollection`. In Mule 4, any component that needs to deal with multiple messages can
simply set the payload of the message to a List of Mule Messages. You can then iterate over these
messages using DataWeave, For Each, or other components.

For example, the `<file:list>` operation retrieves a List of Messages. Each message has attributes
for each file, which makes it easy to make decisions based on file size, whether it’s a directory,
and so on.

## See Also

- [Migrating HTTP Connector Uses](https://docs.mulesoft.com/mule-runtime/4.4/migration-connectors-http)

- [Supported Data Formats](https://docs.mulesoft.com/dataweave/latest/dataweave-formats)

- [DataWeave Variables](https://docs.mulesoft.com/dataweave/latest/dataweave-variables)

- [Migrating the Enricher to a Target Variable](https://docs.mulesoft.com/mule-runtime/4.4/migration-core-enricher)
