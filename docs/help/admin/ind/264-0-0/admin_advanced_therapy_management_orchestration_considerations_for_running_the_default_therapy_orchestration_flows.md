---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc7eedf6ac8a79297aab854881353a9b5c4907e4a3bbe16a781ab3c5e48312de
title: Considerations for Running the Default Therapy Orchestration Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_considerations_for_running_the_default_therapy_orchestration_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_considerations_for_running_the_default_therapy_orchestration_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5134a51a0d8779784dd350617a9096b1b3498b2802b8f30240517a3d29d2351d
description: Perform prerequisite tasks before you run the default flows for therapy orchestration.
products:
  - Life Sciences
release: "264"
---
# Considerations for Running the Default Therapy Orchestration Flows

Perform prerequisite tasks before you run the default flows for therapy orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

To run the default orchestration flow, configure these items:

- Associate the work procedure with a care program record.
- Set the care program record’s category to advanced therapy.
- Override the Evaluate Step and Task Completion Status flow.

To generate runtime records, clone the Generate Work Order Steps for Patient Intake sample flow or the Generate Work Order Steps for Apheresis sample flow. Associate the cloned flow with the corresponding work procedure step record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Starting from Winter ‘24, you can’t view or add new data in the Associated Flow Name field on the Work Procedure Step object. You can continue executing the Generate Work Order Steps for Patient Intake and Generate Work Order Steps for Apheresis flows using data that was stored in the Associated Flow Name field before Winter ‘24. However, this approach isn’t recommended. Instead, create records for substages in a therapy stage using Work Type Step records, and associate an action plan template with the work type step to create therapy tasks.

- **[Set the Care Program Category for Advanced Therapies](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_set_care_program_type.htm&release=264.0.0&type=5)**  
    Therapy Orchestration only works for specialized care programs like advanced therapies. To ensure users can implement orchestration workflows for an advanced therapy care program,configure the Category field in the care program record.
- **[Associate a Work Procedure with a Care Program for Advanced Therapies](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_associate_a_work_procedure_with_a_care_program.htm&release=264.0.0&type=5)**  
    To run the therapy orchestration flows, first link a work procedure record to an advanced therapy care program record.
- **[Override the Therapy Orchestration Evaluation Flow](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_activate_the_therapy_orchestration_evaluation_flow.htm&release=264.0.0&type=5)**  
    The evaluation flow checks whether all the tasks in a step are complete. Based on the result of the evaluation flow, the orchestration flow determines whether to move on to the next step in the orchestration. But the evaluation flow only checks for tasks owned by the current user. To run the evaluation flow in the context of the system rather than in the context of a user, you must clone and override the original evaluation flow.