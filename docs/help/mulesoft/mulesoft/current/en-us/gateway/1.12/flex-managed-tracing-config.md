---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d8b78f620d3c0d9d10cc497a98ce1c2ceb25d53f4c1c373879e0640bb464281
title: Configuring and Exporting Distributed Tracing for Managed Flex Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-managed-tracing-config.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-managed-tracing-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a59c83e7a8415856beb6e048c227dab2fd872b78e63a33bbf8d596f3016cfa2
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
---

# Configuring and Exporting Distributed Tracing for Managed Flex Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

OpenTelemetry provides a unified standard for instrumenting, generating, collecting, and exporting
telemetry data across distributed systems. Flex Gateway supports OpenTelemetry, enabling you to
configure the generation of distributed tracing data for all API traffic managed by the gateway.
This integration delivers deep visibility into API request flows, making it easier to analyze system
behavior, troubleshoot issues, and understand interactions between Flex Gateway APIs and external
services.

Tracing enables you to track Flex Gateway API interactions. When multiple systems and services are
involved, distributed tracing tracks API requests as they flow through distributed environments,
providing a comprehensive view of the API’s execution.

You can export Flex Gateway trace data to third-party observability and analytics platforms, such as
New Relic, Azure Monitor, Splunk, or any OpenTelemetry-compliant tool. Flex Gateway can send traces
directly to an OpenTelemetry endpoint, or, for gateways connected to Anypoint Platform, send traces
to Anypoint Monitoring, where the Anypoint Monitoring Telemetry Exporter forwards them to
third-party providers. Exporting traces enables end-to-end observability, so you can correlate API
traces with data from other systems to build a comprehensive view of your environment.

## Before You Begin

To use the OpenTelemetry with Flex Gateway, you must be familiar with:

- Distributed tracing concepts, including traces and spans.

  If you’re new to distributed tracing and OpenTelemetry, we recommend starting with
  [What is OpenTelemetry](https://opentelemetry.io/docs/concepts/what-is-opentelemetry/) and
  [Understanding distributed tracing](https://opentelemetry.io/docs/concepts/observability-primer/#understanding-distributed-tracing).

Configure distributed tracing for Managed Flex Gateway using one of these methods:

- [Managed Flex Gateway deployment](#managed-deployment-config): Set initial distributed tracing
  values when you create the gateway.

- [Runtime Manager runtime configurations](#runtime-manager-config): Applies to all API instances in
  the gateway after the gateway is deployed.

- [Policy](#policy-config): Applies to one API instance and provides granular control.

Export traces from Managed Flex Gateway using one of these methods:

- [OpenTelemetry provider](#runtime-manager-config): Managed Flex Gateway sends traces directly to
  your OpenTelemetry collector by using the OpenTelemetry Protocol (OTLP) over HTTP or gRPC. Traces
  don’t pass through Anypoint Monitoring. Configure the endpoint, authentication headers, and
  resource attributes in the Runtime Manager tracing configuration.

- [Anypoint Monitoring Telemetry Exporter](#export-otel-traces-from-monitoring-telemetry-exporter):
  Managed Flex Gateway sends traces to Anypoint Monitoring, and the Telemetry Exporter forwards them
  to third-party providers. Use this method to view traces in Anypoint Monitoring and in a
  third-party tool.

You can export traces and logs to the same service. Traces and logs are configured separately, so to
export both, configure trace export on the **Tracing** tab and log export on the **Logging** tab.
See [Configuring and Exporting Logs for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-export-logs).

## Configure Distributed Tracing During Managed Gateway Deployment

Set distributed tracing values in the deployment flow when you create a Managed Flex Gateway. For
the UI steps and parameter descriptions, see
[Deploy a Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-gateway-managed-set-up).

## Configure and Export Distributed Tracing in Runtime Manager

Send traces to Anypoint Monitoring, or send them directly to a third-party observability service,
such as New Relic, Splunk, or any OpenTelemetry-compliant tool, by using the OpenTelemetry Protocol
(OTLP).

1.  In Anypoint Platform, select **Runtime Manager**.

2.  Select **Flex Gateways**.

3.  Select your Flex Gateway.

4.  Open **Runtime Configurations**.

5.  Open **Tracing**.

6.  Turn on **Enable Tracing**.

7.  Under **Provider**, for **Type**, select where to send traces:

    - To send traces to Anypoint Monitoring, select **Anypoint Monitoring**.

    - To send traces directly to an OpenTelemetry endpoint, select **OpenTelemetry**, and then under
      **Properties**, configure the OpenTelemetry provider. See
      [OpenTelemetry Provider Parameters](#otel-provider-parameters).

8.  Under **Sampling**, set the **Overall**, **Client**, and **Random** sampling percentages. See
    [Sampling Parameters](#sampling-parameters).

    To configure sampling only on a per-API basis with the Tracing policy, set **Overall** to `0`.

9.  Optionally, under **Labels**, click **Add** to add span attributes to traces. See
    [Label Parameters](#label-parameters).

10. Click **Apply changes**.

### OpenTelemetry Provider Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Service Type</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Protocol used to send traces to the OpenTelemetry collector. Supported values are <strong>HTTP</strong> and <strong>gRPC</strong>.</p></div></div></td></tr><tr><td><div><div><p><strong>Address</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Address of the OpenTelemetry collector. For HTTP, include the traces path, for example, <code><a href="https://otel-collector.example.com:4318/v1/traces">https://otel-collector.example.com:4318/v1/traces</a></code>.</p></div></div></td></tr><tr><td><div><div><p><strong>Service Name</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Service name reported in exported traces, for example, <code>my-managed-gateway</code>.</p></div></div></td></tr><tr><td><div><div><p><strong>Timeout (seconds)</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Connection timeout, in seconds. The default value is <code>10</code>.</p></div></div></td></tr><tr><td><div><div><p><strong>Headers</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Custom headers to add to requests sent to the OpenTelemetry endpoint, such as an API key for authentication. Click <strong>Add</strong> to add a header name and value.</p></div></div></td></tr><tr><td><div><div><p><strong>Resource Attributes</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Custom resource attributes to add to reported traces, such as <code>deployment.environment</code>. Click <strong>Add</strong> to add an attribute name and value.</p></div></div></td></tr></tbody></table>

### Sampling Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Overall</strong></p></div></div></td><td><div><div><p>100</p></div></div></td><td><div><div><p>Target percentage of requests that are traced after all other sampling checks are applied, such as client-directed, force tracing, and random sampling.</p></div></div></td></tr><tr><td><div><div><p><strong>Client</strong></p></div></div></td><td><div><div><p>100</p></div></div></td><td><div><div><p>Target percentage of requests that are force traced if the <code>x-client-trace-id</code> header is set.</p></div></div></td></tr><tr><td><div><div><p><strong>Random</strong></p></div></div></td><td><div><div><p>100</p></div></div></td><td><div><div><p>Target percentage of requests that are randomly selected for trace generation, if not requested by the client or not forced.</p></div></div></td></tr></tbody></table>

### Label Parameters

Labels add span attributes to the trace data for all API instances in the gateway.

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Name</strong></p></div></div></td><td><div><div><p>Name of the label, used as a span attribute name.</p></div></div></td></tr><tr><td><div><div><p><strong>Type</strong></p></div></div></td><td><div><div><p>Where the value for the label is taken from. Supported values are <code>literal</code>, <code>environment</code>, and <code>requestHeader</code>.</p></div></div></td></tr><tr><td><div><div><p><strong>Key Name</strong></p></div></div></td><td><div><div><p>Key used to retrieve the value, such as an environment variable or request header name.</p></div></div></td></tr><tr><td><div><div><p><strong>Default Value</strong></p></div></div></td><td><div><div><p>Value to use if the key isn’t found or the retrieved value is empty.</p></div></div></td></tr></tbody></table>

## Configure Distributed Tracing For Specific APIs

You can override the globally configured distributed tracing settings by applying the Tracing Policy
to specific APIs. You must first enable and configure distributed tracing for the gateway. You can
then apply this policy to the APIs you want to instrument:

- [Tracing Policy](https://docs.mulesoft.com/gateway/1.12/policies-included-tracing)

## Export traces from the Anypoint Monitoring Telemetry Exporter

To export traces to third party providers using the Anypoint Monitoring Telemetry Exporter, see
[How to export telemetry data to third-party monitoring systems](https://docs.mulesoft.com/monitoring/telemetry-exporter).
