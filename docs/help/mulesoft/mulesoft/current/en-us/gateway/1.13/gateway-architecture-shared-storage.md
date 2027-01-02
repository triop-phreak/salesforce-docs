---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7cfdb2bec71d00f558b2ce17b68653133da3c112472ddee834df01e8ff6fb90f
title: Redis Shared Storage Models
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/gateway-architecture-shared-storage.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/gateway-architecture-shared-storage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0374e5c0b3d1d7bd0f67b2bb578835ccf83e97dbc73293edc46d8830a7b6a937
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.13"
latest: false
---
---
product: Omni Gateway
version: 1.13
---

# Redis Shared Storage Models

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When configuring shared storage, MuleSoft recommends placing the Redis shared storage service as
close to Omni Gateway as possible.

If the Redis shared storage service is available locally in the same cluster or the same Virtual
Private Cloud (VPC), a mutual authentication Transport Layer Security (mTLS) connection is not
required to communicate with the shared storage.

To configure the connection between Omni Gateway and the Redis shared storage service, see:

- [Configure Redis Shared Storage in Connected Mode](https://docs.mulesoft.com/gateway/1.13/conn-shared-storage-config)

- [Configure Redis Shared Storage in Local Mode](https://docs.mulesoft.com/gateway/1.13/local-shared-storage-config)

The following diagrams use Kubernetes terminology, but you can extend the architecture to other
technology stacks that have the appropriate network controls applied.

You can place the Redis shared storage within the same Kubernetes cluster as Omni Gateway or
instantiated within the same VPC as Omni Gateway:

## Redis Shared Storage in the Same Cluster

![The Redis shared storage is in the same cluster as the Omni Gateway replicas](/mulesoft/current/en-us/gateway/1.13/_images/redis-same-cluster.png)

## Redis Shared Storage in the Same VPC

![The Redis shared storage is in the same VPC as the Omni Gateway replicas but is not in the same cluster](/mulesoft/current/en-us/gateway/1.13/_images/redis-same-vpc.png)

## See Also

- [Configure Redis Shared Storage in Connected Mode](https://docs.mulesoft.com/gateway/1.13/conn-shared-storage-config)

- [Configure Redis Shared Storage in Local Mode](https://docs.mulesoft.com/gateway/1.13/local-shared-storage-config)

- [Configuring Omni Gateway Configuration Caching in Connected Mode](https://docs.mulesoft.com/gateway/1.13/conn-replica-caching)
