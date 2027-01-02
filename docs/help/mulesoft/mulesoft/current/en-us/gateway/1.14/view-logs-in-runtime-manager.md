---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5794f26682762cf7cc7ea0fe3c88964b7ee9d99002e28c98a4ac06f285c3dcf7
title: Viewing Runtime Logs in Runtime Manager in Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1c82f47d8b9c7951752c2a60750cbf4c13045bd2c5732d90641437541d2d04d4
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
---

# Viewing Runtime Logs in Runtime Manager in Connected Mode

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

- [Viewing Self-Managed Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/1.14/view-logs-in-monitoring)

- [Configuring Omni Gateway Log Output for Third-Party Services](https://docs.mulesoft.com/gateway/1.14/conn-third-party-logs-config)
