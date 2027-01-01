---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 214b08bbc70da7262db8bd33541e8761b19135175656cb918f82635d85aa3ffe
title: Configure Slack Notifications Using a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_configure_slack_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_slack_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f68ac5b439c13d52e63f900659beab826f86e78a07c19b575777ee68f70329ff
description: Send out-of-adherence notifications to Slack by adding and configuring the Send Slack Message action in your Salesforce flow.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Slack Notifications Using a Flow

Send out-of-adherence notifications to Slack by adding and configuring the Send Slack Message action in your Salesforce flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119020e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119020e69 ">To edit and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119020e69 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Go to Setup, in the Quick Finder enter Flows.
2. Open the Out of Adherence Slack Trigger Flow created earlier.
3. Under the Out of Adherence outcome, click the **+** below Send Custom Notification.
4. Select **Action**, search for Send Slack Message, and enter Send Adherence Alert to Slack.
5. To configure Slack action, specify these details:
    
      
    | Field | Listed Value | Resource Value |
    | --- | --- | --- |
    | Slack App | Select Service Cloud for Slack | Select Resource, and enter the ID of the Slack app. |
    | Slack Workspace | Select the connected workspace | Select Resource, and enter the workspace ID that starts with T. |
    | Execute Action As | Select Slack App | Select Slack App |
    | Slack Conversation ID | Enter the channel ID that starts with C | Enter the channel ID that starts with C |
    | Slack Message | Select SlackAdherenceAlert | Select Resource > Text Templates > SlackAdherenceAlert |
6. Click **Done**.
7. Save the flow, and then select **Activate**.

The active flow detects a status mismatch, sends the Salesforce desktop notification, and posts `SlackAdherenceAlert` in `#adherence-alerts`.