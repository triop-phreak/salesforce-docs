---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81bb737174ae770d0c51ea0dd1c2b95f07d03bcb27c4bf3ff4662ec7d4be2300
title: Set Up a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_set_up_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9329deb40b9e6e9198c89839ad0bc95545f20bd9b3883f970983da7a1760904
description: Integrated Care Management uses Decision Tables to process how assessment question responses and recommendations are mapped. Setting up the decision table must be the last step in your data setup for Integrated Care Management. If you map more responses and recommendations after you’ve set up a decision table, you must then refresh that decision table.
products:
  - Health
release: "264"
---
# Set Up a Decision Table

Integrated Care Management uses Decision Tables to process how assessment question responses and recommendations are mapped. Setting up the decision table must be the last step in your data setup for Integrated Care Management. If you map more responses and recommendations after you’ve set up a decision table, you must then refresh that decision table.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72408e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72408e66 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72408e66 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Decision Tables in the Quick Find box, and then select **Decision Tables**.
2. Click **New**, and select **Create Decision Table**, and then click **Next**.
3. Enter a name, API name, and description for the decision table.
    
    The API name can contain only underscores and alphanumeric characters, and must be unique in your org for this entity. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts for package installations.
4. In the Source Object field, select **Assessment Question Response Recommendation**.
5. Click **Next**.
6. In the **Assessment Question Version ID** row, select **Optional input** in the **Column Type** field, and **Equals** in the **Operator** field.
7. In the **Omni Process ID** row, select **Optional input** in the **Column Type** field, and **Equals** in the **Operator** field.
8. In the **Text Response** row, select **Optional input** in the **Column Type** field, and **Equals** in the **Operator** field.
9. In the **Recommendation Reference ID** row, select **Output** in the **Column Type** field.
10. Click **Next**.
11. Set the conditions and custom logic to **All conditions are met (AND)**.
12. Save your decision table.
13. After the decision table is created, click **Activate**.
    
    Activating the decision table can take several minutes. When the process is complete, the decision table’s status changes to **Active**.

If you map more responses and recommendations after the decision table is set up, go back to the decision table and click **Refresh**.

To increase the number of recommendations when using standard decision tables, increase the guardrail limit MaxBulkLookupInputPerDT value or leverage an Advanced Decision Table.

To learn more about Standard Decision Tables, see [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).

To learn more about Advanced Decision Tables, see [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&type=5&language=en_US).

To learn the difference between the two and understand which decision table best suits your needs, see [How to Choose Between Standard and Advanced Decision Table Types](https://help.salesforce.com/s/articleView?id=ind.bre_choosing_decision_table_type.htm&type=5&language=en_US).