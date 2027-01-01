---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c8552c9dd0b44f51dff35adf9146f9f2c88ae9d4643adbeff00d3e54cd73f53
title: Set Up Multichannel Alerts for SLA Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_milestone_multichannel_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_milestone_multichannel_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc67c98d2881964769ee67701f2e5161d5b3b320e45f514d36d2c09359d39ff
description: Alert your reps, supervisors, and admins through Slack, email, in-app notifications, or Microsoft Teams when an SLA milestone changes on a case, incident, problem, or work order. Choose which events trigger a notification, who receives it, and what it says.
products:
  - Service Cloud
release: "264"
---
# Set Up Multichannel Alerts for SLA Milestones

Alert your reps, supervisors, and admins through Slack, email, in-app notifications, or Microsoft Teams when an SLA milestone changes on a case, incident, problem, or work order. Choose which events trigger a notification, who receives it, and what it says.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d96245e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96245e57 ">To create and manage notifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96245e57 ">Notifications Designer</td>

          </tr>
        </tbody>
      </table>

Turn on Entitlements in your org, and set up an SLA policy with at least one milestone. Slack and Microsoft Teams notifications require an add-on license in Professional edition, and the Service Cloud for Slack or Service Cloud for Teams app in all editions.

1. Create a notification for each SLA event you want to alert on, such as a warning and a violation.
    1. From Setup, enter Multi-Channel Notifications in the Quick Find box, then select **Multi-Channel Notifications**.
    2. Click **New**, name the notification, and set Reference Object to the parent object and Usage Type to **SLA**.
    3. Choose a channel, such as **In-App Console**, select a recipient, and write the title and body.
        
        Use the merge field picker to add milestone, entitlement, and record details to the title or body.
    4. Click **Activate**, and repeat these steps for each additional notification you want.
2. Attach your notifications to a milestone on an SLA policy.
    1. Open or create the policy, add a milestone, and click the milestone's name on the Milestones list view.
    2. Click **Add Workflow Action**, select **Multi-Channel Notification**, and attach the notifications you created.

After a case uses that policy, Salesforce queues the actions automatically. Reps get the warning notification as the milestone approaches breach, the violation notification when it goes overdue, and the completion notification when the milestone is marked complete.