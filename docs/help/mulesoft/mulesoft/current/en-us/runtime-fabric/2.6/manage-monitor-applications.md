---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 128ec75c22df7341784d97dc468c55d7234c7215e9dc95bfcc909bed50b12686
title: Monitoring Applications Deployed to Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.6/manage-monitor-applications.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.6/manage-monitor-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d0edd4d7bc7b1f7b6cfa9e6f702a867207efd999d9365fc45078614b3468c0f
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
---
product: Runtime Fabric
version: 2.6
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
available, as described in [Using Anypoint Monitoring](https://docs.mulesoft.com/runtime-fabric/2.6/use-anypoint-monitoring).

## Export Telemetry Externally

You can export telemetry externally by using a Log4j appender to integrate your logging system with
applications deployed to Runtime Fabric. For information about configuring `log4j2.xml`, refer to
the [Use Log4j Appender](https://docs.mulesoft.com/runtime-fabric/2.6/use-log4j-appender) documentation.
