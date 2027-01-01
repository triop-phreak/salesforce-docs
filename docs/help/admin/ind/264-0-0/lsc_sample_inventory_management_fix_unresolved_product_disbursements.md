---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 530b6ee9ec43904cba01107b1bf13216ffd71c9410c8e06542a6d592c0852e11
title: Fix Unresolved Product Disbursements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_fix_unresolved_product_disbursements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_fix_unresolved_product_disbursements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f012ea924cb4342c6772ce9494f69b0a91f0ee0254e75098c38806414738f4a
description: Sample Inventory Management helps you to go forward with sample drops even when you have insufficient inventory on record, but sufficient inventory at hand.
products:
  - Life Sciences
release: "264"
---
# Fix Unresolved Product Disbursements

Sample Inventory Management helps you to go forward with sample drops even when you have insufficient inventory on record, but sufficient inventory at hand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163294e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163294e68 ">To resolve disbursements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163294e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure your admin configures the custom action button to resolve disbursements.

1. From the App Launcher, find and select **Product Disbursement**, and select the record that requires resolution.
2. Select the custom action button your admin configured to resolve disbursements.

#### See Also

- [Add a Quick Action Button for Resolving Disbursements](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_action_button_resolve_disbursement.htm&release=264.0.0&type=5 "Add a button to make it easy to resolve disbursements. In Sample Inventory Management, you can get samples disbursements first, and address the unresolved disbursement records later. This scenario arises when a user hasn't acknowledged the samples they're received, and so they’re in possession of the quantity required to make a disbursement, but the system count shows otherwise. Sample Inventory Management enables users to perform the disbursement, but the Product Disbursement record is created with a warning and the system temporarily pauses the update of the Product Batch Item’s Remaining Quantity and Product Item’s Quantity On Hand fields. The user must acknowledge the received inventory and resolve the disbursement.")