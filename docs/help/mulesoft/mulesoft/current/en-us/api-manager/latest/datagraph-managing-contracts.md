---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31a7fbe3d27b4ca3a69e641ec8fcde5ba1404db08a2fb0fc88aa52c83cb35fe7
title: Manage Contracts for Anypoint DataGraph
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/datagraph-managing-contracts.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/datagraph-managing-contracts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b349b9de5f04dc0c74e6c224c5a81916fc3e98ee076005540a735d0c446da72c
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Manage Contracts for Anypoint DataGraph

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

As an Anypoint DataGraph administrator, you ensure that only authorized client applications can
consume the unified schema by granting access based on specified user credentials and the SLA tier.

Client applications request access to the unified schema via Anypoint DataGraph. Approving access
creates a contract between the client application and the unified schema for its environment, and
registers the client application. Refer to
[Client Applications and Contracts](https://docs.mulesoft.com/api-manager/latest/api-contracts-landing-page) for more information.

## Anypoint DataGraph Contract Administration

In API Manager, the DataGraph **Contracts** page lists client applications that have requested
access, client applications you’ve approved, and client applications whose contracts you have
revoked:

![The DataGraph contracts page](/mulesoft/current/en-us/api-manager/latest/_images/datagraph-contracts.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>To get additional information about a client application, click the <strong>&gt;</strong> icon next to the application’s name.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>To revoke an application’s access, click <strong>Revoke</strong>.<div><p>To restore access, click <strong>Restore</strong>.</p></div></td></tr></tbody></table>

## See Also

- [Anypoint DataGraph Overview](https://docs.mulesoft.com/datagraph/)

- [Permissions For Anypoint DataGraph](https://docs.mulesoft.com/datagraph/permissions)
