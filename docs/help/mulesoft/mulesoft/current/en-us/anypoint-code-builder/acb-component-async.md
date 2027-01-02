---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 43ca1fb903462698360467d0f24c09b9948c12b69a2a350c40ba77a0378b54e5
title: Async (<async/>)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/acb-component-async.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/acb-component-async
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b3cc2004885cf2049f7aeba491faccc5217a51cd7cce2fba2de8c1005a31a217
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Async (<async/>)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Group components in a scope and execute them simultaneously with the main flow in an asynchronous
fashion.

The main flow of the application continues to execute after it initiates and processes the Async
scope. The flow does not have to pause until the last message processor embedded in the asynchronous
flow has completed its task. Async is useful for executing time-consuming operations that do not
require you to send a response back to the initiating flow (such as printing a file or connecting to
a mail server).

To facilitate simultaneous branch processing, the Async scope sends one copy of the message it has
received to the first embedded message processor in its own processing block. At the same time, it
sends another copy of the message to the next message processor in the main flow.

Because the Async scope is executed in a "fire and forget" manner, the result of the processing
within the scope is not available in the main flow.

## Component XML

This component supports the following XML structure:

```xml
<async maxConcurrency="" name="">
    <!-- Components to execute asynchronously -->
</async>
```

Async (`<async/>`) attributes are configurable through the UI and XML.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Attribute Name</th><th>Attribute XML</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Async</strong> (default)</p></td><td><p><code>doc:name</code></p></td><td><div><div><p>Editable name that appears in the configuration XML file only.</p></div></div></td></tr><tr><td><p><strong>Name</strong> or <strong>Display Name</strong></p></td><td><p><code>name</code></p></td><td><div><div><p>Editable name for the component that appears in the canvas.</p></div></div></td></tr><tr><td><p><strong>Max concurrency</strong></p></td><td><p><code>maxConcurrency</code></p></td><td><div><div><p>Sets the maximum number of concurrent messages that the scope can process. By default, the container thread pool determines the maximum number of threads to use to optimize the performance when processing messages. When the scope is processing the maximum number of concurrent messages, it cannot receive additional requests.<br><br>Set <code>maxConcurrency</code> to <code>1</code> to cause the scope to process requests one at a time.<br><br>See <a href="https://docs.mulesoft.com/mule-runtime/latest/execution-engine#backpressure">Back-Pressure Management</a> for details about Mule behavior after reaching the maximum concurrency value.</p></div></div></td></tr></tbody></table>

## Async Scopes versus Subflows

Unlike a subflow, an Async scope:

- Does not inherit the exception strategy of the main flow.

  To handle errors in an Async scope, use the Try scope.

- Processes messages asynchronously.

- Does not pass data back to the main flow.

- Exists inline with the main flow thread.

- Is not called by a Flow Reference component.

- Is not reusable

Even though the Async scope receives a copy of the Mule message, the payload is not copied. The same
payload objects are referenced by both Mule messages: One that continues down the original flow, and
the one processed by the Async scope.

If the payload of your message is a mutable object (for example, a bean with different fields in it)
and a message processor in your Async scope changes the value of one of the fields, the message
processors outside of the Async scope see the changed values.

## Example Async Scope Configuration

The following XML fragment shows an example configuration of an Async scope inside an application
flow. The Async scope contains a `file:read` operation that executes asynchronously once triggered,
while the application continues processing the next operation in the flow, `http:request`.

```xml
<!-- Main application flow -->
<flow name="myMainFlow" >
  <!-- HTTP Listener as event source -->
  <http:listener doc:name="Listener" />
  <!-- A Transform operation that executes as part of the main flow -->
  <ee:transform doc:name="Transform Message" >
    <ee:message >
      <ee:set-payload >
        <![CDATA[%dw 2.0
        output application/json
        ---
        payload]]>
      </ee:set-payload>
    </ee:message>
  </ee:transform>
    <!-- The Async scope executes its message processors in a different thread, while the main flow continues its execution -->
    <async doc:name="Async" >
      <!-- A Try scope to handle errors, because the async scope does not inherit the error strategy from the flow -->
      <try doc:name="Try" >
        <!-- A Write operation -->
        <file:write doc:name="Write" path="/" />
        <!-- Error handling strategy defined in the Try scope, to handle errors during the Async scope execution -->
        <error-handler >
          <on-error-continue enableNotifications="true" logException="true" doc:name="On Error Continue" type="ANY">
            <!-- Some error handling logic for this strategy -->
            ...
          </on-error-continue>
        </error-handler>
      </try>
    </async>
  <!-- This HTTP Request operation starts executing without waiting for the Async scope to finish its execution -->
  <http:request method="GET" doc:name="Request" />
</flow>
```

## See Also

- [How Transactions Affect Scopes and Routers](https://docs.mulesoft.com/mule-runtime/latest/transaction-management#tx_scopes_routers)

- [Back-Pressure and MaxConcurrency](https://docs.mulesoft.com/mule-runtime/latest/tuning-backpressure-maxconcurrency)
