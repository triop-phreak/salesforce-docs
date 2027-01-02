---
product: Runtime Manager
---

# Deployment and Server Scaling

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)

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

- [Servers, Server Groups, and Clusters](managing-servers)
