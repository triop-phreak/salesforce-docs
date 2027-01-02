---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f1b49e737826299c723deea3fffa8c646f810eb764119ca8ff46d2496c33866
title: Redis Shared Storage Models
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-architecture-shared-storage.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-architecture-shared-storage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 29ce325cf07608456281e0e5f1fdbe6a4f49c46be24911929d3bb1f7e55af53f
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

# Redis Shared Storage Models

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When configuring shared storage, MuleSoft recommends placing the Redis shared storage service as
close to Omni Gateway as possible.

If the Redis shared storage service is available locally in the same cluster or the same Virtual
Private Cloud (VPC), a mutual authentication Transport Layer Security (mTLS) connection is not
required to communicate with the shared storage.

To configure the connection between Omni Gateway and the Redis shared storage service, see:

- [Configure Redis Shared Storage in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-shared-storage-config)

- [Configure Redis Shared Storage in Local Mode](https://docs.mulesoft.com/gateway/latest/local-shared-storage-config)

The following diagrams use Kubernetes terminology, but you can extend the architecture to other
technology stacks that have the appropriate network controls applied.

You can place the Redis shared storage within the same Kubernetes cluster as Omni Gateway or
instantiated within the same VPC as Omni Gateway:

## Redis Shared Storage in the Same Cluster

![The Redis shared storage is in the same cluster as the Omni Gateway replicas](/mulesoft/current/en-us/gateway/latest/_images/redis-same-cluster.png)

## Redis Shared Storage in the Same VPC

![The Redis shared storage is in the same VPC as the Omni Gateway replicas but is not in the same cluster](/mulesoft/current/en-us/gateway/latest/_images/redis-same-vpc.png)

## See Also

- [Configure Redis Shared Storage in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-shared-storage-config)

- [Configure Redis Shared Storage in Local Mode](https://docs.mulesoft.com/gateway/latest/local-shared-storage-config)

- [Configuring Omni Gateway Configuration Caching in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-replica-caching)
