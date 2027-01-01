---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48e657eacb720edd728e4a561902765d583782e3910f16ddd960a3e4521f86ce
title: Assign Colors for New Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_assign_colors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_assign_colors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06393fc6902e81877a5f802228b3479f5a1d592193cf8f9c6616e6d53de8b3dc
description: Assign a color to each new phase picklist value so it displays as the correct promotion bar color on the Trade Calendar.
products:
  - Consumer Goods
release: "264"
---
# Assign Colors for New Picklist Values

Assign a color to each new phase picklist value so it displays as the correct promotion bar color on the Trade Calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123105e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">To add an attribute to a promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">To add the new attribute to the Promotion UI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">To add new colors to the Color Codes Set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">To assign colors to each value of the new attribute:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">To open and view Trade Calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123105e60 ">Account Manager</td>

          </tr>
        </tbody>
      </table>

After you add picklist values and define colors for picklist value sets, assign colors to the picklist values. You can also edit the colors assigned to an existing picklist value.

If you delete any phases, make sure to also delete the color assignments associated with those phases. You can have only one phase picklist value for a sales org.

1. From Setup, in the Quick Find box, enter Custom Code, and then click **Custom Code**.
2. Click **Custom Settings**.
3. For Color Schema, click **Manage**.
4. To add an entry for a picklist value, click **New**.
5. Enter a name.
6. Enter the color code in RGB format.
7. In Field Name, enter Phase\_\_c.
8. Enter a sales org.
9. Enter the required color transparency and the value that’s shown in the Trade Calender color legend.
    
    Changes in transparency might make the same color appear different.

To test the changes, open a promotion, change the phase, and save. If you change the color for an existing entry, update all existing promotions. You can update promotions either by opening the promotions in Trade Calendar or by running the promotion calculation batch process.