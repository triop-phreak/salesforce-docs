---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 21acd2e2f485ed7149ba1fbafd2939966473891c2b45386bb1be8694a52c6903
title: Monitoring Applications Deployed to Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.7/manage-monitor-applications.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.7/manage-monitor-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41acaec0c63b14787e9770f082106368e3d636eea28ca12a0c77a8b6e20375c5
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
---
product: Runtime Fabric
version: 2.7
---

# Monitoring Applications Deployed to Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Runtime Fabric provides customers with varying observability solutions depending on their
needs.

## Anypoint Monitoring

Anypoint Monitoring provides access to [log data](https://docs.mulesoft.com/monitoring/logs) for applications deployed
to Runtime Fabric. To access logs with Anypoint Monitoring, you need the Anypoint Integration
Advanced package or a Titanium subscription to Anypoint Platform.

For metrics and logs to be sent to Anypoint Monitoring, outbound network connectivity must be
available, as described in [Using Anypoint Monitoring](https://docs.mulesoft.com/runtime-fabric/2.7/use-anypoint-monitoring).

## Export Telemetry Externally

You can export telemetry externally by using a Log4j appender to integrate your logging system with
applications deployed to Runtime Fabric. For information about configuring `log4j2.xml`, refer to
the [Use Log4j Appender](https://docs.mulesoft.com/runtime-fabric/2.7/use-log4j-appender) documentation.
