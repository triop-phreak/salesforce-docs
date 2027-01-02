---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1b7aacf58c96641d130edfdae5b8582f48c785fdcfa090e30dddd2831eb6ebff
title: Viewing Runtime Logs in Runtime Manager for Omni Managed Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/managed-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/managed-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a2b52b1928ff6b7404de2ddca66a84cc0536259ec3eb8e43638dba404632c71
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.13"
latest: false
---
---
product: Omni Gateway
version: 1.13
---

# Viewing Runtime Logs in Runtime Manager for Omni Managed Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Runtime Manager to view the runtime logs of your Omni Gateway. Runtime Manager enables you to
search for keywords within the logs and to filter by **Replica**, **Time Range**, and **Log Level**.

Runtime Manager stores up to 100 MB of logs per Omni Gateway for 30 days. Runtime Manager
automatically purges logs that go beyond 100 MB per Omni Gateway. If you need more storage, either
use Anypoint Monitoring to access these logs (Titanium subscription required) or use a third-party
logging service.

To access Omni Gateway runtime logs in Runtime Manager:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways** in the navigation menu.

3.  Click the name of the Omni Gateway whose logs you want to view.

4.  Click **Logs**.

## See Also

- [Viewing Managed Omni Gateway Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/1.13/managed-view-logs-in-monitoring)
