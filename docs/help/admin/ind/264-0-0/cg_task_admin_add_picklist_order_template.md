---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3116df61009979905df7c12ae1899c1396a50c81a9f2996129ccab4c153ec57
title: Add Picklist Values to the Order Template Object (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_picklist_order_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_order_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 816fe8960d8cbcd9022ba537080f8141e24aef36c67cf1e0b950d56888307dd2
description: Make sure that you have the required picklist values for the Compute Price field in Order Template.
products:
  - Consumer Goods
release: "264"
---
# Add Picklist Values to the Order Template Object (Enhanced Model)

Make sure that you have the required picklist values for the Compute Price field in Order Template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114293e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114293e63 ">To add picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114293e63 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager settings for order template, go to **Fields & Relationships**.
2. Select **Compute Price**.
3. Check the Inactive Values section:
    - If picklist values 4 and 5 are available, then click **Activate**.
    - If picklist values 4 and 5 aren't available, then click **New** and add picklist values 4 and 5. Select all the record types and save your changes.