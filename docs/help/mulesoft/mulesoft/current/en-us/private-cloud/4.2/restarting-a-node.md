---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c4a11373b0e749e16bcedf44cb472effb105e0f773328f73d267ac7c15dea981
title: Updating Nodes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.2/restarting-a-node.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.2/restarting-a-node
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7900b560f78b4d71ad9faf91ce986ff797f2a8f53b329e8ee7503facf1aede14
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.2
---

# Updating Nodes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Where possible, we changed noninclusive terms to align with our company value of Equality.
> We maintained certain terms to avoid any effect on customer implementations.

## Before You Begin

- Set up and test the backup procedure on all clusters.

- Perform a backup before attempting node maintenance to preserve data in the event of a failure.

## Update Nodes for Clusters

See the following topics for details on each provider:

- [Rancher Kubernetes Engine (RKE2) OS Upgrade Process](https://support.scc.suse.com/s/redirect?language=en_US&id=000021301)

- OpenShift: Starting with version 4.16, the Machine Config Operator manages the node’s OS updates
  as part of the cluster update process. For more on node updates and the Machine Config Operator,
  see:

  - [Openshift Updates](https://docs.openshift.com/en/container-platform/4.16/updating/understanding_updates/intro-to-updates.html)

  - [Openshift Update Service](https://docs.openshift.com/en/container-platform/4.16/updating/understanding_updates/intro-to-updates.html#update-service-about_understanding-openshift-updates)

  - [Machine Config Operator Functionality](https://docs.openshift.com/en/container-platform/4.16/updating/understanding_updates/how-updates-work.html)

## See Also

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.2/operating-about)
