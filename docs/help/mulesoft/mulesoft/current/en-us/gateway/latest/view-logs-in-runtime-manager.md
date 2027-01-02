---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4053b74d7945aaf58783e9a0aa61dee51b529b1ba80e2d7d71baae8bbb5e64bd
title: Viewing Runtime Logs in Runtime Manager in Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/gateway/latest/view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a97fe9177918d5269b70dd1a280d62d144b2d8ccd9a53c4503e0c91cb8d33a48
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

- [Viewing Self-Managed Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/latest/view-logs-in-monitoring)

- [Configuring Omni Gateway Log Output for Third-Party Services](https://docs.mulesoft.com/gateway/latest/conn-third-party-logs-config)
