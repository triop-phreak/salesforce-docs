---
product: Runtime Manager
---

# Monitor Applications and Servers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](../_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](../_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](../_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

After you deploy your application, use the monitoring dashboards in Runtime Manager to monitor the
application’s performance. If you deployed the application to an on-premises server, you can also
monitor the server.

Depending on the [deployment option](deployment-strategies) you use, different monitoring resources
are available, including alerts, dashboards, notifications, and flow metrics.

> [!NOTE] For CloudHub 2.0 deployments, the Runtime Manager monitoring feature is available for
> applications only. For more information, see
> [Monitoring Apps Deployed to CloudHub 2.0](../cloudhub-2/ch2-monitor-apps).

## Monitoring Servers

On applications that are deployed on-premises, use the following tools to get information about the
servers.

- [Alerts](alerts-on-runtime-manager#conditions-on-mule-servers)
  [![logo cloud active](_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments)
  [![logo hybrid active](_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments)

  Send e-mail alerts whenever key events occur. A history of when these alerts were triggered can
  also be accessed.

- [Monitoring Dashboards](monitoring-dashboards#the-dashboard-for-a-server)
  [![logo cloud active](_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments)
  [![logo hybrid active](_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments)
  [![logo server active](_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments)
  [![logo rtf active](_images/logo-rtf-active.png "Runtime Fabric")](deployment-strategies#anypoint-runtime-fabric-deployments)

  See the evolution of key performance metrics related to service usage and available processing
  power

  > [!IMPORTANT] To use Runtime Manager monitoring dashboards when running Mule on Windows, the Mule
  > service must be started by a user that belongs to the **Performance Log Users** group.

## See Also

- [Monitoring Dashboards](monitoring-dashboards)

- [Start and Stop Mule](../on-premises/latest/starting-and-stopping-mule-esb#starting-mule-as-a-windows-service)

- [Configure Alerts](alerts-on-runtime-manager)

- [Notifications on Runtime Manager](../cloudhub/notifications-on-runtime-manager)

- [Custom Application Alerts and Notifications](../cloudhub/custom-application-alerts)

- [Flow Metrics](flow-metrics)

- [Manage Deployed Applications](managing-deployed-applications)

- [Deployment Options](deployment-strategies)

- [Insight](insight)
