---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3ad9c6a88f064be5a4c61bd41bafadd542792b496188d5690f4aa84fdfa4534
title: Add a Milestone Action to an SLA Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_milestone_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_milestone_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd7e667d6ac587ff3ec5c796842872fb7b2b8332b225da0465ddbf23cc8e6371
description: Milestone actions are time-dependent workflow actions that occur at every step (milestone) in an SLA policy. After you create an SLA policy and add milestones to it, add milestone actions to the milestones.
products:
  - Service Cloud
release: "264"
---
# Add a Milestone Action to an SLA Policy

Milestone actions are time-dependent workflow actions that occur at every step (milestone) in an SLA policy. After you create an SLA policy and add milestones to it, add milestone actions to the milestones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156670e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156670e57 ">To add milestone actions to entitlement processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156670e57 ">
              <p>Manage Entitlements</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter SLA policy in the Quick Find box, then select **SLA Policy**.
2. Click the name of an SLA policy.
3. Click the name of a milestone on the Milestones list view.
4. If you want to add a warning or violation action, add a time trigger first. After you add a trigger, the option to add a workflow action appears. Success actions use the milestone’s time trigger.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip If you want a violation action to fire immediately after the milestone is violated, set the time trigger to 0 minutes.
5. Click **Add Workflow Action** and select an option.
    
      
    | Workflow Action | What It Does | Example |
    | --- | --- | --- |
    | Task | Create a workflow task | Create a task for a support rep to call a customer when a First Response milestone is violated. |
    | Email Alert | Create an email alert | Notify case owners when a First Response milestone on their case is near violation. |
    | Field Update | Define a field update | Update the case Priority field to `High` when a First Response milestone is near violation. |
    | Flow | Create an autolaunched flow | Send a Slack notification to support reps when a First Response milestone is near violation. The new flow created via the workflow action is only visible as long as it is associated with the milestone. Once the association is removed the flow is not available for selection again. |
    | Outbound Message | Define an outbound message | Send data about parts or services to an external system after a First Response milestone is completed. |
    | Select Existing Action | Select an existing action | Use an existing email alert to notify a case owner when their case is near violation of a first response. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Time-triggered actions only occur during your Salesforce org’s business hours. You can add up to 10 actions and 10 time triggers to each type of milestone action.