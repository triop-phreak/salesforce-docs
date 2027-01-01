---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25271a8bcdad1d8ca0daabcb17ab28b8188d3989b73c2345a9e2ce33b9da0e08
title: Get to Know the Referral Management Action Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_action_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_action_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc9f1ff832fef42466ce5eb43c5d7c64db20fd95be5e4d1122c9ee5f787507c
description: Track the progress of a referral from intake to completion by using action plans. Each referral clinical service request (CSR) gets an action plan that shows which tasks are complete and which still require attention, giving intake coordinators full visibility into a referral's state without manually parsing status fields.
products:
  - Health
release: "264"
---
# Get to Know the Referral Management Action Plan

Track the progress of a referral from intake to completion by using action plans. Each referral clinical service request (CSR) gets an action plan that shows which tasks are complete and which still require attention, giving intake coordinators full visibility into a referral's state without manually parsing status fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The CSR Status, CSR Status Reason, and action plan work together to provide intake coordinators with a comprehensive view of a referral's progress: the Status reflects the overall stage, the Status Reason explains why it's in that status, and the action plan tracks the individual tasks required for completion.

## Referral Management Action Plan Template

Health Cloud includes a ready to use action plan template for referral management. The template covers the full referral lifecycle, from case creation through appointment completion. The system creates tasks with a default status of Not Started. The flow orchestrator and its subflows update task statuses automatically as the referral progresses; intake coordinators can also update tasks manually. You can clone the built-in template and modify it to meet your organization's requirements.

The built-in action plan template for referral management includes 18 tasks. All tasks default to Not Started. Tasks marked Optional appear in the template, but you can deactivate them if they don't apply to your workflow.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip To mofidy the template, [clone it](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_clone_templates.htm&language=en_US), and then update and use the cloned version.

   
| Action Plan Task Item | Required? | How is the Task Completed | When is the Task is Completed? |
| --- | --- | --- | --- |
| Create Case | Yes | Automatically | When a case is created for the clinical service request. |
| Verify Visit Type | Yes | Automatically | After the Use BRE Rules to Update CSR Status flow runs. |
| Confirm Member Plan | Yes | Automatically | If a member plan record exists after the Use BRE Rules to Update CSR Status flow runs. |
| Review Health Conditions | No | Automatically | If a health condition record exists. |
| Confirm Health Diagnosis | No | Automatically | If a health diagnosis record exists. |
| Confirm Patient Details for Eligibility and Benefits Verification | Yes | Automatically | If all required patient details are present, such as: first name, last name, date of birth, and address. |
| Confirm Payer Details for Eligibility and Benefits Verification | Yes | Automatically | If the payer source system identifier is present. |
| Confirm Provider Details for Eligibility and Benefits Verification | Yes | Automatically | If the provider's National Provider Identifier (NPI) is present. |
| Run Eligibility and Benefits Verification | Yes | Automatically | The Eligibility and Benefits Verification API call runs, setting this task to In Progress. The task completes when the API response is received and records are created. |
| Verify Prior Authorization Requirement | Yes | Automatically | The Infinitus API call runs, setting this task to In Progress. The task completes when a response is received, which can take up to 24 hours. |
| Specify EHR Patient Identifier | No | Manually | An intake coordinator manually marks this task complete after confirming that the patient is registered in the EHR and an identifier record exists in Health Cloud. |
| Submit Prior Authorization | No | Manually | An intake coordinator manually marks this task complete. Providers submit prior authorizations through the EHR, so the task doesn’t complete automatically. |
| Complete Prior Authorization | No | Manually | An intake coordinator manually marks this task complete after verifying that the prior authorization is complete in the EHR. |
| Contact Provider for Missing Information | No | Automatically | The Referral Outreach Patient flow or the Referral Outreach Provider flow sends a missing information message to the patient and provider. |
| Notify Patient of Referral Decision | Yes | Automatically | The Referral Outreach Patient flow sends a referral decision message to the patient. |
| Notify Provider of Referral Decision | Yes | Automatically | The Referral Outreach Provider flow sends a referral decision message to the provider. |
| Book Appointment | Yes | Automatically | A service appointment or service appointment group is created for the clinical service request. |
| Complete Appointment | Yes | Automatically | When the Synchronize Appointment and CSR Statuses flow updates the clinical service request status to Completed. |

## Get Started

To start using the Referral Management action plan, complete the action plan setup steps in the Basic Clinical Service Request Setup section of Referral Managengement Settings in Setup.

#### See Also

- [_Salesforce Help_: Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_action_plans_overview.htm&language=en_US)