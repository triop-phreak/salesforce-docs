---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Endpoint Partitions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use endpoint partitions to distribute inbound and outbound endpoint configurations across multiple,
independently deployable runtime applications instead of bundling them into a single application.
Use partitions to isolate high-volume partner workloads from standard traffic, prevent high-volume
partners from affecting critical flows, and allocate dedicated compute resources, such as vCores,
memory, and workers or replicas, for each partition.

## How Endpoint Partitions Work

Partner Manager deploys endpoint configurations into modular runtime applications called partitions.
A partition is an independently deployable Mule application scoped to a specific protocol and to the
inbound or outbound direction.

- Default partition

  The protocols and directions that support partitions include a preconfigured `default` partition.
  The default partition deploys as a shared runtime application that polls and dispatches messages
  across multiple configured endpoints. All existing endpoints map to the default partition
  automatically to maintain backward compatibility.

- Custom partitions

  Create custom partitions to isolate partner workloads and to allocate dedicated compute capacity,
  such as replica size and replica count, for each protocol and direction. Each custom partition
  deploys as an independent Mule application.

- Fault and workload isolation

  Because each partition runs as a separate Mule application, traffic surges or connection pool
  exhaustion in one partition don’t affect message processing in other partitions.

## Supported Protocols

Custom partitions support these protocols:

- Inbound: SFTP and FTP

- Outbound: AS2, SFTP, FTP, and HTTP(S)

Inbound AS2 and HTTP(S) receive endpoints always deploy as a separate, dedicated Mule application
for each endpoint configuration and don’t support partitions. For more information, see
[Deploying AS2, HTTP, and HTTPS Receive Endpoints](deploying-receive-endpoints).

## Limits

- Each partition supports up to 500 endpoint configurations.

- Each environment supports up to 50 partitions.

## Capacity Planning

Each custom partition consumes its own vCore, memory, and replica or worker allocation. This
allocation is in addition to the Document Processing Service, the API Replication Service, and the
default shared endpoint applications. Before you deploy message flows that use custom partitions,
verify that your deployment target has enough unallocated capacity for all planned partitions.

For more information about sizing, see:

- [Capacity Planning for CloudHub 1.0](cloudhub-deployment-settings#capacity-planning)

- [Capacity Planning for CloudHub 2.0](cloudhub2-deployment-settings#capacity-planning)

- [Capacity Planning for Runtime Fabric](rtf-deployment-settings#capacity-planning)

## Create a Custom Partition

Before you assign endpoints to a custom partition, define the partition in the global endpoint
settings:

1.  In the Partner Manager sidebar, click your host name, and then click **Global endpoint
    settings**.

2.  Click the direction and protocol for the partition: SFTP or FTP for inbound endpoints, or AS2,
    SFTP, FTP, or HTTP for outbound endpoints.

    > [!NOTE] The HTTP(S) partition setting applies to both HTTP and HTTPS endpoints.

3.  In the settings panel, for example, **Global SFTP settings: Outbound**, select the
    **Partitions** tab.

4.  Click **Add Partition**.

5.  In the **Add Partition** window, configure the partition settings:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>Label Name</p></td><td><p>Unique name for the partition, for example, <code>Suppliers-SFTP-Inbound</code> or <code>Critical-AS2-Outbound</code>.</p></td></tr><tr><td><p>App name suffix</p></td><td><p>Suffix that Partner Manager appends to the name of the endpoint application deployed for the partition in Runtime Manager.</p></td></tr><tr><td><p>Override environment runtime settings</p></td><td><p>When deselected, the partition uses the environment’s runtime settings. When selected, sets the runtime capacity for the partition.</p></td></tr><tr><td><p>Replica Size</p></td><td><p>vCores allocated to each replica of the partition application, for example, <code>0.1 vCores</code>. Available only when <strong>Override environment runtime settings</strong> is selected.</p></td></tr><tr><td><p>Replica Count</p></td><td><p>Number of replicas for the partition application, for example, <code>1</code>. Available only when <strong>Override environment runtime settings</strong> is selected.</p></td></tr></tbody></table>

6.  Click **Save**.

## Assign an Endpoint to a Partition

After you create a partition, assign endpoints to it:

1.  [Create](create-endpoint) or [modify](modify-endpoints) an endpoint that uses a
    [supported protocol](#supported-protocols).

2.  In the **Partition** field, select `default` to assign the endpoint to the shared environment
    runtime application, or select a custom partition, for example, `Critical-SFTP-Outbound`, to
    assign the endpoint to the isolated runtime application for that partition.

3.  Click **Save**.

4.  Deploy the message flows that use the endpoint. For more information, see
    [Deploying and Testing Message Flows](deploy-message-flows).

## See Also

- [Endpoints](endpoints)

- [Creating Endpoints](create-endpoint)

- [Deploying Partner Manager Runtime Apps](deploy-partner-manager)

- [Partner Manager Deployment Architecture](partner-manager-architecture)
