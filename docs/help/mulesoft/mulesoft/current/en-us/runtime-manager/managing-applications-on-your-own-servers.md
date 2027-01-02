---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd288eb88d6259342ed722e29bce64ce4d73d0c1e93d1fbacaae1d4659331801
title: Manage Applications on Your Servers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/managing-applications-on-your-own-servers.md
canonical_url: https://docs.mulesoft.com/runtime-manager/managing-applications-on-your-own-servers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26bd9bb07fe8121f2aa4d6821084e5c6aa1b100c43ec2e40e8abc1b0b2747845
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
keywords: cloudhub, managing, monitoring, deploy, runtime manager, arm
---

# Manage Applications on Your Servers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

After you [add a server](https://docs.mulesoft.com/runtime-manager/servers-create) and [deploy an application](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers)
to it, you can use the Runtime Manager to monitor and manage your application.

Depending on if your application is deployed to [CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub) or to
[your own servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers), there is a different set of possible actions you
can perform on it, once deployed. This page focuses on the actions that are specific to applications
deployed to your own servers. To view the basic management tools that are common to both types of
deployment targets, see [Manage Deployed Applications](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications).

With applications deployed to your own servers, you can:

- [Monitor applications](https://docs.mulesoft.com/runtime-manager/monitoring) and the servers they run on

- [Manage servers](https://docs.mulesoft.com/runtime-manager/managing-servers)

> [!NOTE] This doc covers deployments on-premises that are deployed both through the
> [cloud based](https://anypoint.mulesoft.com) or the Private Cloud Edition of the Anypoint
> Platform. Some of the features described in this page are not yet available on the Anypoint
> Platform Private Cloud Edition. See [Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies) for a clear
> distinction. If you’re interested in requesting the Anypoint Platform Private Cloud Edition,
> please contact your sales representative.

> [!NOTE] MuleSoft does not support manually deploying apps if you are managing your on-premises
> servers with Runtime Manager. If you manually deploy applications on your on-premises servers, you
> can’t see or manage them in Runtime Manager because the applications are not auto-discovered.

## Applications Dashboard

If you select any of the applications on the Applications tab, a panel opens. Here you can read
additional information about the application and access its settings.

![managing applications on your own servers 26ef4](/mulesoft/current/en-us/runtime-manager/_images/managing-applications-on-your-own-servers-26ef4.png)

What this dashboard displays depends on if your application is deployed on
[CloudHub](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub) or on Mule.

Applications deployed to Mule show you the status, the time of the last modification and the
deployed application ZIP file – which you can change from this menu through the **Choose File**
button. Applications deployed on clusters and server groups additionally display the list of servers
and the status of each.

> [!TIP] You can verify info about the servers the application runs on by clicking on the server
> name in the panel, or by searching for it in the **Servers** tab. See more on
> [Servers Dashboard](https://docs.mulesoft.com/runtime-manager/managing-servers#servers-dashboard).

On all panels, two buttons are displayed:

- The **Manage Application** button, which takes you to the application settings page. This page
  displays more detailed information about your app and the server it runs on. From here you can
  also access the apps dashboard, see
  [Monitoring Dashboards](https://docs.mulesoft.com/runtime-manager/monitoring-dashboards#the-dashboard-for-apps-on-servers) for more on this.

  ![managing applications on your own servers b0e6f](/mulesoft/current/en-us/runtime-manager/_images/managing-applications-on-your-own-servers-b0e6f.png)

- The **Insight** button, to see data at a transaction level. See [Insight](https://docs.mulesoft.com/runtime-manager/insight) for more info
  about what you can see here.

  ![managing applications on your own servers ba927](/mulesoft/current/en-us/runtime-manager/_images/managing-applications-on-your-own-servers-ba927.png)

  > [!NOTE] The **Insight** feature isn’t currently available on the Anypoint Platform Private Cloud
  > Edition.

## Access App Settings

Sign in to the [Anypoint Platform](https://anypoint.mulesoft.com) and view the **Applications** tab
of the Runtime Manager. Select one of your CloudHub running applications to open a panel. On that
panel, click the **Manage Application** button to open up the application’s settings.

![managing applications on your own servers 1fd39](/mulesoft/current/en-us/runtime-manager/_images/managing-applications-on-your-own-servers-1fd39.png)

In this menu you can view all of the same data that’s available on the panel, with the addition of
an **Alerts History** tab, that displays a record of the triggered alerts on this app. See
[Alerts on Runtime Manager](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager) for more on this.

## Flow Management

You can individually start and stop the specific flows within your deployed applications via this
tab in the UI. See [Flow Management](https://docs.mulesoft.com/runtime-manager/flow-management).

## Monitor Applications

If your application is deployed to one of your own servers a set of tools exists for monitoring
events that may occur on your application and the performance of the servers, server groups or
clusters it’s running on. See [Monitoring Applications](https://docs.mulesoft.com/runtime-manager/monitoring) for more details.

## Delete Applications

To delete a deployed application from a server, simply click on the arrow next to its status, and
select **Delete**.

![managing applications on your own servers 96463](/mulesoft/current/en-us/runtime-manager/_images/managing-applications-on-your-own-servers-96463.png)

> [!NOTE] The server must be running for this option to be available. In the case of a Cluster or
> Server Group, at least one of its nodes must be running.

### Redeploying Deleted Hybrid Applications

For applications deployed on-premises, a couple of scenarios may arise which trigger specific
behaviors by Runtime Manager:

- If you manually delete an application folder or anchor file while the Mule runtime is running, the
  affected applications are undeployed from that local server. Applications on other nodes in a
  server group or cluster aren’t affected.

  > [!NOTE] Only deleting from the Anypoint Runtime Manager UI or via the Runtime Manager REST API
  > permanently removes the application.

- When Mule runtime restarts, it triggers a resync process. During the resync, Runtime Manager
  detects the missing applications and automatically redeploys them. This applies to single servers,
  server groups, and clusters.

  > [!NOTE] The resync only occurs when the local Mule runtime restarts.

- When a new server is added into a Cluster or Server Group, even when no other server in that Group
  or Cluster is running, Runtime Manager automatically deploys any applications into that Server
  Group or Cluster.

## Download an Application Archive

Runtime Manager doesn’t support downloading the application archive (ZIP or JAR file) from the
application **Settings** page for an application deployed to an on-premises server. However, you can
download the archive using an Runtime Manager REST Services API call or the Anypoint
[command-line interface](https://docs.mulesoft.com/anypoint-cli/latest/standalone-apps#runtime-mgr-standalone-application-artifact).

## Download CloudHub 2.0, CloudHub, and Runtime Fabric Application Archives

[![logo cloud2 active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-cloud2-active.png "CloudHub 2.0")](deployment-strategies#cloudhub-2-deployments)
[![logo cloud active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments)
[![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-rtf-active.png "Runtime Fabric")](deployment-strategies#anypoint-runtime-fabric-deployments)

You can download the archive file for applications deployed to CloudHub 2.0, CloudHub, and Runtime
Fabric.

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Click the **Applications** tab.

3.  Click the name of the application whose archive you want to download.

4.  Click the name of the archive file in the **Application File** field.

    ![download archive file](/mulesoft/current/en-us/runtime-manager/_images/download-archive-file.png)

## See Also

- [Servers, Server Groups, and Clusters](https://docs.mulesoft.com/runtime-manager/managing-servers)

- [Deploy Applications to Your Servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers)

- [Manage Deployed Applications](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications)

- [Monitor Applications](https://docs.mulesoft.com/runtime-manager/monitoring)

- [Runtime Manager REST API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/arm-rest-services)
