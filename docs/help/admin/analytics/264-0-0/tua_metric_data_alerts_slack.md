---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a75585234feb5fabea87222b00a03aa1a6a63a0e7b76202f01d23259604571f
title: Get Tableau Next Data Alerts from Agentforce in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alerts_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b7f46b17ab4f2f6c64c289ae2a46515aeeb9a45902e0346b3ea5e0569b9463
description: When you create data alerts by using Agentforce, your alerts appear under Notifications in Tableau Next. And with help from an admin, you can also receive data alerts in Slack. When the conditions of the alert are met, Agentforce sends an alert to Tableau Next and Slack with insights about what contributed to the change.
products:
  - Tableau Next
release: "264"
---
# Get Tableau Next Data Alerts from Agentforce in Slack

When you create data alerts by using Agentforce, your alerts appear under Notifications in Tableau Next. And with help from an admin, you can also receive data alerts in Slack. When the conditions of the alert are met, Agentforce sends an alert to Tableau Next and Slack with insights about what contributed to the change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55467e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55467e56 ">To receive data alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55467e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

To use Data Alerting, an admin must [Enable Slack for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&language=en_US).

1. From Tableau Next, open a metric or semantic data model (SDM) that you want to receive notifications for.
2. Click the Agentforce button ![Agentforce icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/agentforce_icon.png) to open the Agentforce panel.
3. [Ask Agentforce to create a data alert](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&language=en_US).

You can view, test, or delete your data alerts from Tableau Next. For more information, see [Manage Data Alerts in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_edit.htm&release=264.0.0&type=5 "When you receive a data alert, click the notification to view more information about the alert or log in to Tableau Next to manage your alerts. If the alert was sent by Agentforce or by Tableau Next model context protocol (MCP) in Slack, you can also ask follow-up questions. Depending on the type of alert, notifications are sent to desktop, mobile, or Slack. You can modify or delete your alerts at any time.").