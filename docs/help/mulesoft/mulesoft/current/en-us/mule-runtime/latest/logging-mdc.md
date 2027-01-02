---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 03238f503d75dc7c293bd0ea752a425798f912e53deaf0d8d1c7cf71e734e5c6
title: MDC Logging
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/logging-mdc.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/logging-mdc
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b372b0a5cc94ead7a9e0a5158af4482a1419bd0e0d31fc1bd907645ac51b5d9d
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
keywords: tracing, correlation, id, logging, mdc, variables, anypoint, studio
---

# MDC Logging

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mapped Diagnostic Context (MDC) enriches logging and improves tracking by providing more context or
information in the logs for the current Mule event.

By default, Mule logs two MDC entries: `processor`, which shows the location of the current event,
and `event`, which shows the correlation ID of the event.

Mule Tracing module enables you to enhance your logs by adding, removing, and clearing variables
from the logging context for a given Mule event. The logging context exists for the entire execution
of the corresponding event.

## Prerequisites

To use the MDC Logging operations, complete the following tasks:

- Install the Mule Tracing module in your application.

- Change the pattern layouts in the `log4j2.xml` file to `MDC`.

> [!NOTE] You can use MDC Logging with Anypoint Runtime Fabric or CloudHub 2.0. However, if you are
> using CloudHub 1.0 to deploy your Mule applications, MDC logging isn’t supported.

## Install the Mule Tracing Module

Follow the next steps to install the Mule Tracing module in your application.

1.  Open your Mule project in Anypoint Studio.

2.  Go to the Mule Palette.

3.  Select **Search in Exchange**, and search for the Mule Tracing module.

4.  Select the module and click **Add**.

5.  Click **Finish**.

## Change the Pattern Layouts in the log4j2.xml File

This change instructs Mule to automatically add the MDC context, which includes the correlation ID
and the processor path. You can modify the `log4j2.xml` file of your Mule application or the file of
your Mule instance, which is located in `/conf/log4j2.xml`.

Follow these steps to change the pattern layouts to MDC:

1.  Open the `log4j2.xml` file for editing.

2.  Replace `[processor: %X{processorPath}; event: %X{correlationId}]` with `[%MDC]`.

### Example log4j2.xml File Configurations

Example: Default log4j2.xml file without MDC logging.

<PatternLayout pattern="%-5p %d \[%t\] \[processor: %X{processorPath}; event: %X{correlationId}\] %c: %m%n"/>

Example: Updated log4j2.xml file with MDC logging.

<PatternLayout pattern="%-5p %d \[%t\] \[%MDC\] %c: %m%n"/>

## Available Operations

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>XML Element</th><th>Description</th><th>Accepted Attributes</th></tr></thead><tbody><tr><td><div><div><p><code>set-logging-variable</code></p></div></div></td><td><div><div><p>Sets a logging variable and its value.</p></div></div></td><td><div><table a"=""><colgroup><col> <col></colgroup><thead><tr><th>Attribute Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>variableName</code></p></td><td><p>The name of the variable to log.</p></td></tr><tr><td><p><code>value</code></p></td><td><p>The value to assign to the variable. Accepts DataWeave expressions.</p></td></tr></tbody></table></div></td></tr><tr><td><div><div><p><code>remove-logging-variable</code></p></div></div></td><td><div><div><p>Removes a logging variable.</p></div></div></td><td><div><table a"=""><colgroup><col> <col></colgroup><thead><tr><th>Attribute Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>variableName</code></p></td><td><p>The name of the variable to remove.</p></td></tr></tbody></table></div></td></tr><tr><td><div><div><p><code>clear-logging-variables</code></p></div></div></td><td><div><div><p>Removes all the logging variables. This option doesn’t remove the processor path or the correlation ID.</p></div></div></td><td><div><div><p>None</p></div></div></td></tr></tbody></table>

## Configure MDC Logging in Your Application

To configure MDC logging, add any of the available operations to your Mule application flow and
specify the corresponding attributes.

For example, to configure a logging variable, insert the `<tracing:set-logging-variable>` XML
element into your application flow:

<flow name="exampleFlow">
    ...
    <tracing:set-logging-variable variableName="testVar" value="testValue" />
    ...
</flow>

After executing the flow, the output logs are:

INFO 2021-04-08 16:58:26,882 \[\[MuleRuntime\].uber.15: \[test-project-app\].exampleFlow.CPU\_LITE
@18f679\] \[{correlationId=c85e16c0-98a4-11eb-bc34-cac765a2219b,
processorPath=exampleFlow/processors/2, testVar=testValue}\]
org.mule.runtime.core.internal.processor.LoggerMessageProcessor: Example

This logging context affects any output of a Logger component and any internal logging that Mule
runtime produces. Therefore, you can add more context to the event that Mule is processing if you
need additional information for tracking down any potential issue, for example, when an unexpected
error occurs.

## Example

Consider the following application:

![Logger and variable setting components in a Mule error handling flow](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-mdc-example.png)

<flow name="logging-variables">
    <http:listener config-ref="HTTP\_Listener\_config" path="/order"/>
    <tracing:set-logging-variable variableName="customerId" value="#\[payload.customerId\]"/>
    <tracing:set-logging-variable variableName="requestPath" value='#\["$(attributes.method):$(attributes.requestPath)"\]'/>
    <logger level="INFO" message="#\[output application/json --- payload\]" />
</flow>

After sending the following request:

curl --location --request GET '0.0.0.0:8081/order' \\ --header 'Content-Type: application/json' \\
--data-raw '{ "orderId": 548102842, "customerId": "ARG-12934", "items": \[ "CP-123", "CP-452" \] }'

The output log is:

INFO 2021-04-09 11:14:38,409 \[\[MuleRuntime\].uber.05:
\[tracing-module\].tracing-moduleFlow.CPU\_LITE @34a62707\] \[processor:
tracing-moduleFlow/processors/2; event: eb2b2461-993d-11eb-8a64-4865ee1fd814\]
{correlationId=eb2b2461-993d-11eb-8a64-4865ee1fd814, customerId=ARG-12934,
processorPath=tracing-moduleFlow/processors/2, requestPath=GET:/order}
org.mule.runtime.core.internal.processor.LoggerMessageProcessor: { "orderId": 548102842,
"customerId": "ARG-12934", "items": \[ "CP-123", "CP-452" \] }

## See Also

- [Configuring Logging](https://docs.mulesoft.com/mule-runtime/latest/logging-in-mule)
