---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 472b526d6cd4e57bbc21fd30b1e8e87344ac1e7a9cf001e2f4fe894b2154b196
title: Add a Picklist Filter to the Link Tactic Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_picklist_link_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_picklist_link_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 519eeabbfdbddde9b6ca64aa396b565abdbb4ef7dfa1d83a731de512f71719e8
description: This example explains how to add a picklist filter to the Link Tactic page.
products:
  - Consumer Goods
release: "264"
---
# Add a Picklist Filter to the Link Tactic Page

This example explains how to add a picklist filter to the Link Tactic page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109168e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109168e66 ">To add a picklist filter to the Link Tactic page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109168e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a query parameter.
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query Parameters, click **Manage Records**.
    3. Click **New**.
    4. For label, enter amount query par.
    5. To take the value of the UI filter, select the parameter type as **UI Driven**.
    6. In Parameter Order, enter 13.
    7. For query definition, select **Filtered Tactic Selection Query**.
    8. Save your changes.
2. Create a query condition.
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query Conditions, click **Manage Records**.
    3. Click **New**.
    4. For label, enter amount query con.
    5. Select **Active**.
    6. Enter your org’s namespace prefix.
    7. For query definition, select **Filtered Tactic Selection Query**.
    8. In Condition Text, enter Amount\_\_c in ({13}.
        
        For this filter, add the condition that references the Query Parameter Order field values.
    9. Save your changes.
3. Create a query user interface.
    
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query UI, click **Manage Records**.
    3. Click **New**.
    4. For label, enter Amount.
    5. In Display Order, enter 9
    6. Enter your org’s namespace prefix.
    7. For query definition, select **Filtered Tactic Selection Query**.
    8. Select the UI Type as **Multi-Select Picklist**.
    9. For Control Inclusion/Exclusion, select **amount query con**.
    10. Select **Visible**.
    11. To fill the filter with the result data of the grid, select **Use Client Side Data Source**.
    12. For UI Output Parameter, select **included query par.**
    13. In Client Side Data Source Field Name, enter Amount\_\_c.
        
        Ensure that the Amount field is added in the Filtered Tactic Selection Columns fieldset.
    14. Save your changes
    
    You can see the Amount picklist filter at the top of the Link Tactic page.