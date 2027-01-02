---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bf278280fb1cc2e2be16d838f786b9739cccb6732bbb16bde6c053c369ed732a
title: OpenTelemetry Support in Mule Runtime
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/otel-support.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/otel-support
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8999ea267c0eefbe26604d5b58d20f8124720be44be5aba000142e880803546e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
---

# OpenTelemetry Support in Mule Runtime

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

OpenTelemetry is an observability standard consisting of specifications, APIs, and SDKs. It helps
you instrument, generate, collect, and export telemetry data, such as metrics, logs, and traces, to
analyze software behavior.

OpenTelemetry enables Mule runtime engine to provide observability into the behavior of Mule apps.
With distributed tracing, Mule also brings observability to interactions between Mule apps and
non-Mule components that leverage this standard.

Mule supports generating and exporting OpenTelemetry distributed traces. However, metrics and logs
aren’t yet supported through OpenTelemetry.

## Before You Begin

To use the OpenTelemetry Mule features, you must be familiar with:

- Distributed tracing concepts, including traces and spans.

  If you’re new to distributed tracing and OpenTelemetry, we recommend starting with
  [What is OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/) and
  [Understanding distributed tracing](https://opentelemetry.io/docs/concepts/observability-primer/#understanding-distributed-tracing).

- [How to export telemetry data to third-party monitoring systems](https://docs.mulesoft.com/monitoring/telemetry-exporter).

Before starting with the observability standard, you must have:

- For flow tracing, Mule runtime 4.6.0 or later.

- For distributed tracing, Anypoint Connector for HTTP (HTTP Connector) 1.8.

- Telemetry exporter configured.

## Tracing a Mule App

Mule leverages OpenTelemetry to provide:

- App execution observability

  Observability includes how each component of the app behaves. The main span involved in a Mule app
  is the flow span. Each Mule component execution involved in the message processing is represented
  as a child span of the corresponding flow.

- Distributed tracing

  Tracing enables you to track Mule app interactions. When multiple systems and services are
  involved, distributed tracing tracks app requests as they flow through distributed environments,
  providing a comprehensive view of the app’s execution.

For example, if an HTTP Listener receives [W3C Trace Context](https://www.w3.org/TR/trace-context/)
headers, the flow span in Mule acquires the client’s remote parent span, the span where the HTTP
call originated. Mule automatically propagates the current span to the server endpoints when using
the HTTP Requester component.

The span context format supported for receiving and propagating the context is the
[W3C Trace Context](https://www.w3.org/TR/trace-context/) format.

### Mule Span Data

A trace is a sequence of spans representing a complete operation in a distributed system. Spans can
be nested and represent a unit of work or operation. Each span includes:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Categories</th><th>Description</th><th>Example Values</th></tr></thead><tbody><tr><td><div><div><p>Name</p></div></div></td><td><div><div><p>Name of the span</p></div></div></td><td><div><div><p><code>mule:set-variable</code></p></div></div></td></tr><tr><td><div><div><p>Parent Span ID</p></div></div></td><td><div><div><p>Span ID of current span’s parent</p></div></div></td><td><div><div><p><code>86838830d494d679</code></p></div></div></td></tr><tr><td><div><div><p>Start and End Timestamps</p></div></div></td><td><div><div><p>Earliest and latest timestamp for a span</p></div></div></td><td><div><div><p><code>2021-10-22 16:04:01.209458162 +0000 UTC</code></p></div></div></td></tr><tr><td><div><div><p>Span Context</p></div></div></td><td><div><div><p>Data that uniquely identifies the span: trace ID, span ID, trace flags, and trace state</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Attributes</p></div></div></td><td><div><div><p>Key-value pairs containing metadata used to annotate a span to carry information about the operation it’s tracking.</p></div></div></td><td><div><div><p>{ “location”: “flow/processors/2”, “correlation.id”: “1234abcd” }</p></div></div></td></tr><tr><td><div><div><p>Span Events</p></div></div></td><td><div><div><p>A structured log message or annotation on a span, used to denote a meaningful, unique point in time during the span’s duration.</p></div></div></td><td><div><div><p>{ "name": "", "message": "OK", "timestamp": "2021-10-22 16:04:01.209512872 +0000 UTC" }</p></div></div></td></tr><tr><td><div><div><p>Span Links</p></div></div></td><td><div><div><p>Links that associate one span with one or more spans, indicating a causal relationship.</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Span Status</p></div></div></td><td><div><div><p>Status attached to a span. You can set a span status when a known error, such as an exception, occurs in the app code.</p></div></div></td><td><div><div><p><code>ERROR</code>, <code>OK</code>, <code>UNSET</code></p></div></div></td></tr><tr><td><div><div><p>Span Kind</p></div></div></td><td><div><div><p>Information about how the trace is assembled.</p></div></div></td><td><div><div><p><code>CLIENT</code>, <code>INTERNAL</code>, <code>PRODUCER</code></p></div></div></td></tr></tbody></table>

### Example of Flow Tracing Feature

When tracing a flow execution, each Mule component execution involved in processing the message is
represented as a span. The component spans describe the relevant aspects of the execution. They can
range from a single span for a simple component, such as the Set Payload, to more complex
structures, such as a Batch Job.

Batch Instance

The Mule runtime traces complex components, such as Batch Jobs.

![A batch flow including Listener and Set Payload components, and a more complex structure](/mulesoft/current/en-us/mule-runtime/4.6/_images/otel-batch-instance.png)

Spans Generated

The trace shows how the first step of the Batch Job processes each batch record, with each record
span containing a child span that represents the unit of work the Logger component performs. Next,
it displays the Batch Aggregator span, along with the For Each component and the processors within
it, such as Transform Message and Logger. Then, the trace displays the other two batch steps and
their respective components. Finally, it shows the Batch On Complete span, along with the Logger
component that appears after the Batch Job in the flow.

### Example of Distributed Tracing Feature

In this example, one Mule app sends a request to another Mule app:

![A flow including a Listener, Logger, and Request components of an HTTP app](/mulesoft/current/en-us/mule-runtime/4.6/_images/otel-mule-app1.png)

![A flow showing the process flow for an asynchronous application](/mulesoft/current/en-us/mule-runtime/4.6/_images/otel-mule-app2.png)

Distributed tracing captures both flows as part of the same trace because OpenTelemetry is
instrumented in Mule and HTTP Connector.

### Errors in Tracing

If the execution of the unit of work represented by a span produces an error, the span’s status is
set to `Error`. MuleSoft follows the semantic convention defined by OpenTelemetry that adds one or
more `exception` events to the span:

- `exception.type`: Mule error type

- `exception.message`: Mule error message

- `exception.stacktrace`: Mule flow stack string representation

In this example, when an error is produced, the span corresponding to the Raise Error component
shows an error status in the Lightstep platform:

![A flow of a telemetry flow with error handling](/mulesoft/current/en-us/mule-runtime/4.6/_images/otel-errors-in-tracing.png)

This status propagates to the parent span, for example, the flow span. A detailed view of the span
shows the error status and the exception events.

### HTTP Conventions

The HTTP Listener and HTTP Request operations contribute additional attributes to the spans,
providing more context for tracing the HTTP interactions.

For flows with an HTTP Listener:

- Span name: Combination of HTTP Method and path. For example, `POST /api`.

- Span kind: `SERVER`.

Additional attributes for an HTTP Listener associated flow span:

<table><colgroup><col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th></tr></thead><tbody><tr><td><p><code>net.host.name</code></p></td><td><p>Host address of the HTTP Listener</p></td></tr><tr><td><p><code>net.host.port</code></p></td><td><p>Port of the HTTP Listener</p></td></tr><tr><td><p><code>http.user_agent</code></p></td><td><p>User agent of the received request</p></td></tr><tr><td><p><code>http.route</code></p></td><td><p>Path of the HTTP Listener</p></td></tr><tr><td><p><code>http.method</code></p></td><td><p>HTTP method</p></td></tr><tr><td><p><code>http.flavor</code></p></td><td><p>HTTP version</p></td></tr></tbody></table>

For flows with an HTTP Request:

- Span name: HTTP Method. For example, `GET`.

- Span kind: `CLIENT`.

Additional attributes for an HTTP Request associated flow span:

<table><colgroup><col> <col></colgroup><thead><tr><th>Attribute</th><th>Description</th></tr></thead><tbody><tr><td><p><code>http.url</code></p></td><td><p>Target URL</p></td></tr><tr><td><p><code>net.host.port</code></p></td><td><p>Port of the HTTP Request</p></td></tr><tr><td><p><code>net.peer.name</code></p></td><td><p>Target IP address</p></td></tr><tr><td><p><code>http.route</code></p></td><td><p>Path of the HTTP Request</p></td></tr><tr><td><p><code>http.flavor</code></p></td><td><p>HTTP version</p></td></tr></tbody></table>

## See Also

- [Exporting Telemetry Data to Third-Party Monitoring Systems](https://docs.mulesoft.com/monitoring/telemetry-exporter)
