---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5a9cef81170f815ffe3b644d677ba3351929b7be8a658b1e87846f7b19d35283
title: Updating Nodes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/latest/restarting-a-node.md
canonical_url: https://docs.mulesoft.com/private-cloud/latest/restarting-a-node
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5d331aa422b6a5e49ad400744884e5473feed5010ce03adf152b9c9ac9b0d363
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.3"
latest: true
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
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

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/operating-about)
