---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5558fdef26d4e96023b024095e9ad2a2afd026495c98e9eeaa3cd6f41981cba
title: Find Related Slack Conversations for Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_slack_related_conversations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_related_conversations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfaaeb4a0ab2f44db941ed9303edf998278962d27f1ec29d9fb14256492b6407
description: When a Tableau Next metric, dashboard, or viz is shared in Slack, you’re able to browse other related messages that you have access to in Slack. You can also view related conversations for metrics from the Tableau Next app.
products:
  - Tableau Next
release: "264"
---
# Find Related Slack Conversations for Tableau Next

When a Tableau Next metric, dashboard, or viz is shared in Slack, you’re able to browse other related messages that you have access to in Slack. You can also view related conversations for metrics from the Tableau Next app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53969e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53969e56 ">To share metrics in Slack: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53969e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

Ask your Slack and Salesforce admins to [Enable Slack for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&release=264.0.0&type=5 "When enabled, users can share Tableau Next links in Slack with a preview of the metric. After an admin Connects Salesforce and Slack, previews sent in Slack are displayed according to the senders’ permission access that is governed by Tableau Next. And this seamless integration between Slack and Tableau Next requires no additional apps. From Slack or Tableau Next, users can view related conversations that they have access to about Tableau Next analytics that have been shared in Slack.").

1. From a Slack direct message, channel, thread, or canvas, select the preview for a Tableau Next metric, dashboard, or viz.
2. In the right pane, open the **Conversations** tab.
3. Browse direct messages, channels, and threads that you have access to.

Or for metrics, you can see related conversations in context by viewing Slack messages that you have access to directly in Tableau Next. From the metric page, choose dropdown arrow next to the **Share** button. Choose **View Slack Messages**, and browse related Slack conversations for that metric. Then, emote or reply from either Slack or Tableau Next.