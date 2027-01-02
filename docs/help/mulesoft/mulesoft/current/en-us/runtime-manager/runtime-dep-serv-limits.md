---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 493c3b0833968f46b0f64a4b5a8184706592fd0eb462f6e97fdfe10e52c71656
title: Deployment and Server Scaling
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/runtime-dep-serv-limits.md
canonical_url: https://docs.mulesoft.com/runtime-manager/runtime-dep-serv-limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 89c707d03a4379c94de259d70ce65abdff1ff1f236bfa33ff30a0bd67737f449
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Deployment and Server Scaling

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)

To ensure platform stability and performance, Anypoint Platform provides the following recommended
and hard limits on the number of deployments, targets, and servers in a hybrid deployment scenario.
These limits are specific to an environment in a business group.

> [!NOTE] A _target_ is any destination for a Mule app, such as a server group, cluster, or
> on-premises Mule instance. For example, a server group comprised of 8 servers (Mule instances)
> constitutes a single target.

To create additional deployments or servers beyond these limits, you can use different accounts,
environments, or business groups. To exceed these limits within the same environment, contact your
customer success representative.

The tested and recommended limits on the number of deployments in a hybrid deployment scenario are:

<table><colgroup><col> <col></colgroup><thead><tr><th>Component</th><th>Tested/Recommended Limit</th></tr></thead><tbody><tr><td><p>Maximum number of deployments per environment</p></td><td><p>1000</p></td></tr><tr><td><p>Maximum number of deployments per hybrid target (not Runtime Fabric)</p></td><td><p>200</p></td></tr><tr><td><p>Maximum number of properties per application</p></td><td><p>300</p></td></tr><tr><td><p>Maximum deployment size for CloudHub and standalone</p></td><td><p>200 MB</p></td></tr><tr><td><p>Maximum deployment size for CloudHub 2.0 and Runtime Fabric</p></td><td><p>350 MB</p></td></tr></tbody></table>

The hard limits on the number of servers in a hybrid deployment scenario are:

<table><colgroup><col> <col></colgroup><thead><tr><th>Component</th><th>Hard Limit</th></tr></thead><tbody><tr><td><p>Maximum number of servers (not Runtime Fabric)</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of servers per server group</p></td><td><p>20</p></td></tr><tr><td><p>Maximum number of servers per cluster</p></td><td><p>8</p></td></tr></tbody></table>

You can have a maximum of 500 servers which you can combine in any desired number of clusters or
server groups. The maximum number of server group-cluster combinations is also 500.

## See Also

- [Servers, Server Groups, and Clusters](https://docs.mulesoft.com/runtime-manager/managing-servers)
