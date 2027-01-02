---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3f78e35515a159c6e23441d896197b5c389324f1daadb63eb83f86965ab33bf8
title: Alerts
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/alerts-on-runtime-manager.md
canonical_url: https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7ad4642ad15228b5bc7ff1a9a9c4ff2ed24b30bb10037b925db7a81b29c4ea8
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Alerts

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

You can set up alerts to send email notifications when application or server events occur.

Runtime Manager includes several standard alert types that trigger notifications for common events
such as:

- An application exceeds a specific number of events processed within a specified period of time.

- A deployment is complete, either successfully or not.

- The worker monitoring system notifies CloudHub about a problem with a worker on an application.

- A server is disconnected or deleted.

> [!NOTE] Runtime Manager retains thirty days of alert history.
>
> Alerts retrigger when the conditions exceed the specified threshold.

## Compare Runtime Manager Alerts and Anypoint Monitoring Alerts

Runtime Manager and Anypoint Monitoring provide different alert systems. Use the alert page and API
for the system that owns the alert you need.

Runtime Manager alerts

Infrastructure-focused alerts for servers, clusters, and application lifecycle events. Examples
include CPU usage, memory usage, load average, thread count, deployment events, and server
connectivity events.

Use Runtime Manager REST Services endpoints for these alerts:

- Alert configuration (alert definitions): `GET /hybrid/api/v1/alerts` and related alert-definition
  operations

- Fired-alert history: alert-history endpoints for the alert ID, for example
  `GET /armui/api/v1/alerts/cloudhub/{alertId}/history`

  Runtime Manager retains 30 days of alert history. Runtime Manager alerts retrigger when a
  condition continues to breach its threshold. Runtime Manager alerts aren’t listed on the Anypoint
  Monitoring **Alerts** page.

Anypoint Monitoring alerts

Alerts for APIs, Mule applications, and servers, including instance alerts such as response time,
request count, policy violations, and HTTP status codes, plus Contracts, Basic, and Advanced alerts.
For instance alerts, the sliding window is configurable.

Use Anypoint Monitoring alert APIs for:

- Alert configuration (alert definitions)

- Fired-alert history

  Runtime Manager alert endpoints don’t return these Anypoint Monitoring alerts.

  For Anypoint Monitoring alerts, see [Getting Alerts](https://docs.mulesoft.com/monitoring/alerts-hf).

You can also create custom alerts for applications deployed to CloudHub and CloudHub 2.0.

Custom alerts in CloudHub are triggered when your application sends notifications to the Runtime
Manager console using Anypoint Connector for CloudHub (CloudHub Connector). See
[Custom Application Alerts](https://docs.mulesoft.com/cloudhub/custom-application-alerts) for information.

For applications deployed to CloudHub 2.0, custom alerts indicate whether an app was successfully
deployed and whether it is behaving as expected. See
[Configuring Application Alerts](https://docs.mulesoft.com/cloudhub-2/ch2-config-app-alerts) for more information.

> [!NOTE] For CloudHub 2.0, Alerts apply to applications only, not servers.

## Rate Limits on Alerts

Anypoint Platform enforces rate limits that determine how often an alert is triggered and prevent
excessive emails from being sent. At present, there is no defined limit to the number of Runtime
Manager alerts.

## Create an Alert

To create an alert:

1.  In Runtime Manager, click **Alerts** in the left navigation pane.

    - If no alerts are set up, you see:

      ![Alerts page with no alerts set up](/mulesoft/current/en-us/runtime-manager/_images/alerts-no-alerts.png)

      Figure 1. The arrow shows the **Create your first alert** option.

    - If your account already has associated alerts, you see:

      ![Alerts page with blue plus (+) icon](/mulesoft/current/en-us/runtime-manager/_images/alerts-create-additional-alert.png)

      Figure 2. The arrow shows the blue plus (**+**) icon on the **Alerts** page.

2.  Click the blue plus (**+**) icon to create an alert.

    ![Create an Alert page](/mulesoft/current/en-us/runtime-manager/_images/alerts-create-alert.png)

3.  Complete the required fields:

    - **Name**

      Unique and meaningful name for the alert

      The **Name** is limited to 40 characters.

    - **Severity level**

      Severity of the alert: **Critical**, **Warning**, or **Info**

    - **Source**

      The source of the alert: applications or servers

      This field appears only if your Anypoint Platform account supports local servers.

    - **Application type**

      When the source is **Applications**, applications deployed to either CloudHub or local
      servers. Runtime Fabric application alerts are supported only using Anypoint Monitoring.

      You can’t create an alert that applies to both applications deployed to CloudHub and local
      servers. You must create separate alerts for each deployment type.

    - **Server type**

      When the source is **Servers**, the type of server: single server, server group, or cluster.

      If your servers aren’t available on your menu, see
      [Servers, Server Groups, and Clusters](https://docs.mulesoft.com/runtime-manager/managing-servers).

    - **Applications** or **Servers**

      The application or server to apply the alert to

    - **Condition**

      The condition that triggers the alert

      The available options depend on whether your alert is linked to a server, an application
      running on CloudHub, or an application running locally. Some conditions require additional
      data. See [Alert Conditions](#alert-conditions).

    - **Subject**

      The subject of the alert email to send when the alert is triggered

      The subject can include variables. See [Alert Variables](#alert-variables).

    - **Message**

      The body text for the email to send when the alert is triggered. The message body can include
      variables. See [Alert Variables](#alert-variables).

    - **Recipients**

      The recipients of the alert email

      You can select up to 20 platform user IDs and enter up to 20 email addresses.

      The first recipient appears in the email **To** field, and the remaining recipients appear in
      the **CC** field.

4.  Click **Create Alert**.

When an event that meets an alert condition occurs, Runtime Manager sends an email similar to the
following:

![Anypoint Platform Alert Notification email](/mulesoft/current/en-us/runtime-manager/_images/alerts-alert-email.png)

## Alert Conditions

You can select different conditions depending on the alert source. Some conditions are simple
success or failure notifications, such as `Deployment success`. Some more complex conditions require
that you define parameters that appear as new fields in the form.

### Conditions for Applications Deployed to CloudHub

[![logo cloud active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-cloud-active.png "CloudHub")](/runtime-manager/deployment-strategies#cloudhub-deployments)

For applications deployed to CloudHub, the following alert conditions apply:

CPU usage - Cloudhub

The CPU usage of the CloudHub workers that run the application is above or below the percentage for
the specified period of time.

![CPU usage - Cloudhub](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-apps-cpu.png)

To enable this condition, specify the percentage and duration that triggers the alert.

> [!NOTE] For CloudHub multiworker applications, the alert considers the CPU threshold of the entire
> application.

Custom application alert

The custom notification contains the specified text.

![Custom application alerts](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-custom.png)

To enable this condition, specify the notification text from the CloudHub Connector in your Mule
application. When the text in one of the notifications matches the specified string, an alert is
sent. See [Custom Application Alerts](https://docs.mulesoft.com/cloudhub/custom-application-alerts) for more information.

Exceeds event traffic threshold

The number of events of any type exceeds the threshold for the specified period of time.

![Exceeds event traffic threshold](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-exceeds-traffic.png)

To enable this condition, specify the capacity threshold and duration that triggers the alert. This
alert condition depends on the events you are tracking in your application. For information, see
[Business Events](https://docs.mulesoft.com/mule-runtime/latest/business-events).

Memory usage - Cloudhub

Memory usage is a percentage that represents the JVM heap-used/JVM total memory. The alert triggers
if the memory usage is above or below the limit for the specified period of time.

![Memory usage - Cloudhub](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-apps-memory.png)

To enable this condition, specify the percentage and duration that triggers the alert.

The following alerts for applications deployed to CloudHub require no additional parameters:

- Deployment failed

- Deployment success

- Secure data gateway connected

- Secure data gateway disconnected

- Worker not responding

### Conditions for Applications Deployed to Local Servers

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](/runtime-manager/deployment-strategies#hybrid-deployments)

For applications deployed to local servers, the following alert conditions apply:

Number of errors

The number of messaging errors reported by Mule runtime server in one minute reaches the specified
limit. The number of errors reported depends on error handling configuration in the app. For
information about Mule errors, see [Mule Errors](https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept).

![Number of errors](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-number-errors.png)

To enable this condition, specify the number of errors per minute that triggers the alert.

Number of Mule messages

The number of Mule messages since the application started reaches the specified limit.

![Number of Mule messages](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-number-mule-messages.png)

To enable this condition, specify the number of Mule messages that triggers the alert.

Response time

The response time reaches the specified limit.

![Response time](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-response-time.png)

To enable this condition, specify the maximum response time that triggers the alert.

The following alerts for applications deployed to local servers require no additional parameters:

- Application undeployed

- Deployment failure

- Deployment success

### Conditions for Local Servers

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](/runtime-manager/deployment-strategies#hybrid-deployments)

The available alert events depend on the server type. The following alerts are available for all
target types (servers and nodes in server groups and clusters):

Server CPU usage

The CPU usage of the servers that run the application is above or below the percentage for the
specified period of time.

![Server CPU usage alert condition](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-servers-cpu.png)

To enable this condition, specify the CPU percentage and duration that triggers the alert.

Server Load average

The average processing load of the server is above or below the amount for the specified period of
time.

![Server load average alert condition](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-servers-load-avg.png)

To enable this condition, specify the average load and duration that triggers the alert.

> [!NOTE] Windows environments don’t provide this information, so this metric isn’t available in
> Windows environments.

Server Memory usage

The total memory usage (in MB) on the server is above or below the amount for the specified period
of time.

![Server memory usage alert condition](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-servers-memory.png)

To enable this condition, specify the memory usage and duration that triggers the alert.

Server Thread count

The thread count on the JVM is above or below the level for the specified period of time.

![Server thread count alert condition](/mulesoft/current/en-us/runtime-manager/_images/alerts-conditions-servers-thread-count.png)

To enable this condition, specify the thread count and duration that triggers the alert.

The following alerts vary according to the target type (server, server groups, or clusters) and
require no additional parameters:

Servers

- **Agent version changed**

- **Runtime version changed**

- **Server connected**

- **Server deleted**

- **Server disconnected**

Server Groups

- **Server Group connected**

- **Server Group deleted**

- **Server Group disconnected**

- **Server Group’s node connected**

- **Server Group’s node disconnected**

- **Server added to Server Group**

- **Server removed from Server Group**

Clusters

- **Cluster connected**

- **Cluster deleted**

- **Cluster disconnected**

- **Cluster presents visibility issues**

- **Cluster’s node connected**

- **Cluster’s node disconnected**

- **Server added to Cluster**

- **Server removed from Cluster**

## Alert Variables

You can use the following variables in the alert email **Subject** and **Message** fields. For the
description of each variable, see [Variable Definitions](#var-defs).

> [!NOTE] You can’t use the combination of characters _$&_.

<table><caption>Table 1. Variables for Alerts</caption> <colgroup><col> <col> <col></colgroup><thead><tr><th>Alert Type</th><th>Alert</th><th>Applicable Variables</th></tr></thead><tbody><tr><td colspan="2"><div><div><p>All Alerts</p></div></div></td><td><div><div><p><code>${resource}</code> <code>${severity}</code></p></div></div></td></tr><tr><td rowspan="7"><div><div><p>CloudHub App Alerts</p></div></div></td><td><div><div><p><strong>CPU usage - CloudHub</strong></p></div></div></td><td rowspan="2"><div><div><p><code>${operator}</code> <code>${value}</code> <code>${state}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Memory usage - CloudHub</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Custom application notification</strong></p></div></div></td><td><div><div><p><code>${user}</code> <code>${priority}</code> <code>${transactionId}</code> <code>${message}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Deployment failed</strong></p></div></div></td><td><div><div><p><code>${user}</code> <code>${message}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Deployment success</strong></p></div></div></td><td rowspan="2"><div><div><p><code>${user}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Worker not responding</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Exceeds event traffic threshold</strong></p></div></div></td><td><div><div><p><code>${period}</code> <code>${periodTimeUnit}</code></p></div></div></td></tr><tr><td rowspan="4"><div><div><p>Hybrid App Alerts</p></div></div></td><td><div><div><p>All Hybrid App Alerts</p></div></div></td><td><div><div><p><code>${name}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Number of Mule messages</strong></p></div></div></td><td rowspan="3"><div><div><p><code>${currentValue}</code> <code>${threshold}</code> <code>${location}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Number of errors</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Response time</strong></p></div></div></td></tr><tr><td rowspan="7"><div><div><p>Server Alerts</p></div></div></td><td><div><div><p>All Server Alerts</p></div></div></td><td><div><div><p><code>${name}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Agent version changed</strong></p></div></div></td><td rowspan="2"><div><div><p><code>${oldVersion}</code> <code>${newVersion}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Runtime version changed</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server CPU usage</strong></p></div></div></td><td rowspan="4"><div><div><p><code>${currentValue}</code> <code>${comparison}</code> <code>${threshold}</code> <code>${location}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Server Load average</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server Memory average</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server Thread count</strong></p></div></div></td></tr><tr><td rowspan="9"><div><div><p>Server Group Alerts</p></div></div></td><td><div><div><p>All Server Group Alerts</p></div></div></td><td><div><div><p><code>${name}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Server Group’s node CPU usage</strong></p></div></div></td><td rowspan="4"><div><div><p><code>${memberName}</code> <code>${groupName}</code> <code>${currentValue}</code> <code>${comparison}</code> <code>${threshold}</code> <code>${location}</code> <code>${parentResource}</code> <code>${parentLocation}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Server Group’s node Load average</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server Group’s node Memory usage</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server Group’s node Thread count</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server Group’s node connected</strong></p></div></div></td><td rowspan="4"><div><div><p><code>${memberName}</code> <code>${groupName}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Server Group’s node disconnected</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server added to Server Group</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server removed from Server Group</strong></p></div></div></td></tr><tr><td rowspan="9"><div><div><p>Cluster Alerts</p></div></div></td><td><div><div><p>All Cluster Alerts</p></div></div></td><td><div><div><p><code>${name}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Cluster’s node CPU usage</strong></p></div></div></td><td rowspan="4"><div><div><p><code>${memberName}</code> <code>${clusterName}</code> <code>${currentValue}</code> <code>${comparison}</code> <code>${threshold}</code> <code>${location}</code> <code>${parentResource}</code> <code>${parentLocation}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Cluster’s node Load average</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Cluster’s node Memory usage</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Cluster’s node Thread count</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Cluster’s node disconnected</strong></p></div></div></td><td><div><div><p><code>${resource}</code> <code>${memberName}</code> <code>${clusterName}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Cluster’s node connected</strong></p></div></div></td><td rowspan="3"><div><div><p><code>${memberName}</code> <code>${clusterName}</code></p></div></div></td></tr><tr><td><div><div><p><strong>Server added to Cluster</strong></p></div></div></td></tr><tr><td><div><div><p><strong>Server removed from Cluster</strong></p></div></div></td></tr></tbody></table>

<table id="var-defs"><caption>Table 2. Variable Definitions</caption> <colgroup><col> <col></colgroup><thead><tr><th>Variable</th><th>Definition</th></tr></thead><tbody><tr><td><p><code>${clusterName}</code></p></td><td><p>Name of the cluster</p></td></tr><tr><td><p><code>${currentValue}</code></p></td><td><p>Current value of metric that triggers the alert</p></td></tr><tr><td><p><code>${comparison}</code></p></td><td><p>Above or Below</p></td></tr><tr><td><p><code>${groupName}</code></p></td><td><p>Name of the server group</p></td></tr><tr><td><p><code>${location}</code></p></td><td><p>Where to find more information about the alert</p></td></tr><tr><td><p><code>${memberName}</code></p></td><td><p>Name of the node in a server group or cluster</p></td></tr><tr><td><p><code>${message}</code></p></td><td><p>Message from the notification that trigger the alert</p></td></tr><tr><td><p><code>${name}</code></p></td><td><div><div><p>Name of the item that triggers the alert:</p></div><div><ul><li><p>Hybrid Apps: Name of the app that triggers the alert</p></li><li><p>Servers: Name of the target (server, server group, or cluster) that triggers the alert</p></li></ul></div></div></td></tr><tr><td><p><code>${newVersion}</code></p></td><td><p>New version number for the agent or runtime</p></td></tr><tr><td><p><code>${oldVersion}</code></p></td><td><p>Previous version number for the agent or runtime</p></td></tr><tr><td><p><code>${operator}</code></p></td><td><p>An operator, such as <code>&lt; &gt; =</code></p></td></tr><tr><td><p><code>${parentLocation}</code></p></td><td><p>Where to find more information about the alert on the node’s parent cluster</p></td></tr><tr><td><p><code>${parentResource}</code></p></td><td><p>Name of the resource, such as server or app, on the node’s parent cluster that triggers the alert</p></td></tr><tr><td><p><code>${period}</code></p></td><td><p>Period of time over which to measure</p></td></tr><tr><td><p><code>${periodTimeUnit}</code></p></td><td><p>Period of time unit</p></td></tr><tr><td><p><code>${priority}</code></p></td><td><p>Priority of the notification that triggers the alert</p></td></tr><tr><td><p><code>${resource}</code></p></td><td><div><div><p>Name of the item that triggers the alert:</p></div><div><ul><li><p>CloudHub Apps: Name of the app that triggers the alert</p></li><li><p>Hybrid Apps: Name of the resource in the app that triggers the alert</p></li></ul></div></div></td></tr><tr><td><p><code>${severity}</code></p></td><td><p>Severity of the alert</p></td></tr><tr><td><p><code>${state}</code></p></td><td><p>State of the resource that triggers the alert, such as Running or Disconnected</p></td></tr><tr><td><p><code>${threshold}</code></p></td><td><p>Count over the period of time that triggers the alert</p></td></tr><tr><td><p><code>${transactionId}</code></p></td><td><p>Transaction ID defined in the app or assigned by Mule</p></td></tr><tr><td><p><code>${user}</code></p></td><td><p>Anypoint Platform organization name</p></td></tr><tr><td><p><code>${value}</code></p></td><td><p>A value associated with an element</p></td></tr></tbody></table>

## Access Alerts in Runtime Manager

You can access alerts in Runtime Manager in several ways.

To display all the alerts associated with your account, click **Alerts** in the left navigation
pane:

![Alerts menu](/mulesoft/current/en-us/runtime-manager/_images/alerts-view-all-alerts-tab.png)

Figure 3. The arrow shows the **Alerts** menu.

From this page, you can:

- Create an alert

- Search for a string in an alert name

- Filter the displayed alerts by source, condition, severity, or status

- Click an alert name to change its settings

- Select an alert to display its status, settings, and history in the details pane:

  ![Alert history in the details pane](/mulesoft/current/en-us/runtime-manager/_images/alerts-history.png)

  Figure 4. The arrow shows the alert history in the details pane.

To display the alerts associated with an application or server:

1.  In the **Applications** or **Servers** list, click the **Status** column for the application or
    server.

2.  Click the **View Associated Alerts** link in the details pane:

    ![View Associated Alerts link in the details pane](/mulesoft/current/en-us/runtime-manager/_images/alerts-view-details-pane.png)

    Figure 5. The arrow shows the **View Associated Alerts** link in the details pane.

To display the alert history for a server, server group, or cluster, or an application deployed to a
local server:

1.  In the **Applications** or **Servers** list, click the application or server name.

2.  Click **Settings** in the left navigation pane.

3.  Click the **Alerts History** tab:

    ![Alerts History tab on the Settings page](/mulesoft/current/en-us/runtime-manager/_images/alerts-settings-alerts-history-tab.png)

    Figure 6. The arrow shows the **Alerts History** tab on the **Settings** page.

## Manage Alerts in Runtime Manager

To manage alerts from the **Alerts** page, select one or more alerts in the list and select an
action in the details pane:

![Select toggle, alert state switch, Duplicate icon, and Delete icon](/mulesoft/current/en-us/runtime-manager/_images/alerts-multi-select-manage.png)

Figure 7. The screenshot shows (**1**) the select toggle, (**2**) the alert state switch, (**3**)
the **Duplicate** icon, and (**4**) the **Delete** icon.

Switch an alert on or off

All users of Anypoint Platform, even those without permission to create alerts, can control whether
email alerts are sent by switching an alert on or off.

When you change the state of an alert, the change is applied for all users who receive email
notifications for that alert.

- To turn alerts off, click the toggle switch:

  ![Alert switch on](/mulesoft/current/en-us/runtime-manager/_images/alerts-switch-on.png)

  Figure 8. The arrow shows the alert switch on.

  The value in the **Active** column changes from **Yes** to **No**.

- To turn alerts on, click the toggle switch:

  ![Alert switch off](/mulesoft/current/en-us/runtime-manager/_images/alerts-switch-off.png)

  Figure 9. The arrow shows the alert switch off.

  The value in the **Active** column changes from **No** to **Yes**.

Create a copy of an alert

Select one or more alerts and click the **Duplicate** icon in the details pane:

![Duplicate alert icon](/mulesoft/current/en-us/runtime-manager/_images/alerts-duplicate.png)

Figure 10. The arrow shows the **Duplicate** alert icon.

Runtime Manager creates a copy of the alert with `-copy` appended to the name of the original alert.

Delete an alert

Select one or more alerts and click the **Delete** (trash can) icon in the details pane:

![Delete (trash can) icon](/mulesoft/current/en-us/runtime-manager/_images/alerts-delete.png)

Figure 11. The arrow shows the **Delete** alert (trash can) icon.

When prompted, click **OK** to confirm the deletion.

## See Also

- [Custom Application Alerts](https://docs.mulesoft.com/cloudhub/custom-application-alerts)

- [Monitoring Dashboards](https://docs.mulesoft.com/runtime-manager/monitoring-dashboards)

- [Monitor Applications](https://docs.mulesoft.com/runtime-manager/monitoring)

- [Configure Default Events Tracking](https://docs.mulesoft.com/mule-runtime/latest/business-events-in-components)

- [Configuring Alerts in Anypoint Monitoring](https://docs.mulesoft.com/monitoring/alerts-hf)
