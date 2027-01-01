---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ee997cd78e92caca9fc75728d1e7194e2eb487d1ad0e08c59a7228cc2391031
title: Choose Where Users Receive Data Alerts from Agentforce Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alerts_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5601bc957f42a669cf5c244789992bcf72de027e10ef32100b0de0f6fed8910b
description: When a Tableau Next user asks Agentforce to send them an alert, the notification is sent to the channels selected by an admin.
products:
  - Tableau Next
release: "264"
---
# Choose Where Users Receive Data Alerts from Agentforce Tableau Next

When a Tableau Next user asks Agentforce to send them an alert, the notification is sent to the channels selected by an admin.

### Required Editions

For users to receive Agentforce alerts in Slack, see [Enable Slack for Tableau Next.](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&language=en_US). For more information about the different types of data alerts, see [Receive Proactive Data Alerts in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alert_types.htm&release=264.0.0&type=5 "Get data alerts delivered right where you’re working—in Tableau Next, email, or Slack. Create custom data alerts based on queries about your semantic data model (SDM) by using Agentforce in Tableau Next or with Tableau Next model context protocol (MCP) in Slack. Or create scheduled alerts for specific events from a Tableau Next metric.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45468e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45468e67 ">To choose where Agentforce alerts are sent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45468e67 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Select the Setup icon (gear).
2. In the Quick Find box, type **Notification Delivery Settings**.
3. Expand **Tableau Next**.
4. From the **Data alert notification** row, select the dropdown arrow and click **Edit**.
5. Check the boxes for the channels that you want data alerts sent to, and save your changes.