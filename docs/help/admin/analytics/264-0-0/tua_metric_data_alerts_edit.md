---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc907f655260d4eaa081098c1231ac0123cc17f1a6970fb3c6ed704c3875d070
title: Manage Data Alerts in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alerts_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c72a9656d2c9c82b773749280ba552ef9de0ca0edc518b684a7d6884f596243
description: When you receive a data alert, click the notification to view more information about the alert or log in to Tableau Next to manage your alerts. If the alert was sent by Agentforce or by Tableau Next model context protocol (MCP) in Slack, you can also ask follow-up questions. Depending on the type of alert, notifications are sent to desktop, mobile, or Slack. You can modify or delete your alerts at any time.
products:
  - Tableau Next
release: "264"
---
# Manage Data Alerts in Tableau Next

When you receive a data alert, click the notification to view more information about the alert or log in to Tableau Next to manage your alerts. If the alert was sent by Agentforce or by Tableau Next model context protocol (MCP) in Slack, you can also ask follow-up questions. Depending on the type of alert, notifications are sent to desktop, mobile, or Slack. You can modify or delete your alerts at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60111e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60111e56 ">To edit or delete data alerts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60111e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

To use data alerts, your Salesforce admin must enable **Tableau Agent: Data Alerting**. For more information, see [Create a Tableau Agent for Proactive Data Alerts in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_enable.htm&release=264.0.0&type=5 "The Analytics and Visualization V2 template and its Data Analysis and Data Alert Management subagents enable proactive data alerts in Tableau Agent. Use this template to create a Tableau Agent that analyzes data from Tableau Next metrics and semantic data models to send you customized data alerts.").

1. To manage your alerts sent by Agentforce or Tableau Next MCP, select **Manage Data Alerts** from the Tableau Next Following page. Or open a metric and click **Manage Alerts** to see scheduled alerts created for that specific metric.
2. For metric alerts, you can change the schedule for your alert or edit the value that triggers the alert from the **Manage Alerts** window. For alerts created with Agentforce or Tableau Next MCP, use natural language to tell the agent how you want to change the alert.
3. Select **Run Alert** to check the conditions of a data alert at any time.
4. To delete an alert, click the dropdown arrow next to your alert’s name, and select **Delete**.

If the alert was created by Agentforce or Tableau Next MCP, reply in natural language and specify how you want the alert changed. Or ask Agentforce or Tableau Next MCP to stop sending that type of alert.

To see the configuration of your alert, click **Debug** from the **Manage Alerts** window.