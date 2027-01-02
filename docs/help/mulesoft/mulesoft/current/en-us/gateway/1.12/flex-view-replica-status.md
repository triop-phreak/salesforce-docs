---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3978eb3343bf8799630c309d9be4ced339cfaa6eb0af13eeda4bfc2f51f9f17
title: Viewing the Replica Status in Runtime Manager
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-view-replica-status.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-view-replica-status
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b02f7a4e51e72901994af472204292a0a335b37af0440304f136f0960facfe93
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

# Viewing the Replica Status in Runtime Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Runtime Manager, you can view the status of groups of Flex Replicas and individual Flex Replicas.

## Groups of Flex Replicas

To view information about the status of groups of Flex Replicas:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Flex Gateways** in the navigation menu.  
    By default, all Flex Gateways regardless of their status are shown. To filter by status, click
    the **Any Status** arrow and the status you want to filter.

The **Name** column lists the name and the number of connected replicas.

The **Status** column shows the connection status for the replicas associated with a particular
gateway.

The following table describes the meaning of each status for a group of replicas:

<table><colgroup><col> <col></colgroup><thead><tr><th>Status</th><th>Group of Replicas</th></tr></thead><tbody><tr><td><div><div><p>Running</p></div></div></td><td><div><div><p>At least one replica is connected to the platform and can serve traffic.</p></div></div></td></tr><tr><td><div><div><p>Not Running</p></div></div></td><td><div><div><p>There are no replicas connected to the platform and no information on whether they are serving traffic.</p></div></div></td></tr></tbody></table>

## Individual Flex Replicas

To view information about the status of individual replicas:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Flex Gateways** in the navigation menu.

3.  Select the name of the Flex Gateway whose individual replica statuses you want to view.

The **Status** column in the list of replicas shows the connection status for that particular
replica.

The following table describes the meaning of each status for a single replica:

<table><colgroup><col> <col></colgroup><thead><tr><th>Status</th><th>Single Replica</th></tr></thead><tbody><tr><td><div><div><p>Running</p></div></div></td><td><div><div><p>The replica is connected to the platform and can serve traffic.</p></div></div></td></tr><tr><td><div><div><p>Not Running</p></div></div></td><td><div><div><p>The replica is not connected to the platform. There is no information on whether it is serving traffic. Disconnected replicas are deleted after seven days.</p></div></div></td></tr></tbody></table>

## See Also

- [View the API Status in Runtime Manager](https://docs.mulesoft.com/gateway/1.12/flex-conn-view-api-status)
