---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21b1f4cf7fa8bbc7a40fd5d52f674ae7c07e37b85de703891f030cba7db75486
title: Approve or Reject a Request in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_approvals_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_approvals_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8aaf0c8f34800e79f175cc04e0b801d1a8c3ac8fb5af679b5455ce8b6c53096
description: If you’re an assigned approver, you can approve or reject a request from within a Slack workspace.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Approve or Reject a Request in Slack

If you’re an assigned approver, you can approve or reject a request from within a Slack workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16385e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16385e27 ">To respond to an approval request in Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16385e27 ">Read on the associated record</td>
          </tr>
        </tbody>
      </table>

1. Under Apps in the Slack sidebar, click **Salesforce for Slack**.
2. On the Messages tab, view your approval requests.
3. Click **Approve** or **Reject**.

Slack updates the request message by replacing the Approve and Reject buttons with a confirmation message. Click **Show More** to see the request details.

For [multiple-step approvals](https://help.salesforce.com/s/articleView?id=platform.approvals_creating_approval_steps.htm&type=5&language=en_US), you can manually choose the next approver. When you approve the request in Salesforce, you’re prompted to select the next approver. If you approve the request in Slack, a message notifies you to log in to Salesforce to select the next approver.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note An approver can also approve or reject a request from within Salesforce, which then posts a notification on the Salesforce for Slack app's Messages tab in Slack. When you click the Approve or Reject button on a request message, the message updates to inform you that another user already processed the request.