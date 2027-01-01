---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e1f640a26681d74d2f9c3aac5109c73ee9ab238ee7d3ad4ad4f1805b405755
title: Add a Checkbox Filter to the Link Tactic Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_checkbox_link_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_checkbox_link_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d898d7f251c818932f6f93141b64742f9cbe2c7039e68157bcd77be2a22001
description: This example explains how to add a checkbox filter in the Link Tactic page.
products:
  - Consumer Goods
release: "264"
---
# Add a Checkbox Filter to the Link Tactic Page

This example explains how to add a checkbox filter in the Link Tactic page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27504e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27504e66 ">To add a checkbox filter to the Link Tactic page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27504e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a query parameter.
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query Parameter, click **Manage Records**.
    3. Click **New**.
    4. For label, enter included query par.
    5. Select a parameter type as **UI Driven**.
    6. In Query Parameter Order, enter 14.
    7. For query definition, select **Filtered Tactic Selection Query**.
    8. Save your changes.
2. Create a query condition.
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query Conditions, click **Manage Records**.
    3. Click **New**.
    4. For label, enter included query con.
    5. Select **Active**.
    6. For query definition, select **Filtered Tactic Selection Query**.
    7. In Condition Text, enter Included\_\_c = {14}.
        
        This is the condition for this filter that references the Query Parameter Order field value.
    8. Save your changes.
3. Create a query user interface.
    
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query UI, click **Manage Records**.
    3. Click **New**.
    4. For label, enter Included.
    5. In Display Order, enter 8
    6. For Query Definition, select **Filtered Tactic Selection Query**.
    7. Select the UI Type as **Checkbox**.
    8. To select the checkbox by default, enter the default value as TRUE.
    9. For UI Output Parameter, select **included query par.**
    10. For Controls Inclusion/Exclusion, select **included query con** and then select **Visible**.
    11. Save your changes
    
    You can see the Included checkbox at the top of the Link Tactic page.