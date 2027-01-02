---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 61221323b41b2fdd328bec614936c8cd15036a50474ac1b4dad0f6835cab68f2
title: Anypoint DataGraph Hosting Options and Networking
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/datagraph/hosting-options.md
canonical_url: https://docs.mulesoft.com/datagraph/hosting-options
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8ebe8a867d2a23d537cb91a549b8341a8061a77785cce64bef27594df24c4bc8
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
---
product: DataGraph
---

# Anypoint DataGraph Hosting Options and Networking

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint DataGraph supports the following Anypoint Platform hosting options and network
configurations.

## Anypoint Platform Control Plane Hosting Options

Anypoint DataGraph is available for US and EU clouds control plane hosting.

## Anypoint Platform Runtime Plane Hosting Options

Anypoint DataGraph must connect to the destination URL you provide when adding an API to the unified
schema. You don’t need to make any extra configurations on your runtime plane if you meet any of the
following scenarios:

- Your API implementations run on CloudHub.

- Your API implementations run on standalone instances and are connected to an Anypoint Virtual
  Private Cloud (Anypoint VPC).

- Your API implementations run on any runtime plane hosting option and are public.

If your API instances run on standalone instances, are not public, and are not connected to Anypoint
VPC, you must first pair your standalone runtimes to Anypoint VPC. See
[Request Anypoint VPC Connectivity to Your Network](https://docs.mulesoft.com/cloudhub/to-request-vpc-connectivity) for
more information.

## Anypoint DataGraph Architecture and Networking

Anypoint DataGraph is a fully managed service that runs on Anypoint Platform within the default
region of your business group. The following diagram shows the general network architecture for
DataGraph:

![General network architecture for Anypoint DataGraph and Anypoint Platform](/mulesoft/current/en-us/datagraph/_images/datagraph-network-architecture.png)

Consumer requests from the public internet are routed to Anypoint DataGraph through shared or
dedicated load balancers, depending on your CloudHub or Anypoint Virtual Private Cloud (Anypoint
VPC) configuration. DataGraph sends requests to the underlying APIs that make up the unified schema.
Similarly, when you make changes in the Anypoint DataGraph UI, those changes trigger updates of
Anypoint DataGraph in the Runtime Plane.

If you’re unable to use port 8082 on a shared load balancer, you must
[set a new URL for Anypoint DataGraph to use on a CloudHub dedicated load balancer (DLB)](https://docs.mulesoft.com/datagraph/set-dlb).

## Additional Resources

- [Anypoint Platform Hosting Options](https://docs.mulesoft.com/hosting-home/)
