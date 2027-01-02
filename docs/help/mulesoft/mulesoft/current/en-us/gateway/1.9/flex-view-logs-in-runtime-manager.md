---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ce69c345e1e7802358980da1f25187a447cac9c78923cb6ca2694ea1347b71cc
title: Viewing Runtime Logs in Runtime Manager in Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/flex-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/flex-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 315f1bcc6a0f39f5afd269bf443f95217292ba37d925a57d4c5f95a995cd064a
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

# Viewing Runtime Logs in Runtime Manager in Connected Mode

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

- [Viewing Self-Managed Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/1.9/flex-view-logs-in-monitoring)

- [Configuring Flex Gateway Log Output for Third-Party Services](https://docs.mulesoft.com/gateway/1.9/flex-conn-third-party-logs-config)
