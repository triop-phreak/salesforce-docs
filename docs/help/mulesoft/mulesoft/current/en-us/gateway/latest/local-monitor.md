---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c4bf9e0d550cda0bcf0284ab9c0bed6195f07d58d386be1a3df47964d57674b
title: Monitoring in Local Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/local-monitor.md
canonical_url: https://docs.mulesoft.com/gateway/latest/local-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 244ad80d991da3b3389e24436693c77ccd1201e6cf9dccead3499958f127440c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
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

- [Configure a Correlation ID](https://docs.mulesoft.com/gateway/latest/local-correlation-id-config) - Configure a correlation ID to follow a
  request through the gateway, your upstream services, and your tracing backend.

- [Configure External Logs for Omni Gateway in Local Mode](https://docs.mulesoft.com/gateway/latest/local-third-party-logs-config) -
  Configure log output for Fluent Bit output types. Output types include `File`, `HTTP`, and
  `Splunk`.

- [View Standard Output Logs](https://docs.mulesoft.com/gateway/latest/local-view-logs) - View Omni Gateway standard output logs. Quickly
  verify the status of external services and API requests.
