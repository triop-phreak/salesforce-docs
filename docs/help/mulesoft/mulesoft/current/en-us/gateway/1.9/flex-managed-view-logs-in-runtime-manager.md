---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b556bc4f9d7f012fb056cead08fcb9af9850efd40373d478aa01d9008292c29b
title: Viewing Runtime Logs in Runtime Manager for Flex Managed Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/flex-managed-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/flex-managed-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6632299ba7ceafe2e12cf8ece1f1a34c5c17bfe4f7863372eb17acc38396a70
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
---
product: Omni Gateway
version: 1.9
---

# Viewing Runtime Logs in Runtime Manager for Flex Managed Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Runtime Manager to view the runtime logs of your Flex Gateway. Runtime Manager enables you to
search for keywords within the logs and to filter by **Replica**, **Time Range**, and **Log Level**.

Runtime Manager stores up to 100 MB of logs per Flex Gateway for 30 days. Runtime Manager
automatically purges logs that go beyond 100 MB per Flex Gateway. If you need more storage, either
use Anypoint Monitoring to access these logs (Titanium subscription required) or use a third-party
logging service.

To access Flex Gateway runtime logs in Runtime Manager:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Flex Gateways** in the navigation menu.

3.  Click the name of the Flex Gateway whose logs you want to view.

4.  Click **Logs**.

## See Also

- [Viewing Managed Flex Gateway Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/1.9/flex-managed-view-logs-in-monitoring)
