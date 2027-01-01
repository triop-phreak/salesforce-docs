---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c644bb63fee797b0dbd38d4092cf9ee6867a6f70f671f786e161c319ced2dfa
title: Create a Care Plan from Care Gaps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_create_care_plan_from_care_gaps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_from_care_gaps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c156ff01426f1ecc7c52b07ee9cf369d71c6b4e2fcd8011093d886563d520037
description: Create a care plan for a patient using open care gaps. If the care gaps are associated with problem definitions, you can also add goals and interventions to the care plan.
products:
  - Health
release: "264"
---
# Create a Care Plan from Care Gaps

Create a care plan for a patient using open care gaps. If the care gaps are associated with problem definitions, you can also add goals and interventions to the care plan.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93375e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93375e66 ">To create a care plan</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93375e66 ">Create access on Care Plan and Case </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93375e66 ">To use care gaps to create a care plan</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93375e66 ">Read and View All Records access on Care Gap</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the care plan user interface in the patient record page and click **New Care Plan**.
2. Select **Care Gaps** as the care plan creation method.
3. Click **Next**.
4. Select one or more care gaps.
5. Click **Next**.
6. Enter the care plan name.
7. Optionally, select the start date and end date.
8. Specify the case number and the clinical service request name that you want to map to the care plan.
9. If you selected a care gap that has a problem definition with hierarchy, expand that care gap.
10. Select the goals and interventions you want to add to the care plan.
11. Click **Save**.

You see the newly created care plan at the top of the list in the care plan interface. When you expand the care plan, you see the associated care gaps.