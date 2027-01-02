---
product: Omni Gateway
version: 1.15
is-latest-version: true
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

- [Viewing Managed Omni Gateway Runtime and Access Logs in Anypoint Monitoring](managed-view-logs-in-monitoring)
