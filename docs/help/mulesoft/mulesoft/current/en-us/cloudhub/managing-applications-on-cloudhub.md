---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e96917ceab403c5c94c56ed424d37278bbc0db16ed651c735b940ed274fe27e1
title: Manage Applications on CloudHub
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/managing-applications-on-cloudhub.md
canonical_url: https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 16cbeb870015e4c39ce39b90dae7a480274df0ff651cf1b69d7d8a4e08b6a7ad
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Manage Applications on CloudHub

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you deploy an application to [CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub), you can use the Runtime
Manager to manage your application at runtime.

Depending on if your application is deployed to [CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub) or to
[your own servers](https://docs.mulesoft.com/runtime-manager/deploying-to-your-own-servers), there is a different set of
possible actions you can perform.

> [!NOTE] This document refers to applications that are deployed through the Runtime Manager console
> to [CloudHub](https://docs.mulesoft.com/cloudhub/). To view the basic management tools that are common to all types of deployments,
> see [Manage Deployed Applications](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications). See
> [Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies) to understand the different
> deployment scenarios that the platform offers.

With applications deployed to [CloudHub](https://docs.mulesoft.com/cloudhub/) you can handle the following features:

- [Queues](https://docs.mulesoft.com/cloudhub/managing-queues)

- [Schedules](https://docs.mulesoft.com/cloudhub/managing-schedules)

- [Secure Application Properties](https://docs.mulesoft.com/cloudhub/secure-application-properties)

- [Object Stores](https://docs.mulesoft.com/cloudhub/managing-application-data-with-object-stores)

- [Custom Application Alerts](https://docs.mulesoft.com/cloudhub/custom-application-alerts)

## Applications Dashboard

If you select any of the applications on the **Applications** tab, a panel opens on the right, where
you can read additional information about the application and access its settings.

![dashboard](/mulesoft/current/en-us/cloudhub/_images/dashboard-ch.png)

What this dashboard displays depends on if your application is deployed on [CloudHub](https://docs.mulesoft.com/cloudhub/) or on
[Mule](https://docs.mulesoft.com/runtime-manager/managing-applications-on-your-own-servers).

Applications deployed to CloudHub display the status, the time of the last modification, and the
deployed application ZIP file, which you can change from this menu through the **Choose File**
button.

They also display additional info about the CloudHub worker they run on, namely the Mule version,
worker size, worker amount and region. You will also see buttons that allow you to view logs and
insights, and enter the **Manage Application** menu.

## Access App Settings

1.  Sign in to the [Anypoint Platform](https://anypoint.mulesoft.com) and view the **Applications**
    tab of the Runtime Manager.

2.  Select one of your CloudHub running applications to open a panel on the right side.

3.  In the panel on the right, click the **Manage Application** button to open up the application’s
    settings.

![manage app](/mulesoft/current/en-us/cloudhub/_images/cloudhub-manage-application.png)

In this menu you will be able to change most of the settings you can configure when deploying. For
applications on CloudHub, you will also be able to access Log data, Insights, Alerts, queues, set up
and manage schedules and application data. You can also see the **Alerts History** tab, which
displays a record of the triggered alerts on the app. See
[Alerts on Runtime Manager](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager) for more on this.

> [!IMPORTANT] You cannot change the name of an app after you deploy it. To change the name, you
> must delete and redeploy the app using the new name.

## Monitor Applications

If your application is deployed to CloudHub, a rich set of tools exists for monitoring events that
may occur on your application and the performance of the virtual servers it’s running on. See
[Monitoring Applications](https://docs.mulesoft.com/runtime-manager/monitoring) for more details.

## Redeploy to a Different Region

If you have global deployment enabled on your account, you can select a different region for your
CloudHub deployments. . On the settings page, pick the **Runtime** section, and then select the
desired region from the drop-down menu. . After you select the region, click the **Apply changes**
button, which restarts your application in the new region.

![SetRegion](/mulesoft/current/en-us/cloudhub/_images/setregion.png)

Administrators can [set the default region](https://docs.mulesoft.com/cloudhub/managing-cloudhub-specific-settings) on the
**Organization** tab in Account Settings, but that configuration can be overridden when the
application is deployed, if necessary.

> [!NOTE] Domains for applications deployed to Europe automatically update to
> `http://myapplicationdomain.eu.cloudhub.io`.

## Scale Your Application

You can dynamically scale your applications by selecting options from the **Worker size** drop-down
menu, and clicking the **Apply Changes** button. Your application uses the worker size and number of
workers that you specify. For more information about deploying to multiple workers, see
[CloudHub Workers](https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers).

![WorkerSize](/mulesoft/current/en-us/cloudhub/_images/workersize.png)

> [!IMPORTANT] By default, all applications are limited to no more than four workers of any size.
> Free and professional accounts are limited to a single worker per app. If you need more workers or
> more total vCore capacity, update your subscription. If you need more than four workers for a
> single domain, [Salesforce Help](https://help.salesforce.com) directly.

## Download a Copy of Your Deployed Application

The most recently deployed application archive is always available for download from the console. To
download the application archive, click the link in **Application File** on the application
**Settings** page.

![DownloadAppFile](/mulesoft/current/en-us/cloudhub/_images/downloadappfile.png)

> [!NOTE] If you can see the application name, but the name is not a live link, your administrator
> has disabled application downloads for users with developer and support account types. Contact
> your administrator if you need a copy of the application.

## Update Your Application

If you made changes to your applications and want to upload a new version:

1.  Click **Choose file** on the Deployment screen for that application. The new filename appears in
    italicized text.

2.  Click **Apply changes** to use the new file for deployment.

    Within a few seconds, your application successfully redeploys. While redeploying, the
    application status indicator changes to blue, and then turns green after the deployment
    completes.

3.  You can click **Logs** to see a live redeployment of your application.

After successfully starting a new worker with the application’s latest version, CloudHub overwrites
the previous version and you can no longer download the previous archive or revert back to the
previous version of application.

### Update the Mule Version for an Application

If your application is running on an older version of Mule, you can upgrade your application to use
the latest Mule version. To update, click **Runtime version**, select the version labeled **New**,
and then click **Apply Changes**.

![New label for updating runtime version for an app](/mulesoft/current/en-us/cloudhub/_images/apps-update-runtime-version.png)

Figure 1. The arrow shows the **New** label for the **Runtime version** on the application
**Settings** page.

To update multiple apps at the same time, use the
[CloudHub API Bulk Action](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/1.0.13/console/method/%231545/)
operation.

> [!NOTE] After End of Extended Support for Mule runtime 4.3 and 4.4, Mule applications deployed to
> CloudHub or CloudHub 2.0 environments are stopped.

### Zero Downtime Updates with CloudHub

CloudHub supports updating your application so users of your HTTP APIs experience zero downtime.
During your application update, CloudHub keeps both the old version and the new version of your
application running. Your domain points to the old version of your application until the new version
is fully started. This allows you to keep servicing requests from your old application while the new
version of your application is starting.

<table><colgroup><col> <col></colgroup><thead><tr><th>Icon</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><span><img src="https://docs.mulesoft.com/cloudhub/_images/image2014-10-24-16-3a43-3a57.png" alt="image2014-10-24+16:43:57"></span></p></div></div></td><td><div><div><p>The application update is deploying.</p></div></div></td></tr><tr><td><div><div><p><span><img src="https://docs.mulesoft.com/cloudhub/_images/image2014-10-24-16-3a44-3a47.png" alt="image2014-10-24+16:44:47"></span></p></div></div></td><td><div><div><p>The updated version of the application didn’t start correctly. Mule shuts down the new version and leaves the old application running.</p></div></div></td></tr></tbody></table>

> [!IMPORTANT] If an application uses static IPs, updates might cause up to one minute of downtime
> while CloudHub reassigns the static IP address from the previous version of the application to the
> new version. Ensure that the client includes the necessary retry mechanisms to account for the
> downtime.

> [!NOTE] Cancelling a deployment and starting a new one for the same application before the
> cancellation is complete can lead to a one-to-three-minute downtime.

## Static IPs

CloudHub supports allocating a static IP for applications so that they can be allowlisted for other
services. To enable a static IP for your application, go to the **Static IPs** tab on your
application settings page, then enable the **Use Static IP** checkbox. A static IP is allocated to
your application and displayed in the table below; it will be used by the application when it
restarts. If your application is not running, you can pre-allocate a static IP before starting the
application. For details, see
[Static IPs Tab Settings](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub#static-ips-tab-settings).

> [!IMPORTANT] If your application is deleted, the static IP will be lost and you must request a new
> one.

## Create HTTP Services for Your Application

To make HTTP-based services available under your domain, use the `${http.port}` variable in your
configuration. For example:

```xml
<http:listener-config name="HTTP_Listener_Configuration" host="0.0.0.0" port="${http.port}" .../>
```

CloudHub specifies this port for you and automatically load-balances your domain across the number
of workers that you specified.

## See Also

- [Manage Deployed Applications](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications)

- [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)

- [CloudHub](https://docs.mulesoft.com/cloudhub/)

- [Develop Applications for CloudHub](https://docs.mulesoft.com/cloudhub/developing-applications-for-cloudhub)

- [Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies)

- [Monitor Applications](https://docs.mulesoft.com/runtime-manager/monitoring)

- [Clustering](https://docs.mulesoft.com/cloudhub/cloudhub-fabric)

- [Manage Queues](https://docs.mulesoft.com/cloudhub/managing-queues)

- [Manage Schedules](https://docs.mulesoft.com/cloudhub/managing-schedules)

- [Manage Application Data with Object Stores](https://docs.mulesoft.com/cloudhub/managing-application-data-with-object-stores)

- [Anypoint Platform CLI](https://docs.mulesoft.com/anypoint-cli/latest/)

- [Safely Hide Application Properties](https://docs.mulesoft.com/cloudhub/secure-application-properties)
