---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27e397f0cb3e82f01cf5fe10d1c0d40715d813811fbc8aeb423e983ccf6a9ec1
title: Receive Proactive Data Alerts in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alert_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alert_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6a96236a54c3da6976acd09abd9ba828279877e29d278c476dd89222ac7d345
description: Get data alerts delivered right where you’re working—in Tableau Next, email, or Slack. Create custom data alerts based on queries about your semantic data model (SDM) by using Agentforce in Tableau Next or with Tableau Next model context protocol (MCP) in Slack. Or create scheduled alerts for specific events from a Tableau Next metric.
products:
  - Tableau Next
release: "264"
---
# Receive Proactive Data Alerts in Tableau Next

Get data alerts delivered right where you’re working—in Tableau Next, email, or Slack. Create custom data alerts based on queries about your semantic data model (SDM) by using Agentforce in Tableau Next or with Tableau Next model context protocol (MCP) in Slack. Or create scheduled alerts for specific events from a Tableau Next metric.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

When you create an alert, the conditions are checked up to once per day. And if the conditions are met, a notification is sent. Alerts created by Tableau Next MCP in Slack are sent to Slack and appear under the Notifications icon (bell) in Tableau Next. For alerts created by Agentforce, an admin [chooses which channels (desktop and mobile) the alerts are sent to](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_channels.htm&release=264.0.0&type=5 "When a Tableau Next user asks Agentforce to send them an alert, the notification is sent to the channels selected by an admin.").

When you create an alert from a Tableau Next metric for a specific event, like an unusual change or a period-over-period change, alerts are sent via email and appear under the Notifications icon (bell) in Tableau Next.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note For alerts created by Agentforce, a Salesforce admin must [add the Data Analysis and Data Alert Management topics to the Analytics and Visualization template in Agentforce Builder](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_enable.htm&release=264.0.0&type=5 "The Analytics and Visualization V2 template and its Data Analysis and Data Alert Management subagents enable proactive data alerts in Tableau Agent. Use this template to create a Tableau Agent that analyzes data from Tableau Next metrics and semantic data models to send you customized data alerts."), and then [choose the channels that alerts are sent to](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_channels.htm&release=264.0.0&type=5 "When a Tableau Next user asks Agentforce to send them an alert, the notification is sent to the channels selected by an admin.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example In Agentforce or Tableau Next MCP in Slack, say “Alert me when the amount changes for the top three accounts by opportunity. Then show me a bar chart with pipeline amount, win rate, and deal size by category.”

To get notifications for specific events, create data alerts for metrics in Tableau Next. For example, you can create an alert for unusual changes to your metric’s value or alerts for progress toward a goal or threshold.

- **[Get Email Data Alerts for Metrics in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_manual.htm&release=264.0.0&type=5)**  
    Create alerts to monitor a metric’s progress towards a goal or threshold, to look out for unusual changes, or to watch period-over-period changes. When you create a metric alert in Tableau Next, notifications are sent to your email and appear under the notifications icon (bell) in Tableau Next.
- **[Get Custom Data Alerts in Slack with Agentforce in Tableau Next or Tableau Next MCP](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&release=264.0.0&type=5)**  
    Receive alerts about your queries for your data or for custom metric alerts by using Tableau Next Model Context Protocol (MCP) in Slack, or ask Agentforce to alert you when specific conditions are met. To create alerts for queries about your semantic data model (SDM), make sure that you have access to the SDM.
- **[Manage Data Alerts in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_edit.htm&release=264.0.0&type=5)**  
    When you receive a data alert, click the notification to view more information about the alert or log in to Tableau Next to manage your alerts. If the alert was sent by Agentforce or by Tableau Next model context protocol (MCP) in Slack, you can also ask follow-up questions. Depending on the type of alert, notifications are sent to desktop, mobile, or Slack. You can modify or delete your alerts at any time.