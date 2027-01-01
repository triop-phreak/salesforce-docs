---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7fbca3b392169ba3aa0897d73ed7f950c7f0e322467aa0a73fdd3b489165a82
title: Add Interventions to a Care Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_action_plan_template_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_action_plan_template_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5075977a51741b48f81b062b97c43c75474d4a50f67edefbfb1d0b598e06c6ff
description: Add interventions to your care plan template by creating an action plan template assignment record. This record references an action plan template with the required interventions and the problem, goal, or care plan template where they’re required. Make sure you've published the care plan template.
products:
  - Health
release: "264"
---
# Add Interventions to a Care Plan Template

Add interventions to your care plan template by creating an action plan template assignment record. This record references an action plan template with the required interventions and the problem, goal, or care plan template where they’re required. Make sure you've published the care plan template.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250972e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250972e66 ">To assign an action plan template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250972e66 ">Create access for Action Plan Template Assignment</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250972e66 ">To edit an action plan template assignment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250972e66 ">Edit access for Action Plan Template Assignment</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Template Assignments**.
2. Click **New**.
3. In the **Associated Object** field, select a problem definition, goal definition, or care plan template where you want to add interventions
4. In the **Action Plan Template Version** field, select the action plan template with the interventions you want to add to your template. You must select an action plan template whose associated object is the same as the action plan template's target object.
5. Save your assignment.

That’s it; you’ve now created a care plan template with problems, goals, and interventions.