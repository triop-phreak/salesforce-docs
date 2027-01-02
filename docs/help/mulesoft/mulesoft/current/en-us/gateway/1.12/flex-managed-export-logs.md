---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10a698a18b769faa40f5a51eb584a6a7622a036a53c952280b32ac7fdba58feb
title: Configuring and Exporting Logs for Managed Flex Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-managed-export-logs.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-managed-export-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: feab7f55a0041e28cd18a718cd3f6366d52be7f1e41327b66232f9c1f1644e01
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

# Configuring and Exporting Logs for Managed Flex Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Managed Flex Gateway generates runtime logs and access logs. By default, Managed Flex Gateway
forwards these logs to Anypoint Platform, where you can view them in Runtime Manager and Anypoint
Monitoring.

You can also export logs to third-party observability services, such as New Relic, Splunk, or any
OpenTelemetry-compliant tool. Managed Flex Gateway sends logs directly to each external output that
you configure by using the OpenTelemetry Protocol (OTLP) over HTTP or gRPC. Exporting logs enables
you to correlate Flex Gateway logs with data from other systems and keep logs in the tools your
teams already use.

You can export logs to one or more external outputs. For each output, choose whether to send access
logs, runtime logs, or both. Exporting logs to external outputs doesn’t affect forwarding logs to
Anypoint Platform.

You can export logs and distributed traces to the same service. Logs and traces are configured
separately, so to export both, configure log export on the **Logging** tab and trace export on the
**Tracing** tab. See
[Configuring and Exporting Distributed Tracing for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-tracing-config).

## Runtime Logs and Access Logs

Runtime logs include:

- The startup and shutdown of Flex Gateway and its components

- Deployed APIs and policies

- Possible misconfigurations of Flex Gateway or other errors

Access logs describe incoming requests and responses for specific APIs. To generate access logs,
apply a Message Logging policy to the API instances whose request and response data you want to log.
See [Configuring Message Logging for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-message-log).

## Configure and Export Logs in Runtime Manager

1.  In Anypoint Platform, select **Runtime Manager**.

2.  Select **Flex Gateways**.

3.  Select your Flex Gateway.

4.  Open **Runtime Configurations**.

5.  Open **Logging**.

6.  Under **Anypoint Logging**, turn **Forward logs to Anypoint** on or off.

    When this setting is off, logs aren’t available in Anypoint Monitoring.

7.  To export logs to a third-party service, under **External Outputs**, click **Add**, and then
    configure the output:

    1.  For **Type**, select **OpenTelemetry**.

    2.  Under **Parameters**, configure the connection to your OpenTelemetry endpoint. See
        [OpenTelemetry Output Parameters](#otel-output-parameters).

    3.  To add more outputs, click **Add** and repeat these steps.

8.  Under **Access Logs**, turn on each output that receives access logs.

9.  Under **Runtime Logs**, turn on each output that receives runtime logs.

10. For **Log Level**, select the minimum severity level of runtime logs to include. See
    [Runtime Log Levels](#log-levels).

11. Click **Apply changes**.

To stop exporting logs to an output, click the delete icon for the output, and then click **Apply
changes**.

### OpenTelemetry Output Parameters

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Host</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Hostname of the OpenTelemetry endpoint, for example, <code>otlp.nr-data.net</code>.</p></div></div></td></tr><tr><td><div><div><p><strong>Port</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Port of the OpenTelemetry endpoint, for example, <code>4317</code>.</p></div></div></td></tr><tr><td><div><div><p><strong>TLS</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>On</p></div></div></td><td><div><div><p>Enables or disables TLS for this output.</p></div></div></td></tr><tr><td><div><div><p><strong>TLS Verify</strong></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>On</p></div></div></td><td><div><div><p>Enables or disables TLS certificate validation. Applies only when <strong>TLS</strong> is <strong>On</strong>.</p></div></div></td></tr><tr><td><div><div><p><strong>gRPC</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Off</p></div></div></td><td><div><div><p>Uses OTLP/gRPC over HTTP/2 instead of OTLP/HTTP. Turning on this option also enables HTTP/2.</p></div></div></td></tr><tr><td><div><div><p><strong>Compress</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Payload compression mechanism for OTLP/HTTP. Supported values are <strong>Gzip</strong> and <strong>Zstd</strong>.</p></div></div></td></tr><tr><td><div><div><p><strong>Batch Size</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>1000</p></div></div></td><td><div><div><p>Maximum number of log records to send at a time.</p></div></div></td></tr><tr><td><div><div><p><strong>Headers</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Custom headers to add to requests sent to the OpenTelemetry endpoint, such as an API key for authentication. Click <strong>Add</strong> to add a header name and value.</p></div></div></td></tr><tr><td><div><div><p><strong>Add Label</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Custom labels to add to exported logs. Click <strong>Add</strong> to add a label name and value.</p></div></div></td></tr><tr><td><div><div><p><strong>Logs URI</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Path of the logs endpoint. Overrides the default path.</p></div></div></td></tr><tr><td><div><div><p><strong>Net Connect Timeout (seconds)</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>10</p></div></div></td><td><div><div><p>Maximum time to establish a connection, including the TLS handshake.</p></div></div></td></tr><tr><td><div><div><p><strong>Net IO Timeout (seconds)</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div><div><p>Maximum time that a connection can stay idle while assigned. A value of <code>0</code> means no timeout.</p></div></div></td></tr><tr><td><div><div><p><strong>Output entry name</strong></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Output</p></div></div></td><td><div><div><p>Name for this output. The name identifies the output in the <strong>Access Logs</strong> and <strong>Runtime Logs</strong> sections, for example, <strong>Output - OpenTelemetry</strong>.</p></div></div></td></tr></tbody></table>

### Runtime Log Levels

The **Log Level** setting includes runtime logs of the selected severity level and higher. For
example, if you select **Warning**, Managed Flex Gateway exports warning, error, and fatal messages.

<table><colgroup><col> <col></colgroup><thead><tr><th>Log Level</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Debug</strong></p></div></div></td><td><div><div><p>Debugging messages.</p></div></div></td></tr><tr><td><div><div><p><strong>Info</strong></p></div></div></td><td><div><div><p>Informative messages.</p></div></div></td></tr><tr><td><div><div><p><strong>Warning</strong></p></div></div></td><td><div><div><p>Warning messages.</p></div></div></td></tr><tr><td><div><div><p><strong>Error</strong></p></div></div></td><td><div><div><p>Error messages, such as when an exception occurs.</p></div></div></td></tr><tr><td><div><div><p><strong>Fatal</strong></p></div></div></td><td><div><div><p>Fatal messages, such as when an application fails.</p></div></div></td></tr></tbody></table>

## See Also

- [Configuring Message Logging for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-message-log)

- [Viewing Runtime Logs in Runtime Manager for Flex Managed Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-view-logs-in-runtime-manager)

- [Viewing Managed Flex Gateway Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/1.12/flex-managed-view-logs-in-monitoring)

- [Configuring and Exporting Distributed Tracing for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-tracing-config)
