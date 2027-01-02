---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Monitoring in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway running in Local Mode enables you to monitor APIs independent of Anypoint Platform.
Using declarative configuration files, you configure Omni Gateway to deliver logs to different
Fluent Bit outputs.

Refer to the following tasks for details about monitoring in Local Mode:

- [Configure a Correlation ID](local-correlation-id-config) - Configure a correlation ID to follow a
  request through the gateway, your upstream services, and your tracing backend.

- [Configure External Logs for Omni Gateway in Local Mode](local-third-party-logs-config) -
  Configure log output for Fluent Bit output types. Output types include `File`, `HTTP`, and
  `Splunk`.

- [View Standard Output Logs](local-view-logs) - View Omni Gateway standard output logs. Quickly
  verify the status of external services and API requests.
