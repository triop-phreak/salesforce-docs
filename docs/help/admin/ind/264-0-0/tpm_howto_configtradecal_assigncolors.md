---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee701efbf7e54b1b88096803fbb795616576bb2b95a88d9816dc1b152e4cb840
title: Assign Colors for the New Field Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_assigncolors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_assigncolors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 193ffe27d064c29e7465e4e0e80b6fb8e4549d205c7c0a35c83b261866bbb6fa
description: After you add a field and its values, and define the color for picklist value sets, assign colors to each value of the field.
products:
  - Consumer Goods
release: "264"
---
# Assign Colors for the New Field Values

After you add a field and its values, and define the color for picklist value sets, assign colors to each value of the field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30996e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">To add values to the Phase picklist of promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">To add colors to the Color Codes Set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">To assign colors to the new phases or edit the colors for existing phases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">To update promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">To open and view Trade Calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30996e60 ">Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Code, and then select **Custom Code**.
2. Click **Custom Settings**.
3. For Color Schema, click **Manage**.
4. For all the picklist values of the field. enter these values:
    
    - Name
    - Color code in RGB format
    - API name of the field that’s used to color Trade Calendar
    - The sales org that the record is created for
    - Schema name
    - Expected transparency
    - Value that’s shown in the Trade Calendar legend

After you add the color, update existing promotions by opening the promotions in Trade Calendar or by running the promotion calculation batch process.