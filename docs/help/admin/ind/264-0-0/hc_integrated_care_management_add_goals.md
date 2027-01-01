---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b166cbca8203069d136b331ff452e998b71e5d05461c091b22d6fd2070fab94
title: Add Goals to an Existing Care Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_add_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 960899e1e9d2f6c64a3966bf199dbb83f47c26a5d215394ccee639f9591b85eb
description: You can add more conditions to an existing care plan from the care plan interface on the patient account, case, or clinical service request record page.
products:
  - Health
release: "264"
---
# Add Goals to an Existing Care Plan

You can add more conditions to an existing care plan from the care plan interface on the patient account, case, or clinical service request record page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123623e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d123623e66 ">To add a goal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123623e66 ">Create permission on Goal Assignment and Goal Assignment Detail</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123623e66 ">Read and View All Records permissions on Care Plan, Health Condition, and Goal
              Definition</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the patient account, case, or clinical service request record page and go to the care plan interface.
    
    If you can’t find the care plan interface, talk to your Salesforce admin for help.
2. In the Actions menu of the appropriate care plan, condition, or social determinant, click **Add Goal**.
3. Enter a description.
    
    This text is displayed on the care plan interface as the goal’s name. So, keep the value in this field short.
4. If the goal you’re adding already has a goal definition in the PGI library, select that problem definition.
5. Set a priority and status.
6. Select a start date and due date.
7. Specify the progress of the goal.
8. Specify the sort order of the goal.
9. Select the person that the goal is assigned to.
10. Click **Add**.

Now that you’ve added a goal, consider adding a few interventions to the care plan.