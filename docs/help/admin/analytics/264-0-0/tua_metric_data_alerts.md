---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3281960c434c0e5713227c8b464733baedc9b652287d07ac5b0665063f0e8a9
title: Get Custom Data Alerts in Slack with Agentforce in Tableau Next or Tableau Next MCP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12c66dbf31f0885c97a3ea54da8885b3c997dadd4d76052a08b2c860cb1e0c40
description: Receive alerts about your queries for your data or for custom metric alerts by using Tableau Next Model Context Protocol (MCP) in Slack, or ask Agentforce to alert you when specific conditions are met. To create alerts for queries about your semantic data model (SDM), make sure that you have access to the SDM.
products:
  - Tableau Next
release: "264"
---
# Get Custom Data Alerts in Slack with Agentforce in Tableau Next or Tableau Next MCP

Receive alerts about your queries for your data or for custom metric alerts by using Tableau Next Model Context Protocol (MCP) in Slack, or ask Agentforce to alert you when specific conditions are met. To create alerts for queries about your semantic data model (SDM), make sure that you have access to the SDM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42140e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42140e56 ">To create data alerts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42140e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span> permission set</td>

          </tr>
        </tbody>
      </table>

Open Agentforce in Tableau Next or [use Tableau Next MCP in Slackbot](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_mcp.htm&release=264.0.0&type=5 "After your admins enable the Tableau Next Model Context Protocol (MCP) Server, you can ask Slackbot about your Tableau Next data."), and use natural language to create alerts that monitor your metrics or their underlying data in Tableau Next.

When you create an alert by using Agentforce in Tableau Next, select the **Analytics and Visualizations** agent at the top of the Agentforce chat window. Alerts created by Agentforce or Tableau Next MCP are sent to channels set by your admin. By default, alerts appear under the Notifications icon (bell) in Tableau Next and on mobile. Admins can also enable data alerts to be sent to the user's email or to Slack. For more information, see [Choose Where Users Receive Data Alerts from Agentforce Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_channels.htm&release=264.0.0&type=5 "When a Tableau Next user asks Agentforce to send them an alert, the notification is sent to the channels selected by an admin.").

When you create an alert by using Tableau Next MCP, notifications are sent in Slack and appear in the Notifications icon (bell) in Tableau Next.

![A data alert in Slack that shows insights about a decrease in sales with an accompanying bar chart and line chart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_alert_slack.png)

1. Open Tableau Next, and click the Agentforce icon ![Agentforce icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/agentforce_icon.png) to open the Agentforce chat, and select the Analytics and Visualizations agent at the top of the pane. Or open Slackbot, and make sure that Tableau Next MCP is turned on.
2. Using natural language, describe the type of alert that you want to create. For example, type “Alert me when the number of high-priority open cases for any account is greater than 10.”
3. After Agentforce or Slackbot repeat the correct conditions for the alert, reply and confirm that you want alerts for the event.

To view, test, or delete your custom data alerts, select **Manage Data Alerts** from the Tableau Next Following page. From the **Manage Alerts** window, select **Run Alert** to check the conditions of a data alert at any time.

- **[Create a Tableau Agent for Proactive Data Alerts in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_enable.htm&release=264.0.0&type=5)**  
    The Analytics and Visualization V2 template and its Data Analysis and Data Alert Management subagents enable proactive data alerts in Tableau Agent. Use this template to create a Tableau Agent that analyzes data from Tableau Next metrics and semantic data models to send you customized data alerts.
- **[Choose Where Users Receive Data Alerts from Agentforce Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_channels.htm&release=264.0.0&type=5)**  
    When a Tableau Next user asks Agentforce to send them an alert, the notification is sent to the channels selected by an admin.
- **[Get Tableau Next Data Alerts from Agentforce in Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_slack.htm&release=264.0.0&type=5)**  
    When you create data alerts by using Agentforce, your alerts appear under Notifications in Tableau Next. And with help from an admin, you can also receive data alerts in Slack. When the conditions of the alert are met, Agentforce sends an alert to Tableau Next and Slack with insights about what contributed to the change.