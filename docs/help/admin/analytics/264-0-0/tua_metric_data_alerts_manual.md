---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad550d0263b5cd459e5a1f1507464f51f209e195b8a0834eb41aca58d9cea5ee
title: Get Email Data Alerts for Metrics in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alerts_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d48febeb860a5b0b00c9a9274f0876fcdce52b252f68a9cedf0c8257c62514b1
description: Create alerts to monitor a metric’s progress towards a goal or threshold, to look out for unusual changes, or to watch period-over-period changes. When you create a metric alert in Tableau Next, notifications are sent to your email and appear under the notifications icon (bell) in Tableau Next.
products:
  - Tableau Next
release: "264"
---
# Get Email Data Alerts for Metrics in Tableau Next

Create alerts to monitor a metric’s progress towards a goal or threshold, to look out for unusual changes, or to watch period-over-period changes. When you create a metric alert in Tableau Next, notifications are sent to your email and appear under the notifications icon (bell) in Tableau Next.

### Required Editions

Users who have Limited Consumer licenses can create and receive non-agentic data alerts for metrics, but users need Tableau Next Consumer permissions to [Get Custom Data Alerts in Slack with Agentforce in Tableau Next or Tableau Next MCP](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&release=264.0.0&type=5 "Receive alerts about your queries for your data or for custom metric alerts by using Tableau Next Model Context Protocol (MCP) in Slack, or ask Agentforce to alert you when specific conditions are met. To create alerts for queries about your semantic data model (SDM), make sure that you have access to the SDM.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37708e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37708e63 ">To create data alerts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37708e63 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

When you create a goal or threshold, alerts are also created automatically. For goals and thresholds, alerts are sent during the goal or threshold’s period.

![Data alert creation window showing the types of alerts that you can choose from.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_alert.png)

1. From Tableau Next, open a metric.
2. Click **Manage Alerts** in the upper right corner.
3. Choose the type of alert that you want to receive. Or, click **New Alert** and select **Create with Agentforce** to [create a custom data alert](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&release=264.0.0&type=5 "Receive alerts about your queries for your data or for custom metric alerts by using Tableau Next Model Context Protocol (MCP) in Slack, or ask Agentforce to alert you when specific conditions are met. To create alerts for queries about your semantic data model (SDM), make sure that you have access to the SDM.").
4. Choose how often and when you want to receive alerts.
5. Save your changes.

For more information about how alerts are billed, see [About Unmetered Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_about_unmetered_usage.htm&language=en_US).

Learn About Alerts    
| Alert | Looks for | Triggers when | Use when |
| --- | --- | --- | --- |
| Period-over-period change | The period's value compared to the equivalent prior period. | You receive recurring alerts with the metric’s current value on a schedule that you set. | You want to compare this period to the last one. This is best for tracking direction, for example, "Are we up or down vs. last quarter?" |
| Unusual change | A value that is unexpected for this metric. | You receive an alert when Tableau Next the metric’s value is higher or lower than the predicted or historic range. | You want alerts about surprising metric values without needing to define the predicted range for the metric. |
| Goal | Progress toward a goal that you've set and whether you're on track to meet it. | You receive an alert based on progress toward the goal. You can also choose to get alerts when thegoal is met, off track to, on track to, or on pace to goal (if forecasting pace to goal is enabled). | You have a specific number that you need to reach by a specific date. When you set a goal, this type of alert is created by default. |
| Threshold | Whether the metric’s value is going to fall within or outside of a defined range. | You receive alerts when the metric’s value is forecasted fall within or out of the threshold’s range. | You have ranges of performance that you want to monitor, such as healthy, warning, and critical. When you set thresholds, this type of alert is created by default. |
| Create with Agentforce | Queries made about metrics or data in your semantic data model (SDM). | You receive alerts based on the schedule and conditions that you give to Agentforce using natural language. | You want alerts about data changes at the semantic layer or for custom queries about your metrics or SDM. For more information, see [Get Custom Data Alerts in Slack with Agentforce in Tableau Next or Tableau Next MCP](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&release=264.0.0&type=5 "Receive alerts about your queries for your data or for custom metric alerts by using Tableau Next Model Context Protocol (MCP) in Slack, or ask Agentforce to alert you when specific conditions are met. To create alerts for queries about your semantic data model (SDM), make sure that you have access to the SDM."). |