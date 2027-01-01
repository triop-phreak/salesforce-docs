---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23341f9c81aa678f7cfba8f0688058634274d40e03b2240088c81354251cb93
title: Create an Enhanced Care Plan from Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_create_care_plan_with_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_with_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5d24b4b769c88edcde66c92b255fee097040f5ec6aa6f7357abda47df5e9186
description: Create care plans from completed assessments using an OmniScript flow. When you use this work flow, Integrated Care Management gives you recommendations for what problems, goals, and interventions you should add in the care plan.
products:
  - Health
release: "264"
---
# Create an Enhanced Care Plan from Assessments

Create care plans from completed assessments using an OmniScript flow. When you use this work flow, Integrated Care Management gives you recommendations for what problems, goals, and interventions you should add in the care plan.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95294e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d95294e69 ">To use an assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Read and View All Records permission on Discovery Framework objects</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Industries Assessment permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d95294e69 ">To create a care plan</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Create permission on Care Plan and Case</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Read and View All Records permissions on Care Plan Templates, Care Plan
              Template Problem, Care Plan Template Goal, Problem Definition, Goal Definition,
              Problem Goal Definition, Action Plan Template</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d95294e69 ">To add a condition</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Create permission on Health Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Read and View All Records permissions on Care Plan Template Problem, Problem
              Definition, Goal Definition, and Problem Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d95294e69 ">To add a social determinant</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Create permission on Care Barrier</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Read and View All Records permissions on Care Plan Template Problem, Problem
              Definition, Goal Definition, Problem Goal Definition, and Care Barrier Type</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d95294e69 ">To add a goal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Create permission on Goal Assignment</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Read and View All Records permissions on Care Plan Template Goal, Goal
              Definition, and Problem Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d95294e69 ">To add an Intervention</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Create permission on Action Plan, Action Plan Item, Task</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95294e69 ">Read and View All Records permissions on Action Plan Template, Action Plan
              Template Item, and Task</td>

          </tr>
        </tbody>
      </table>

Before you start, complete at least one assessment with the patient or member.

1. Open a patient account, case, or clinical service request record page and navigate to the care plan interface.
    
    If you can’t find the care plan interface, talk to your Salesforce admin for help.
2. Click **New Care Plan**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip If you’re working with MCG assessments, you can also launch the care plan creation workflow by clicking **New Care Plan** on the assessment completion screen.
3. Select **Assessments** as the care plan creation method.
4. Click **Next**.
5. Select the assessments you want to use for recommendations and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you’re creating a care plan from MCG assessments, you can select only one assessment.
6. Enter a name for the care plan.
7. Select a start date and end date.
8. Specify the case number and the clinical service request name that you want to map to the care plan.
9. Select the appropriate conditions, social determinants, goals, and interventions from the recommendations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note To download SEND interventions from MCG, click the Download button next to the intervention. When you download a SEND intervention on the problems, goals, and interventions selection screen while creating a care plan, you can find the file in the person account’s related list. When you download a SEND intervention from the care plan interface, you can find the file in the care plan’s related list and your browser downloads.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can’t edit the labels and descriptions of the problems, goals, and interventions recommended by MCG.
10. Save the care plan.

You now have a care plan with some problems, goals, and interventions. In case you want to add more components to the care plan that weren’t recommended, see the next few pages.