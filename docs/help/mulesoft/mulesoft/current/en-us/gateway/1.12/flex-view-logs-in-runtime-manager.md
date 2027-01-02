---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 98b4b0f2f5dc9380398b0e3a87032d2d907354be6e0dc9da92333aa42f853f29
title: Viewing Runtime Logs in Runtime Manager in Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bbc0d91c5756ae162e2d8fb95e03d50d8b7204d7e600db9c0455bce1ed6327dd
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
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

- [Viewing Self-Managed Runtime and Access Logs in Anypoint Monitoring](https://docs.mulesoft.com/gateway/1.12/flex-view-logs-in-monitoring)

- [Configuring Flex Gateway Log Output for Third-Party Services](https://docs.mulesoft.com/gateway/1.12/flex-conn-third-party-logs-config)
