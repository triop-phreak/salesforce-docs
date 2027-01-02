---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da805461372cfbb4bcf98574b9d7dc4f587a8cb4eb5b7b415bd55443aa7d32b4
title: Anypoint Platform Pricing
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/usage-home/pricing.md
canonical_url: https://docs.mulesoft.com/usage-home/pricing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20dda8a9393ee45ad1aba059afe962c04dcb365ef76cfee2076edf30ea6eb62a
description: MuleSoft Documentation Site
products:
  - Usage Reports
latest: true
---
---
product: Usage Reports
keywords: anypoint platform pricing, metrics definitions, global resource pool limits, cloudhub 2.0, application deployment, access management entitlements, mulesoft pricing
---

# Anypoint Platform Pricing

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Usage Reports page supports pricing packages for
[integration](https://www.mulesoft.com/anypoint-pricing). When your organization opts in to a
usage-based pricing plan, such as the Anypoint Integration Advanced package, you must redeploy your
apps. After redeploying your apps, your usage reports are shown.

For CloudHub and CloudHub 2.0, apps are automatically redeployed during the monthly runtime patch
update cycle. For more information, see
[CloudHub Runtime Continuous Updates](https://docs.mulesoft.com/cloudhub/cloudhub-app-runtime-version-updates) and
[CloudHub 2.0 Operating System Patch Updates](https://docs.mulesoft.com/cloudhub-2/ch2-patch-updates).

For Runtime Fabric, you must manually redeploy apps to remain in compliance with your Anypoint
Platform contract.

## Metrics Definitions

Usage-based pricing packages and their usage reports are based on your organization’s use of
allotted Mule components.

To understand the technical aspects of metering and pricing concepts within Anypoint Platform, see
[Usage-Based Pricing: Usage and Rates](https://docs.mulesoft.com/usage-home/usage-metrics) documentation.

## Global Resource Pool Limits

Root organizations provisioned with usage-based pricing receive a shared global pool of CPU and
memory resources for CloudHub and CloudHub 2.0 deployments across all business groups and
environments in the organization. This pool of resources is large enough to consume all the
purchased flows and messages without interruption.

If an organization runs out of resources, actions that consume more resources, such as deploying new
applications or starting stopped applications are blocked until sufficient resources are available.
You can free up resources by stopping or deleting unused applications, or reducing the replica size
or resources that an existing application consumes.

When your organization approaches the resource limit on the Applications List UI, Application
Deployment UI, and Manage Application UI, you receive a warning. To avoid reaching limits, allocate
only the needed resources by using granular replica sizes in CloudHub and CloudHub 2.0.

Contact Support if you require an exception when you reach the resource limit.

> [!NOTE] This limit doesn’t impact applications configured with
> [Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling).
> You can continue to deploy applications if Horizontal Pod Autoscaling is enabled even if you reach
> the global resource limits.

## CloudHub 2.0 Application Deployment

For organizations provisioned with a usage-based pricing package, CloudHub 2.0 uses replica sizing
for application deployment. You can choose replica sizes based on the application profile or size
and display the equivalent in terms of legacy vCores. Replica sizes with the suffix `.mem` are
memory-intensive options with the same compute.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Offering</th><th>Equivalent vCore Size</th><th>Total Memory</th><th>Heap Memory</th><th>Storage</th></tr></thead><tbody><tr><td><div><div><p>mule.nano</p></div></div></td><td><div><div><p>0.05</p></div></div></td><td><div><div><p>1 GB</p></div></div></td><td><div><div><p>0.5 GB</p></div></div></td><td><div><div><p>8 GB</p></div></div></td></tr><tr><td><div><div><p>mule.micro</p></div></div></td><td><div><div><p>0.1</p></div></div></td><td><div><div><p>1 GB</p></div></div></td><td><div><div><p>0.5 GB</p></div></div></td><td><div><div><p>8 GB</p></div></div></td></tr><tr><td><div><div><p>mule.micro.mem</p></div></div></td><td><div><div><p>0.1</p></div></div></td><td><div><div><p>2 GB</p></div></div></td><td><div><div><p>1 GB</p></div></div></td><td><div><div><p>8 GB</p></div></div></td></tr><tr><td><div><div><p>mule.small</p></div></div></td><td><div><div><p>0.2</p></div></div></td><td><div><div><p>2 GB</p></div></div></td><td><div><div><p>1 GB</p></div></div></td><td><div><div><p>8 GB</p></div></div></td></tr><tr><td><div><div><p>mule.medium</p></div></div></td><td><div><div><p>0.5</p></div></div></td><td><div><div><p>3 GB</p></div></div></td><td><div><div><p>1.5 GB</p></div></div></td><td><div><div><p>10 GB</p></div></div></td></tr><tr><td><div><div><p>mule.medium.mem</p></div></div></td><td><div><div><p>0.5</p></div></div></td><td><div><div><p>5 GB</p></div></div></td><td><div><div><p>2.5 GB</p></div></div></td><td><div><div><p>10 GB</p></div></div></td></tr><tr><td><div><div><p>mule.large</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div><div><p>4 GB</p></div></div></td><td><div><div><p>2 GB</p></div></div></td><td><div><div><p>12 GB</p></div></div></td></tr><tr><td><div><div><p>mule.large.mem</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div><div><p>8 GB</p></div></div></td><td><div><div><p>4 GB</p></div></div></td><td><div><div><p>12 GB</p></div></div></td></tr><tr><td><div><div><p>mule.xlarge</p></div></div></td><td><div><div><p>2</p></div></div></td><td><div><div><p>7 GB</p></div></div></td><td><div><div><p>3.5 GB</p></div></div></td><td><div><div><p>20 GB</p></div></div></td></tr><tr><td><div><div><p>mule.xlarge.mem</p></div></div></td><td><div><div><p>2</p></div></div></td><td><div><div><p>12 GB</p></div></div></td><td><div><div><p>6 GB</p></div></div></td><td><div><div><p>20 GB</p></div></div></td></tr><tr><td><div><div><p>mule.2xlarge</p></div></div></td><td><div><div><p>4</p></div></div></td><td><div><div><p>15 GB</p></div></div></td><td><div><div><p>7.5 GB</p></div></div></td><td><div><div><p>20 GB</p></div></div></td></tr></tbody></table>

During the monthly patching cycle, your applications automatically migrate to an equivalent replica
size.

## Access Management Entitlements

Accounts provisioned with a usage-based pricing package show flows, messages, and throughput
entitlements in Access Management instead of vCores. These entitlements are available only at the
root organization level. Because vCores are no longer the purchased entity, they can no longer be
tracked or allocated among business groups. To view your monthly usage of flows, messages, and
throughput, [access usage reports](https://docs.mulesoft.com/usage-home/usage-reports#access-usage-reports) in the Access Management UI.

## See Also

- [Usage Reports](https://docs.mulesoft.com/usage-home/usage-reports)
