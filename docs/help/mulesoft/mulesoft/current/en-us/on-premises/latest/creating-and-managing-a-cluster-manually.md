---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0eef3af443b7db747bc56af83b5eb93dbae0e7c8311e519b6d1f714a1c7c8a27
title: Create and Manage an On-Premises Mule Runtime Cluster Manually
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/on-premises/latest/creating-and-managing-a-cluster-manually.md
canonical_url: https://docs.mulesoft.com/on-premises/latest/creating-and-managing-a-cluster-manually
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 515a342814cb8797129ed4167fa935c6d7aaee9f955b6f1d7d439b1dc291cf18
description: MuleSoft Documentation Site
products:
  - On-premises Runtimes
release: "4.13"
latest: true
---
---
product: On-premises Runtimes
version: 4.13
is-latest-version: true
keywords: hazelcast, quorum, split brain, node failure, failover, virtual IP, load balancer, server group, object store, mule-cluster.properties, 5701, multicast, unicast, on-premises, on-prem, standalone
---

# Create and Manage an On-Premises Mule Runtime Cluster Manually

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Create a cluster after you install Mule Enterprise Edition, install an
[Enterprise license](https://docs.mulesoft.com/on-premises/latest/installing-an-enterprise-license), and choose a topology. See
[Cluster On-Premises Mule Runtime Instances](https://docs.mulesoft.com/on-premises/latest/choosing-the-right-clustering-topology) and
[On-Premises Mule Runtime High Availability Cluster Overview](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters).
The cluster doesn’t include a load balancer. You still start and stop each node with
[Start and Stop On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb).

There are two ways to create and manage clusters for on-premises runtime:

- Using Runtime Manager

  See [Clusters](https://docs.mulesoft.com/runtime-manager/cluster-about) for configuration instructions.

- Manually, using a configuration file

## Review Cluster Requirements and Restrictions

- Don’t mix cluster management tools.

  Manual cluster configuration isn’t synced to Anypoint Runtime Manager, so any change you make in
  the platform overrides the cluster configuration files. To avoid this scenario, use only one
  method for creating and managing your clusters: either manual configuration or configuration using
  Anypoint Runtime Manager.

- All nodes in a cluster must have the same versions of:

  - Mule runtime engine

    If you’re using a cumulative patch release, such as 4.3.0-20210322, all instances of Mule must
    be the same cumulative patch version.

  - Runtime Manager agent version

  - Java

## Create a Cluster Manually

Follow this procedure to create a cluster manually, using a configuration file.

1.  Ensure that the node isn’t running, that is that the Mule Runtime Server is stopped.

2.  Create a file named `mule-cluster.properties` inside the node’s `$MULE_HOME/.mule` directory.

3.  Edit the file with parameter = value pairs, one per line. See the example below.

    **Note**: `mule.clusterId` and `mule.clusterNodeId` must be in the properties file.

    ```text
    ...
    mule.cluster.nodes=192.168.10.21,192.168.10.22,192.168.10.23
    mule.cluster.multicastenabled=false
    mule.clusterId=<Cluster_ID>
    mule.clusterNodeId=<Cluster_Node_ID>
    ...
    ```

4.  Repeat this procedure for all Mule servers that you want to be in the cluster.

5.  Start the Mule servers in the nodes.

For the full list of available parameters, see
[Set mule-cluster.properties Parameters](#cluster-config-params).

## Manage a Cluster Manually

You can manually manage only manually created clusters.

To manually change the configuration of a cluster node, follow these steps:

1.  Stop the node’s Mule server.

2.  Edit the node’s `mule-cluster.properties` as desired, then save the file.

3.  Restart the node’s Mule server.

> [!IMPORTANT] Failure to ensure that the options you apply in the configuration file are valid for
> all cluster nodes can break cluster configuration and disable the cluster.

### Configure Quorum

When managing a _manually configured cluster_ you can now set a minimum quorum of machines required
for the cluster to be operational.

When partitioning a network, clusters are available by default. However, by setting a minimum quorum
size you can configure your cluster to reject updates that don’t pass a minimum threshold.  
This helps you achieve better consistency and protects your cluster in case of an unexpected loss of
one of your nodes (Mule Runtimes in the cluster).

Under normal circumstances, if a node were to die in the cluster, you may still have enough memory
available to store your data, but the amount of threads available to process requests would be
reduced as you now would have less nodes available and the partition threads in the cluster could
quickly become overwhelmed. This could lead to

- Clients left without threads to process their requests.

- The remaining members of the cluster become so overwhelmed with requests that they’re unable to
  respond and are forced out of the cluster on the assumption that they’re dead.

To protect the rest of the cluster in the event of member loss, you can set a minimum quorum size to
stop concurrent updates to your nodes, and throwing a QuorumException whenever the number of active
nodes in the cluster is below your configured value.

> [!IMPORTANT] Ensure you catch QuorumExceptions when configuring a Quorum Size for your cluster,
> and then make any decision as to send an email, stop a process, perform some logging, activate
> retry strategies, etc.

To enable quorum, place in the cluster configurations file
`{MULE_HOME}/.mule/mule-cluster.properties` the `mule.cluster.quorumsize` property, and then define
the minimum number of nodes of the cluster to remain in an operational state.

> [!NOTE] Quorum feature is only valid for components that use Object Store.

### Persist Object Stores

Persistent object stores aren’t shared across a full cluster shutdown unless you configure a
centralized JDBC store. The in-grid copy doesn’t survive stopping every node, even when the object
store `persistent` flag is true.

> [!NOTE] Ensure you set up a centralized JDBC store for the cluster object store persistence.
> Otherwise, shutting down all cluster nodes causes the content of object stores to be lost, no
> matter if the persistent setting is enabled on the object store configuration.

You can persistently store JDBC data in a central system that’s accessible by all cluster nodes when
using Mule runtime engine on-premises.

These relational database systems are supported:

- MySQL 5.5+

- PostgreSQL 9

- Microsoft SQL Server 2014

- Microsoft SQL Server 2019

- Microsoft SQL Server 2022

To enable object store persistence, create a database and define its configuration values in the
`{MULE_HOME}/.mule/mule-cluster.properties` file:

1.  `mule.cluster.jdbcstoreurl`: JDBC URL for connection to the database

2.  `mule.cluster.jdbcstoreusername`: Database username

3.  `mule.cluster.jdbcstorepassword`: Database user password

4.  `mule.cluster.jdbcstoredriver`: JDBC Driver class name

5.  `mule.cluster.jdbcstorequerystrategy`: SQL dialect

    See [Cluster Configuration Parameters](#cluster-config-params) for possible configuration values
    for this parameter.

The database’s tables are created automatically, as this feature creates tables for each different
object store that you want to persist.  
Two tables are created per object store:

- One table stores data

- Another table stores partitions.

#### Recommendations for the Object Store Database

- MuleSoft recommends that you create a dedicated database/schema that will only be used for JDBC
  store.

- The database username needs to have permission to:

  - Create objects in the database (`DDL`), `CREATE` and `DROP` for tables.

  - Access and manage the objects it creates (`DML`), `INSERT`, `UPDATE`, `DELETE`, and `SELECT`.

- Always keep in mind that the data storage needs to be hosted in a centralized DB reachable from
  all nodes. Don’t use more than one database per cluster.  
  Check the [cluster configuration reference for persistency](#persistency-config) for details on
  how to configure these values.

- Don’t share the same database across different clusters. Because clusters aren’t aware of each
  other, sharing a database can lead to data corruption, for example when Mule applications in
  different clusters have the same name. You can reuse the same database when you’re migrating a
  single cluster to a new runtime minor version, but stop all cluster nodes until the migration
  finishes to prevent serialization errors. See
  [Upgrading Clustered Mule Instances](https://docs.mulesoft.com/mule-runtime/latest/mule-upgrade-tool#upgrade_clustered_mule_instances)
  for the upgrade procedure.

- Some relational databases have certain constraints regarding the name length of tables. Use the
  `mule.cluster.jdbcstoretableNametransformerstrategy` property to transform long table names into
  shorter values.  
  Check the [Table Name Transformers](#table-name-transformers) section for more details on how to
  configure this property.

- The persistent object store uses a database connection pool based on the `ComboPooledDataSource`
  Java class. The Mule runtime engine doesn’t set any explicit values for the connection pool
  behavior. The standard configuration uses the default value for each property.  
  For example, the default value for `maxIdleTime` is 0, which means that idle connections never
  expire and aren’t removed from the pool. Idle connections remain connected to the database in an
  idle state.  
  You can configure the connection pool behavior by passing your desired parameter values to the
  runtime, using either of these options:

  - Pass multiple parameters in the command line when starting Mule:

    ```console
    $ $MULE_HOME/bin/mule start \
    -M-Dc3p0.maxIdleTime=<value> \
    -M-Dc3p0.maxIdleTimeExcessConnections=<value>
    ```

    Replace `<value>` with your desired value in milliseconds.

  - Add multiple lines to the `$MULE_HOME/conf/wrapper.conf` file:

    wrapper.java.additional.<n>=-Dc3p0.maxIdleTime=<value>
    wrapper.java.additional.<n>=-Dc3p0.maxIdleTimeExcessConnections=<value>

    Replace `<n>` with the next highest sequential value from the `wrapper.conf` file.

    > [!NOTE] You can find more information about the pool configuration of the
    > `ComboPooledDataSource` Java class in [this article](https://www.mchange.com/projects/c3p0/).

### Monitor the Cluster

You can monitor the events thrown by the cluster members through the
[JMX technology](https://www.oracle.com/java/technologies/javase/javamanagement.html).

The JMX monitoring option is disabled by default. To enable it, add the `mule.cluster.jmxenabled`
property to the `{MULE_HOME}/.mule/mule-cluster.properties` configuration file.

Please note that enabling JMX might cause some performance overheads given that the underlying
structure adds listeners to get the statistics for each individual node.

#### Table Name Transformers

The `mule.cluster.jdbcstoretableNametransformerstrategy` property enables you to define a custom
transformer to modify table names.

For example, if you set this property in the `mule-cluster.properties` file, Mule hashes table names
using MD5 and a prefix to identify tables as Mule tables:

```none
mule.cluster.jdbcstoretableNametransformerstrategy=com.mulesoft.mule.runtime.module.cluster.api.persistence.query.MD5TableNameTransformerStrategy
```

Hashing table names guarantees that the length constraint is honored.

You can also create a custom transformer strategy by implementing the
`com.mulesoft.mule.runtime.module.cluster.api.persistence.query.TableNameTransformerStrategy`
interface, and then configure your custom transformer strategy in the
`mule.cluster.jdbcstoretableNametransformerstrategy` property.

### Listen for Cluster Membership Changes

The membership listener allows you to get notifications whenever:

1.  A new member is added to the cluster

2.  An existing member leaves the cluster

When one of these events is triggered, the membership listener outputs the addresses of the members
that joined or left respectively.

## Set mule-cluster.properties Parameters

This table lists the parameters of the `mule-cluster.properties` file.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Property Name</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><div><div><p><code>mule.clusterId</code></p></div></div></td><td><div><div><p>Unique identifier for the cluster. It can be any alphanumeric string.</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><code>mule.clusterNodeId</code></p></div></div></td><td><div><div><p>Unique ID of the node within the cluster. It can be any integer between 1 and the number of nodes in the cluster.</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><code>mule.clusterSize</code></p></div></div></td><td><div><div><p>The number of nodes that belong to the cluster.</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.networkinterfaces</code></p></div></div></td><td><div><div><p>Comma-separated list of interfaces to use by Hazelcast. Wildcards are supported, as shown below.</p></div><div><div><pre>192.168.1.*,192.168.100.25</pre></div></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.nodes</code></p></div></div></td><td><div><div><p>The nodes that belong to the cluster, in the form <code>&lt;host:port&gt;</code>, for example, <code>172.16.9.24:9000</code>. Specifying just one IP address enables the server to join the cluster.</p></div><div><p>The port number is optional; if not set, the default is 5701. To include more than one host, create a comma-separated list.</p></div><div><p>This option configures the cluster with the specified fixed IP addresses. Use this option if you aren’t relying on multicast for cluster node discovery. If using this option, set <code>mule.cluster.multicastenabled</code> to <code>false</code>, otherwise an exception is thrown when you start the cluster. (see next item in this table).<br></p></div><div><p>Examples:</p></div><div><p>Two nodes listening on port 9000:</p></div><div><div><pre>172.16.9.24:9000,172.16.9.51:9000</pre></div></div><div><p>Two nodes listening on port 5701:</p></div><div><div><pre>192.168.1.19,192.168.1.20</pre></div></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.quorumsize</code></p></div></div></td><td><div><div><p>Enables you to define the minimum number of machines required in a cluster to remain in an operational state.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.multicastenabled</code></p></div></div></td><td><div><div><p><strong>(Boolean)</strong> Enable/disable multicast. Set to <code>false</code> if using fixed IP addresses for cluster node discovery (see option <code>mule.cluster.nodes</code> above).<br>If set to <code>true</code>, don’t set IP addresses in <code>mule.cluster.nodes</code>.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.multicastgroup</code></p></div></div></td><td><div><div><p>Multicast group IP address to use.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.multicastport</code></p></div></div></td><td><div><div><p>Multicast port number to use.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><a id="persistency-config"></a><code>mule.cluster.jdbcstoreurl</code></p></div></div></td><td><div><div><p>The JDBC URL for connection to the database</p></div></div></td><td><div><div><p>Required only when storing persistent data.</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.jdbcstoreusername</code></p></div></div></td><td><div><div><p>Database username</p></div></div></td><td><div><div><p>Required only when storing persistent data.</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.jdbcstorepassword</code></p></div></div></td><td><div><div><p>Database user password</p></div></div></td><td><div><div><p>Required only when storing persistent data.</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.jdbcstoredriver</code></p></div></div></td><td><div><div><p>JDBC Driver class name</p></div></div></td><td><div><div><p>Required only when storing persistent data.</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.jdbcstorequerystrategy</code></p></div></div></td><td><div><div><p>SQL dialect for accessing the stored object data. This property can take three different values: <code>mssql</code>, <code>mysql</code> and <code>postgresql</code>.</p></div></div></td><td><div><div><p>Required only when storing persistent data.</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.jmxenabled</code></p></div></div></td><td><div><div><p><strong>(Boolean)</strong> Enable/disable monitoring</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>mule.cluster.listenersenabled</code></p></div></div></td><td><div><div><p><strong>(Boolean)</strong> Enable/disable membership listener. Set to <code>true</code> if you want your nodes to get notified when a member enters or leaves the cluster.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr></tbody></table>

## Troubleshoot Common Error Messages

### `Invalid cluster configuration: Node failed to start`

The manual cluster file is invalid or disagrees with other nodes. `mule.clusterId` and
`mule.clusterNodeId` must be present. Unicast (`mule.cluster.nodes`) requires
`mule.cluster.multicastenabled=false`. Multicast isn’t available on Amazon Web Services; use unicast
there.

### `NoDataMemberInClusterException`

The cluster has no Hazelcast data member for the requested partition. Check quorum
(`mule.cluster.quorumsize`) and that enough nodes are running.

## See Also

- [On-Premises Runtimes Overview](https://docs.mulesoft.com/on-premises/latest/)

- [Cluster On-Premises Mule Runtime Instances](https://docs.mulesoft.com/on-premises/latest/choosing-the-right-clustering-topology)

- [On-Premises Mule Runtime High Availability Cluster Overview](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters)

- [High Availability and Disaster Recovery for On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/on-premises-hadr)

- [Start and Stop On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb)

- [Install an Enterprise License on On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/installing-an-enterprise-license)

- [Clusters](https://docs.mulesoft.com/runtime-manager/cluster-about)
