---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9149bb8a5eda5a8424d2485fe4c4f9a25bc9af87ef6421a2f95ff039dd6ab144
title: Post Approval Notifications to a Slack Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_slack_channel_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_slack_channel_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8f5ff4195aa33b9f8c8c7e78356b4426ca0f7de288437762b558e9670fcf905
description: Configure an approval step to post its notification to a specific Slack channel instead of sending it to the assigned group or queue.
products:
  - Revenue Cloud
release: "264"
---
# Post Approval Notifications to a Slack Channel

Configure an approval step to post its notification to a specific Slack channel instead of sending it to the assigned group or queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d196615e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196615e72 ">To configure an approval step's properties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196615e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Find and copy your Slack channel ID.
    1. From your Slack workspace, open a channel.
    2. To open the channel details, click the channel name at the top.
    3. In the About tab, copy the channel ID.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note If your Slack channel is private, add the Salesforce app to the channel. Private channels don't have access to Salesforce by default. See [Guide to apps in Slack](https://slack.com/help/articles/360001537467-Guide-to-apps-in-Slack).
2. Configure your approval workflow to send notifications to a Slack channel.
    1. From Setup, find and select **Flows**.
    2. Open the flow that contains your approval step.
    3. Click the step to open its properties.
    4. Set the Approver Type to Group or Queue.
    5. Specify a group or queue.
    6. Select **Send Approval Notification to Slack Channel**.
    7. In the Slack Channel ID field, enter your Slack channel's ID. For example, C01234ABC.
    8. Save and activate the flow.