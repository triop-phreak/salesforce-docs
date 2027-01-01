---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85a21c361680e1352b5520497699a6acdaa9132e0a03b701a3c3945aaa5e0e52
title: Align Products with or Exclude Products from Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_align_exclude_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_align_exclude_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f174d80c50600a3992ee1aa6c220bcb3870c0e3f699f4fa63aaa1de9f9a170e
description: Configure precise and targeted product-territory alignments by using territory exclusions. When you exclude a child territory, it doesn't inherit the product alignment of its parent territory record.
products:
  - Life Sciences
release: "264"
---
# Align Products with or Exclude Products from Territories

Configure precise and targeted product-territory alignments by using territory exclusions. When you exclude a child territory, it doesn't inherit the product alignment of its parent territory record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29708e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29708e68 ">To create product alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29708e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Click **Products**, and then select **Product Alignment**.
3. Find a product by using the search field or click the arrow next to Product Hierarchy, and then select the product.
4. Align a territory with the product according to your preference. Click the checkbox next to a territory to cycle through the available alignment states and select an alignment state.
    
    The changes you make are automatically saved.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Removing a product-territory alignment doesn't retroactively remove or flag products on previously saved visits. Alignment rules are evaluated only when adding a product to a visit.