---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68737bee7abe29876629f06f88e2645f85e0644c082a82c36f5b4e804ceeca2e
title: Configure Complaint Alerts on Slack by Using the Prebuilt Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_complaint_mgmt_customize_flow_for_slack_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_customize_flow_for_slack_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b327d109328681848c0023dfc140d44598f9694d9b02ed84deba5da741efe3c5
description: Create a flow by using the prebuilt flow template, Send Slack Notification to Complaint Owner. Customize the flow according to your business requirements.
products:
  - Financial Services
release: "264"
---
# Configure Complaint Alerts on Slack by Using the Prebuilt Flow Template

Create a flow by using the prebuilt flow template, Send Slack Notification to Complaint Owner. Customize the flow according to your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled and Omnistudio Managed Package Runtime setting is turned off.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d145536e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145536e62 ">To customize the prebuilt flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145536e62 ">
              <p>Financial Services Cloud Extension OR FSC Service permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

The flow template includes the logic to send a Slack message to the complaint record owner when the owner of the public complaint record is updated, and the complaint's priority is High or Medium. If the complaint owner can't be reached via Slack due to a missing Slack ID or message failure, it sends an email to notify the owner of the complaint details.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Send Slack Notification to Complaint Owner**.
3. Click **Save as New Flow**.
4. Enter the label, API name, and description, and save the changes.
5. To update the Salesforce workspace ID in the flow, go to Toolbox, and edit the WorkspaceId constant, and copy your Slack workspace ID in the value field. To get the Slack Workspace ID:
    1. Click your Slack workspace name in the sidebar.
    2. Locate your workspace's Slack URL below the workspace name. For example, app.slack.com
    3. Open Slack in a web browser by using the Slack URL.
    4. After the page loads, the URL is in this format: `* https://app.slack.com/client/TXXXXXXX/CXXXXXXX`
    5. Your workspace ID is the string beginning with T.
6. Save the changes.
7. To update the OrgWideEmailAddress.
    1. Find the Send Email action element in the flow, and edit it.
    2. In the Configure Sender Details section, enter the OrgWideEmailAddress.
        
        Select the email address from the list of configured orgwide default email addresses. This email is used as the sender for all outgoing complaint owner notifications.
    3. Save the changes.
8. To update the Slack app details in the Send Slack Message action element:
    1. Find the Send Slack Message action element in the flow, and edit it.
    2. In the Set Connection Values for Slack section, select the relevant Slack app name.
    3. Save the changes.
9. The flow includes a decision element that checks if the complaint priority is high or medium, and then sends the Slack message. To modify this decision element logic according to your business requirements:
    1. Find the decision element in the flow, and edit it.
    2. Save the changes.
10. By default, the flow is triggered only when the complaint owner changes. You can modify the trigger conditions according to your business requirements.
11. Save your changes and activate the flow.