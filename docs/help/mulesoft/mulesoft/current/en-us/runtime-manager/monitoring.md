---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 56a0a02e369b45b1579b3434eb87220e66f5d3c357b8d303f34254d6d3840e12
title: Monitor Applications and Servers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/monitoring.md
canonical_url: https://docs.mulesoft.com/runtime-manager/monitoring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9b8e9c51e6ee677de945876140bcc6cec64623b4f1d4445667d1b9922e8601cb
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Monitor Applications and Servers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

After you deploy your application, use the monitoring dashboards in Runtime Manager to monitor the
application’s performance. If you deployed the application to an on-premises server, you can also
monitor the server.

Depending on the [deployment option](https://docs.mulesoft.com/runtime-manager/deployment-strategies) you use, different monitoring resources
are available, including alerts, dashboards, notifications, and flow metrics.

> [!NOTE] For CloudHub 2.0 deployments, the Runtime Manager monitoring feature is available for
> applications only. For more information, see
> [Monitoring Apps Deployed to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-monitor-apps).

## Monitoring Servers

On applications that are deployed on-premises, use the following tools to get information about the
servers.

- [Alerts](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager#conditions-on-mule-servers)
  [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments)
  [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments)

  Send e-mail alerts whenever key events occur. A history of when these alerts were triggered can
  also be accessed.

- [Monitoring Dashboards](https://docs.mulesoft.com/runtime-manager/monitoring-dashboards#the-dashboard-for-a-server)
  [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments)
  [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments)
  [![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments)
  [![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-rtf-active.png "Runtime Fabric")](deployment-strategies#anypoint-runtime-fabric-deployments)

  See the evolution of key performance metrics related to service usage and available processing
  power

  > [!IMPORTANT] To use Runtime Manager monitoring dashboards when running Mule on Windows, the Mule
  > service must be started by a user that belongs to the **Performance Log Users** group.

## See Also

- [Monitoring Dashboards](https://docs.mulesoft.com/runtime-manager/monitoring-dashboards)

- [Start and Stop Mule](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb#starting-mule-as-a-windows-service)

- [Configure Alerts](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager)

- [Notifications on Runtime Manager](https://docs.mulesoft.com/cloudhub/notifications-on-runtime-manager)

- [Custom Application Alerts and Notifications](https://docs.mulesoft.com/cloudhub/custom-application-alerts)

- [Flow Metrics](https://docs.mulesoft.com/runtime-manager/flow-metrics)

- [Manage Deployed Applications](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications)

- [Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies)

- [Insight](https://docs.mulesoft.com/runtime-manager/insight)
