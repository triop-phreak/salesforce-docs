---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0ff865208edd4305c5258346f86fa3aef71587b7c062c1de217f81b7c89de17
title: Define Product Eligibility for Rebate Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_define_product_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_define_product_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c437c712ffdb29a564a46b4a831ed07f135b5f68255c3aa99aec3923e1bd45c2
description: To define when an advanced rebate applies to a product or a list of products, configure a filter on the program rebate type. The calculation engine uses this filter in Data Cloud to include or exclude specific transactions from the accrual and payout calculations.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Define Product Eligibility for Rebate Types

To define when an advanced rebate applies to a product or a list of products, configure a filter on the program rebate type. The calculation engine uses this filter in Data Cloud to include or exclude specific transactions from the accrual and payout calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9077e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9077e63 ">To define a product filter</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9077e63 ">Rebate and Accrual Management Advanced Admin permission set.</td>

          </tr>
        </tbody>
      </table>

1. On the Product Filter Type field, select an option.
    - Include Products: Only transactions containing these products are processed by the Data Cloud engine.
    - Exclude Products: Transactions containing these products are ignored during calculation.
2. Click **Save**.
3. Click the **Related** tab on the Program Rebate Type record.
4. In the Included or Excluded Products related list, select an option.
    - Add Product: Adds one product at a time.
    - Add Product List: Adds a list of products.
    - Delete All: Deletes all products in the Included or Excluded Products list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Ensure that eligibility criteria fields are selected in the Transaction Journal datasource node and flow through all join nodes to the Writeback to Accrual and Payout Input Ingest DLO node in your cloned Data Preparation DPE.