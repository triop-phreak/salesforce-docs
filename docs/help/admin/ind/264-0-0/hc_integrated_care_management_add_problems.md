---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5559be8c8c94a5a98c6af3beba662b9a55ec9448a060921fdd7bd9e3d1f7e7
title: Add Conditions to an Existing Care Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_add_problems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_problems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7574d0f97846bc9d296eb551e4eb16933d2b414d7572ba271e738747d16ec9c8
description: You can add more conditions to an existing care plan from the care plan user interface on the patient account, case, or clinical service request record page.
products:
  - Health
release: "264"
---
# Add Conditions to an Existing Care Plan

You can add more conditions to an existing care plan from the care plan user interface on the patient account, case, or clinical service request record page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208806e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d208806e66 ">To add a problem</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208806e66 ">Create and Edit permissions on Care Plan Detail and Health Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208806e66 ">Read and View All Records permissions on Care Plan and Problem
              Definition</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the patient account, case, or clinical service request record page and go to the care plan interface.
    
    If you can’t find the care plan interface, talk to your Salesforce admin for help.
2. In the Actions menu of the appropriate care plan, click **Add Condition**.
3. Enter a problem name and description.
4. If the condition you’re adding already has a problem definition in the PGI library, select that problem definition.
5. Select a condition code.
6. Set a severity and condition status.
7. Click **Add**.

Now that you’ve added a problem, consider adding a goal or intervention to it.