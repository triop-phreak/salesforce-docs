---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b0837d0eca4f049181a4db753bd46e4445768b2a88abe74e1cf84fa0d858f04
title: Add Values to Asset Status Picklist (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_add_asset_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_add_asset_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac21b046e1d1166c5016f2a75a7b0d2c71767fa05f8ab62757a9b3be89827622
description: You can manually enhance the Asset object by adding picklist values to the Asset Status picklist.
products:
  - Consumer Goods
release: "264"
---
# Add Values to Asset Status Picklist (Enhanced Model)

You can manually enhance the Asset object by adding picklist values to the Asset Status picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14589e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e64 ">To add values to assets picklist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for assets, go to Fields & Relationships, and then perform these steps.
    
    1. Click **Status**.
    2. In the Asset Status Picklist Values section, click **New**.
    3. Add these picklist values.
    
    - Active
    - Inactive
    - Damaged
2. For Record Type Name, select **Asset Custom**.
3. Save your changes.