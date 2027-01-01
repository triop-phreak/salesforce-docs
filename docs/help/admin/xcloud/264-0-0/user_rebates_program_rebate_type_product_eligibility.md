---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3cc15a7478c1f907052bbc81bd58376c15333718991230fa733a7fdf38183a5
title: Define Product Eligibility for Rebate Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_program_rebate_type_product_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_program_rebate_type_product_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30569860249ec279ad67dda39e6e068a3b209d25bdbe883a06944c08b6cacfbf
description: To define when a rebate applies to a product or a list of products, define a filter on the program rebate type.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Define Product Eligibility for Rebate Types

To define when a rebate applies to a product or a list of products, define a filter on the program rebate type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17067e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17067e63 ">To define a product filter</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17067e63 ">Rebate Management Admin permission set.</td>

          </tr>
        </tbody>
      </table>

1. On the Product Filter Type field, select an option.
    - **Include Products**: Includes transactions containing the products in the Included or Excluded Products related list when calculating the rebate amount.
    - **Exclude Products**: Excludes transactions containing the products in the Included or Excluded Products related list when calculating the rebate amount.
2. Click **Save**.
3. Click the **Related** tab on the Program Rebate Type record.
4. In the Included or Excluded Products related list, select an option.
    - **Add Product**: Adds one product at a time.
    - **Add Product List**: Adds a list of products.
    - **Delete All**: Deletes all products in the Included or Excluded Products list.