---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d216851839ab583a51ab662626c102592b4bcec4f9cc191b2370ab73da97269e
title: Create an Enhanced Care Plan Using Care Plan Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_create_care_plan_with_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_with_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e32c18be4b207cab09591b3145291dbe9c102968bf3ee1b7b21e80b522cd2ce
description: Create care plans from care plan templates using an OmniScript flow. When you use this work flow, Integrated Care Management gives you recommendations for what problems, goals, and interventions you should add in the care plan based on the selected templates.
products:
  - Health
release: "264"
---
# Create an Enhanced Care Plan Using Care Plan Templates

Create care plans from care plan templates using an OmniScript flow. When you use this work flow, Integrated Care Management gives you recommendations for what problems, goals, and interventions you should add in the care plan based on the selected templates.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232180e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d232180e69 ">To use a care plan template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Read and View All Records permission on Care Plan Template, Care Plan Template
              Problem, Care Plan Template Goal, Problem Definition, Goal Definition, Problem Goal
              Definition, Action Plan Template</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Industries Assessment permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d232180e69 ">To create a care plan</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Create permission on Care Plan and Case</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Read and View All Records permissions on Care Plan Template, Care Plan Template
              Problem, Care Plan Template Goal, Problem Definition, Goal Definition, Problem Goal
              Definition, Action Plan Template</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d232180e69 ">To add a condition</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Create permission on Health Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Read and View All Records permissions on Care Plan Template Problem, Problem
              Definition, Goal Definition, and Problem Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d232180e69 ">To add a social determinant</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Create permission on Care Barrier</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Read and View All Records permissions on Care Plan Template Problem, Problem
              Definition, Goal Definition, Problem Goal Definition, and Care Barrier Type</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d232180e69 ">To add a goal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Create permission on Goal Assignment</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Read and View All Records permissions on Care Plan Template Goal, Goal
              Definition, and Problem Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d232180e69 ">To add an Intervention</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Create permission on Action Plan, Action Plan Item, Task</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232180e69 ">Read and View All Records permissions on Action Plan Template, Action Plan
              Template Item, and Task</td>

          </tr>
        </tbody>
      </table>

1. Open a patient account, case, or clinical service request record page and navigate to the care plan interface.
    
    If you can’t find the care plan interface, talk to your Salesforce admin for help.
2. Click **New Care Plan**.
3. Select **Care Plan Templates** as the care plan creation method.
4. Click **Next**.
5. Select the templates that you want to use for recommendations and click **Next**.
6. Enter a name for the care plan.
7. Select a start date and end date.
8. Specify the case number and the clinical service request name that you want to map to the care plan.
9. Select the appropriate conditions, social determinants, goals, and interventions from the recommendations.
10. Save the care plan.

You now have a care plan with some problems, goals, and interventions. In case you want to add more components to the care plan that weren’t recommended, see the next few pages.