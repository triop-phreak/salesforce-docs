---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b2757a5b7b7f34f4b9e62eb4c8dace233ec5baf6cda518964b1174a6be632e4
title: Organize Products Aligned to a Territory by Priority
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_organize_products_priority.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_organize_products_priority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b10fc0b8d553bb3adc6d7c1333767a12ad6d3e057db692aeeab84ffc94d2173b
description: Help users prepare for product detailing and discussions by sorting products according to the relative importance of the products. Organize the different products assigned to the same territory by order of priority.
products:
  - Life Sciences
release: "264"
---
# Organize Products Aligned to a Territory by Priority

Help users prepare for product detailing and discussions by sorting products according to the relative importance of the products. Organize the different products assigned to the same territory by order of priority.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193025e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193025e66 ">To edit the product's priority:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193025e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The sort order is applicable specifically for the selected territory, and not for the territory's parent or child territories.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- If a priority level isn't assigned to a product, the sorting is in descending order of the last modified date.
- The territory product priority controls the order in which products are listed in the Product Details section of the Visit Engagement sidebar. When the sales rep selects the products to add a visit, the selected product appears in the Product Messages and Discussion section of the Visit Engagement page in the order in which the sales rep adds them, rather than the priority order assigned to the product.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Product**, and then select **Territory Products**.
3. Select a territory.
    
    This action shows all products in that territory according to their assigned priority levels.
4. In Territory-Specific Product Priority Order, change the priority by selecting a product and clicking ![Up icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/up_icon.png) or ![Down icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/down_icon.png).
5. Save your changes.