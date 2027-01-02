---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fe8b4febc68ace003affb5a0c4cc849eb017b735b53c402f347297be210071b8
title: Allocating Resources for Application Deployment on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/deploy-resource-allocation-self-managed.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/deploy-resource-allocation-self-managed
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72cb6ef5f02ec452941205c4f03efdfb984ca859c503e4c0d1cc6c10946a64aa
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Allocating Resources for Application Deployment on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before deploying a Mule application to Anypoint Runtime Fabric, determine the correct number of
resources to allocate. Determining resource allocation is also important when configuring the
internal load balancers on Anypoint Runtime Fabrics.

When a Mule application is deployed to Runtime Fabric, the application is deployed with its own Mule
runtime engine (Mule). The number of replicas, or instances of that application and runtime, are
also specified. The resources available for each replica are determined by the values you set when
deploying an application.

The following performance information is based on clusters with controller nodes using custom Intel
Xeon E5-2676 v3 Haswell processors. The processors run at a base clock rate of 2.4 GHz and can go as
high as 3.0 GHz with Intel Turbo Boost. The load generator was hosted on a separate cluster in the
same region.

You can allocate the following resources when deploying an application:

- vCPU cores

  - `Reserved vCPU`

    The amount of vCPU guaranteed to the application and reserved for its use.

  - `vCPU Limit`

    The maximum amount of vCPU the application can use (the level to which it can burst). This is
    shared CPU on the worker node.

- Memory

Review [MuleSoft licensing requirements](https://docs.mulesoft.com/runtime-fabric/latest/limitations-self#license-compliance) for applications
deployed on Runtime Fabric instances.

## vCPU Allocation

When the `Reserved vCPU` and `vCPU Limit` are equal, the CPU on the worker node is allocated in a
guaranteed model. The container always has the specified amount of CPU available. The vCPU is
reserved for each replica of the application and is guaranteed regardless of what else is running on
Runtime Fabric.

Guaranteed CPU allocation allows applications to perform consistently by ensuring there is no CPU
contention between other applications. It guarantees performance in all cases.

When the value of `vCPU Limit` is set higher than the value of `Reserved vCPU`, the application can
burst up to the either the vCPU limit value or the amount of unreserved vCPU on the worker node,
whichever is less.

When estimating the CPU and memory required for worker nodes, each application replica includes an
Anypoint Monitoring sidecar container that streams application metrics to the control plane. The
resource allocation for this container varies depending on enabled features such as Anypoint
Monitoring logging and tracing. As a baseline, plan for at least 0.05 vCPU cores and 50 Mi of memory
per replica, though actual usage can be higher when additional monitoring features are enabled.

## CPU Bursting

When using CPU bursting, you must consider the following factors:

- Minimum reserved vCPU: 0.02 vCPU.

- Minimum vCPU limit: 0.07 vCPU.

  Resource intensive applications might require additional CPU capacity. If an application
  deployment fails using the minimum vCPU limit, increase the vCPU limit and redeploy the
  application.

- The CPU limit is upper-bounded by the CPU cores provided on the worker nodes.

- The maximum recommended utilization per CPU core is 20 - 25 simple applications and API gateways.
  More complex applications with higher usage may need more capacity.

- Runtime Fabric runs a small number of services on worker nodes. These services consume between 0.3
  and 0.5 vCPU, depending on whether log forwarding is enabled for Anypoint Monitoring.

- Each application replica includes an Anypoint Monitoring sidecar container that streams
  application metrics to the control plane and can’t be disabled. The CPU and memory reserved for
  this container vary depending on the monitoring features enabled for the application (such as
  tracing). As a baseline, plan for at least 50m CPU and 50Mi memory per replica, though actual
  values can be higher.

- Applications compete for the unallocated CPU remaining on their worker node. As more applications
  are deployed on a worker node, less unallocated CPU is available to share with other applications
  and can result in poor performance. The following strategies can be considered for minimizing CPU
  contention with your applications:

  - Deploy nightly batch applications with other applications that have peak load during the day.

  - Deploy multiple replicas of an application so that they are distributed across worker nodes to
    maximize the surface area for unallocated CPU.

    Regardless of what approach is chosen, make sure you run tests to validate performance.

## Memory Allocation

The minimum values for the amount of memory allocated to each replica of a Mule application or API
gateway is:

- 0.7 GiB memory for Mule 4

When Anypoint Monitoring is enabled, memory is reserved for the Anypoint Monitoring sidecar
container on each application replica. The actual memory allocation varies depending on enabled
monitoring features such as tracing. Plan for a baseline of at least 50Mi per replica, with higher
allocations when additional features are active.

## Calculating Memory Allocation on CloudHub and Runtime Fabric

Anypoint Platform allocates native and heap memory for a deployed application. Heap memory is the
portion of the total memory that is made available to the Mule runtime and the application. Heap
memory is used for tasks like handling payload. Anypoint Platform allocates native memory for
deployed applications through the JVM, taking into account the standard practices of Java memory
management.

Both CloudHub and Anypoint Runtime Fabric allocate both types of memory. However, they differ in how
the memory allocation of each memory type is calculated.

- Runtime Fabric lists the total memory available for an application.  
  The available heap memory is approximately half of the total memory allocated to an application.

- CloudHub describes minimum memory requirements in terms of the heap memory available to an
  application.

## Application Startup Times

The startup time for a Mule application is correlated to the total number of vCPU cores the
application has access to. The following lists approximate startup times for a simple Mule proxy
application performing processing on a payload:

<table><colgroup><col> <col></colgroup><thead><tr><th>vCPU Cores</th><th>Approximate Startup Time</th></tr></thead><tbody><tr><td><div><div><p><code>1.00</code></p></div></div></td><td><div><div><p>Less than 1 minute</p></div></div></td></tr><tr><td><div><div><p><code>0.50</code></p></div></div></td><td><div><div><p>Under 2 minutes</p></div></div></td></tr><tr><td><div><div><p><code>0.10</code></p></div></div></td><td><div><div><p>6 to 8 minutes</p></div></div></td></tr><tr><td><div><div><p><code>0.07</code></p></div></div></td><td><div><div><p>10 to 14 minutes</p></div></div></td></tr></tbody></table>

## Application Performance

The resources allocated to your Mule application determine the application’s performance. The
following table lists approximate values for throughput based on the total number of vCPU cores
allocated for a single Mule application performing simple processing on a 10-KB payload:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>vCPU Cores</th><th>Concurrent Connections</th><th>Avg Response Time (ms)</th></tr></thead><tbody><tr><td><div><div><p><code>1.00</code></p></div></div></td><td><div><div><p>10</p></div></div></td><td><div><div><p>15</p></div></div></td></tr><tr><td><div><div><p><code>0.50</code></p></div></div></td><td><div><div><p>5</p></div></div></td><td><div><div><p>15</p></div></div></td></tr><tr><td><div><div><p><code>0.10</code></p></div></div></td><td><div><div><p>1</p></div></div></td><td><div><div><p>25</p></div></div></td></tr><tr><td><div><div><p><code>0.07</code></p></div></div></td><td><div><div><p>1</p></div></div></td><td><div><div><p>78</p></div></div></td></tr></tbody></table>

> [!NOTE] Run performance and load testing on your Mule applications to determine the number of
> resources to allocate.

## CPU Requirements for Keys and Certificates

Ensure that you allocate enough CPU resources to support a minmum of 10 PEM/P12 or 8 JKS/JCEKS
certificates. The number of recommended cores are:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Cores</th><th>PEM/P12</th><th>JKS/JCEKS</th></tr></thead><tbody><tr><td><div><div><p>0.25</p></div></div></td><td><div><div><p>8</p></div></div></td><td><div><div><p>2</p></div></div></td></tr><tr><td><div><div><p>0.5</p></div></div></td><td><div><div><p>10</p></div></div></td><td><div><div><p>4</p></div></div></td></tr><tr><td><div><div><p>0.75</p></div></div></td><td><div><div><p>10</p></div></div></td><td><div><div><p>6</p></div></div></td></tr><tr><td><div><div><p>&lt;= 1</p></div></div></td><td><div><div><p>10</p></div></div></td><td><div><div><p>8</p></div></div></td></tr></tbody></table>

## Key Types

RSA keys are the most common type of keys. RSA keys of 2K length offer the best compromise between
security and performance.

> [!NOTE] RSA keys larger than 2K protect against brute force cracking and are appropriate for
> certificates that have expirations of many years. However, whenever key length is doubled, for
> example, from 2k to 4k, performance is reduced by a factor greater than 6.

ECDSA keys are also supported. In most cases, ECDSA doubles the performance of a 2K RSA key.
Supported curves are:

- secp521r1 (P-521)

- secp384r1 (P-384)

- secp256r1 (also known as prime256v1 (P-256))

## See Also

- [Deploy a Mule Application to a Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-runtime-fabric)

- [View Runtime Fabric Health Details](https://docs.mulesoft.com/runtime-fabric/latest/view-health)
