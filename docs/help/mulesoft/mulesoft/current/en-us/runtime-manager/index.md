---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d83acf0cd09d61e87114eedb395860699c93fe68b8e46a44f762037b341bc2b1
title: Anypoint Runtime Manager
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/index.md
canonical_url: https://docs.mulesoft.com/runtime-manager/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6d01f19b80ea5ab759792bc12bd6fb7048b0b2f6f30435e28af2b5e0424a6e6
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
keywords: cloudhub, cloud, saas, applications, servers, clusters, sdg, runtime manager, arm
---

# Anypoint Runtime Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

Anypoint Runtime Manager is the interface to [Anypoint Platform](https://anypoint.mulesoft.com) that
provides a unified view of your applications, servers, and APIs.

With Runtime Manager, you can deploy, manage, and monitor your Mule applications in a sandbox,
staging, or production environment from one central location, whether your apps are deployed in the
cloud or on-premises.

You can use Runtime Manager in these scenarios:

CloudHub

MuleSoft hosts your app deployments in CloudHub and you use the
[Anypoint Platform](https://anypoint.mulesoft.com) Runtime Manager cloud console to manage them.

CloudHub is a complete integration platform as a service (iPaaS) that automatically meets all of
your server needs without requiring any configuration or customization, including object store
infrastructure, monitoring, troubleshooting, and scheduling.

For applications deployed to CloudHub, you can use Insight for analytics and monitoring.

Hybrid

Your on-premises Mule servers host your app deployments and you use the
[Anypoint Platform](https://anypoint.mulesoft.com) Runtime Manager cloud console to manage them.

For applications that you deploy on-premises, you can send data to third-party analytics
applications.

If you are using MuleSoft Government Cloud, you can deploy Mule runtime engine to a private cloud or
on-premises environment and manage your app deployments using your MuleSoft Government Cloud control
plane. Refer to [Standalone Mule Support](https://docs.mulesoft.com/gov-cloud/gov-cloud-standalone) for MuleSoft Government
Cloud requirements.

Anypoint Platform Private Cloud Edition

Your local Mule servers host your app deployments and you use the on-premises Runtime Manager
instance included with Anypoint Platform PCE to manage them.

If you are using the on-premises Runtime Manager, you can deploy anywhere _except_ CloudHub.

For applications deployed to your private cloud servers, you can send data to third-party analytics
applications.

Anypoint Runtime Fabric

Your locally hosted Runtime Fabric instance hosts your app deployments and you use the
[Anypoint Platform](https://anypoint.mulesoft.com) Runtime Manager cloud console to manage them.

> [!NOTE] When you run an app in Anypoint Studio, the app deploys to an embedded test server in
> Studio. Because this server is not meant for production deployment and uptime restrictions apply,
> deploy your Mule app using one of the deployment options supported by Runtime Manager.

## See Also

- [CloudHub](https://docs.mulesoft.com/cloudhub/)

- [Anypoint Platform Private Cloud Edition](https://docs.mulesoft.com/private-cloud/latest/)

- [Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)

- [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)

- [Deploy to Your Servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers)

- [Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies)

- [Insight](https://docs.mulesoft.com/runtime-manager/insight)

- [Export Data to External Analytics Tools](https://docs.mulesoft.com/runtime-manager/sending-data-from-arm-to-external-analytics-software)
