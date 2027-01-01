---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a8c36bafebe166e6e56af2f4b8c6695cbe7d1a3c54e136908ae53f41569c9c
title: Add a Field to Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_addattrtopromo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_addattrtopromo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0739e866ad70c1d812667b8998ef8938e86413d66d1efa66a6705569f816c3b
description: Before you add a filter to the Promotion Color filter of Trade Calender, add a field to the Promotion object.
products:
  - Consumer Goods
release: "264"
---
# Add a Field to Promotion

Before you add a filter to the Promotion Color filter of Trade Calender, add a field to the Promotion object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67028e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">To add values to the Phase picklist of promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">To add colors to the Color Codes Set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">To assign colors to the new phases or edit the colors for existing phases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">To update promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">To open and view Trade Calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67028e60 ">Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and then find and select **Promotion**.
2. Click **Fields & Relationships**.
3. To create a picklist, click **New**, and then enter a name, such as Mechanic, for the picklist.
4. Enter the values for the picklist.
    
    For example, you can enter these values for Mechanic:
    
    - TPR
    - Multibuy
    - Feature
    - Loyalty
5. Save your changes.