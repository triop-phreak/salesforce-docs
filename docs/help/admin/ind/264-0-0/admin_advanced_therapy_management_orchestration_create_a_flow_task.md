---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d376eef93d255cfef4eada51be769c938852411fe652d5f51d28bf04330b9b60
title: Create a Task Flow for Action Plan Templates in Advanced Therapies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_create_a_flow_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_a_flow_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b46217abc8f17cca0a4a656df6062c2e27dc60f0d762c0e1ee8948c20dce011
description: Help stakeholders in a therapy step perform actions by adding flows to action plan templates and assigning the flows to participant roles.
products:
  - Life Sciences
release: "264"
---
# Create a Task Flow for Action Plan Templates in Advanced Therapies

Help stakeholders in a therapy step perform actions by adding flows to action plan templates and assigning the flows to participant roles.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65744e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65744e66 ">To create action plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65744e66 ">
              <p>Industries Visit permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Advanced Therapy
                Orchestration permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When you create or customize a flow that you want to reference in a task flow, make sure it has the `assessmentTaskId`, `carePgmEnrolleeWkOrdStepId`, and the `careProgramEnrolleeId` input parameters.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Select the appropriate action plan template.
3. In Task Flows, click **Add Flow**.
4. In the Add Flow window, add the following details.
    1. Select a flow for the task.
    2. In Responsible Role, select the role you want to assign the task to.
    3. Enter a display order.
    4. If the task is mandatory, select **Required**.
        
        ![A task flow to add medication details, assigned to a doctor (responsible role), with display order 1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_orchestration_task_flow.png)
    5. Save your changes.

#### See Also

- [_Salesforce Help_: Work with Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_considerations_for_using.htm&type=5&language=en_US)