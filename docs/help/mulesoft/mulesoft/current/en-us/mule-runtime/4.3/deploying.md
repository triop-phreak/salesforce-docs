---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4274f2ddd34a02355910f680f30ef2d05895ac5f0f21c37a9098e2d8b6302fdd
title: Deploy Mule Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/deploying.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/deploying
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d29b3f79ca5cbb9c5b650b82988dd9d3acbfe4abaf61fd98dc73d2f329839655
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
keywords: deploy, deploying, cloudhub, on premises, on premise
---

# Deploy Mule Applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

All Mule applications are deployed to a Mule runtime engine instance. MuleSoft supports three
different deployment targets: CloudHub, Anypoint Runtime Fabric, and on-premises Mule instances.

When you deploy applications to CloudHub or to Anypoint Runtime Fabric, these services take care of
the Mule runtime engine instances needed to run applications.

If you deploy applications on-premises, the installation of Mule runtime engine is required.  
See [On-Premises Deployment Model](https://docs.mulesoft.com/on-premises/latest/mule-deployment-model) for more
information about characteristics specific to on-premises deployments.

In addition, the tools available to deploy applications to each of the deployment targets differ:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Deployment Target</th><th>Available Deployment Tools</th><th>Mule Runtime Engine Installation</th></tr></thead><tbody><tr><td><div><div><p>CloudHub</p></div></div></td><td><div><div><ul><li><p>Anypoint Studio</p></li><li><p>Anypoint Runtime Manager</p></li><li><p>Anypoint Platform CLI</p></li><li><p>Mule Maven plugin</p></li></ul></div></div></td><td><div><div><ul><li><p>No installation of Mule runtime engine is required, because CloudHub workers start Mule instances as part of the deployment process.</p></li></ul></div></div></td></tr><tr><td><div><div><p>Anypoint Runtime Fabric</p></div></div></td><td><div><div><ul><li><p>Anypoint Runtime Manager</p></li><li><p>Runtime Manager in Anypoint Platform Private Cloud Edition</p></li><li><p>Mule Maven plugin</p></li></ul></div></div></td><td><div><div><ul><li><p>No installation of Mule runtime engine is required, because Anypoint Runtime Fabric internally starts Mule instances as part of the deployment process.</p></li><li><p>Installation of Anypoint Runtime Fabric in your desired infrastructure is required</p></li></ul></div></div></td></tr><tr><td><div><div><p>On-premises</p></div></div></td><td><div><div><ul><li><p>Anypoint Studio</p></li><li><p>Anypoint Runtime Manager</p></li><li><p>Runtime Manager in Anypoint Platform Private Cloud Edition</p></li><li><p>Anypoint Platform CLI</p></li><li><p>Mule Maven plugin</p></li></ul></div></div></td><td><div><div><ul><li><p>Installation of Mule runtime engine in your desired infrastructure is required.</p></li><li><p>You are responsible for the installation and configuration of your Mule instances.</p></li></ul></div></div></td></tr></tbody></table>

> [!NOTE] After End of Extended Support for Mule runtime 4.3, Mule applications deployed to CloudHub
> or CloudHub 2.0 environments are stopped.

## See Also

- [CloudHub](https://docs.mulesoft.com/cloudhub/)

- [Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)

- [Anypoint Runtime Manager](https://docs.mulesoft.com/runtime-manager/)

- [Anypoint Platform Private Cloud Edition](https://docs.mulesoft.com/private-cloud/latest/)

- [Shared Resources](https://docs.mulesoft.com/mule-runtime/4.3/shared-resources)

- [Mule High Availability Clusters](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters)
