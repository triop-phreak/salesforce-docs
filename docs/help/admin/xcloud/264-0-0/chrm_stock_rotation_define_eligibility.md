---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e04594cd4cfd9d4122a5f32dc135e7cfaa4c221190815a7a5addb97bf5ab354d
title: Define Stock Rotation Incentive Eligibility Using Rebate Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_define_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_define_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ae4fe0c95e8efcb5bf5248f1198179e6486406dc444427f3ce5a6d47b25516e
description: To define when a rebate applies to a product or a list of products, create a rebate type and define a filter on the program rebate type.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Define Stock Rotation Incentive Eligibility Using Rebate Type

To define when a rebate applies to a product or a list of products, create a rebate type and define a filter on the program rebate type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23602e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23602e63 ">To define the filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23602e63 ">Stock Rotation Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Program Rebate Types**.
2. Click **New**.
3. Enter the details such as name, status, and rebate program.
4. On the Product Filter Type field, select an option.
    1. Include Products: Includes only the products listed in the related list.
    2. Exclude Products: Includes all products except those in the related list.
5. Click **Save**.
    
    A Program Rebate Type record is created.
6. Click the **Related** tab on the Program Rebate Type record.
7. In the Included or Excluded Products related list, add your items using **Add Product** or **Add Product List**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note If no products are selected, all products are eligible by default.