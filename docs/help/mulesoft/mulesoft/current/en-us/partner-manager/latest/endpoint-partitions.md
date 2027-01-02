---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94d01535ae5b81f7d13d23b0aeee607fe531daaff5b99f8084feb8e6a94ffde6
title: Endpoint Partitions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/endpoint-partitions.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/endpoint-partitions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ecf9efd247b48b7e9287acc7c342bc2c147a533b630b40c2272e1d57533569fa
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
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
[Deploying AS2, HTTP, and HTTPS Receive Endpoints](https://docs.mulesoft.com/partner-manager/latest/deploying-receive-endpoints).

## Limits

- Each partition supports up to 500 endpoint configurations.

- Each environment supports up to 50 partitions.

## Capacity Planning

Each custom partition consumes its own vCore, memory, and replica or worker allocation. This
allocation is in addition to the Document Processing Service, the API Replication Service, and the
default shared endpoint applications. Before you deploy message flows that use custom partitions,
verify that your deployment target has enough unallocated capacity for all planned partitions.

For more information about sizing, see:

- [Capacity Planning for CloudHub 1.0](https://docs.mulesoft.com/partner-manager/latest/cloudhub-deployment-settings#capacity-planning)

- [Capacity Planning for CloudHub 2.0](https://docs.mulesoft.com/partner-manager/latest/cloudhub2-deployment-settings#capacity-planning)

- [Capacity Planning for Runtime Fabric](https://docs.mulesoft.com/partner-manager/latest/rtf-deployment-settings#capacity-planning)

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

1.  [Create](https://docs.mulesoft.com/partner-manager/latest/create-endpoint) or [modify](https://docs.mulesoft.com/partner-manager/latest/modify-endpoints) an endpoint that uses a
    [supported protocol](#supported-protocols).

2.  In the **Partition** field, select `default` to assign the endpoint to the shared environment
    runtime application, or select a custom partition, for example, `Critical-SFTP-Outbound`, to
    assign the endpoint to the isolated runtime application for that partition.

3.  Click **Save**.

4.  Deploy the message flows that use the endpoint. For more information, see
    [Deploying and Testing Message Flows](https://docs.mulesoft.com/partner-manager/latest/deploy-message-flows).

## See Also

- [Endpoints](https://docs.mulesoft.com/partner-manager/latest/endpoints)

- [Creating Endpoints](https://docs.mulesoft.com/partner-manager/latest/create-endpoint)

- [Deploying Partner Manager Runtime Apps](https://docs.mulesoft.com/partner-manager/latest/deploy-partner-manager)

- [Partner Manager Deployment Architecture](https://docs.mulesoft.com/partner-manager/latest/partner-manager-architecture)
