---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f83abcaac8f5d31d69e229dce00897b2abeb5089c3e2a995332fdd3f879b3f
title: Assign a Parent Product to a Product (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_parentproduct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_parentproduct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79df1eb18a7fcacfd47ff4b821718a80423cb062d24a761f75c45e56cfac3c98
description: Assign a Parent Product or Product Group to another product group or to a product level in the dynamic product hierarchy. Generally, product hierarchy information is fetched from an ERP system, but you can manually define parent products for products and product groups. To add a product to a hierarchy that is valid for a specific time, assign a parent to the product.
products:
  - Consumer Goods
release: "264"
---
# Assign a Parent Product to a Product (Enhanced Model)

Assign a Parent Product or Product Group to another product group or to a product level in the dynamic product hierarchy. Generally, product hierarchy information is fetched from an ERP system, but you can manually define parent products for products and product groups. To add a product to a hierarchy that is valid for a specific time, assign a parent to the product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19691e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19691e64 ">To add a parent to a product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19691e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Assignment of a product group to a product is required to view the product in the mobile app.

1. From the App Launcher, find and select **Product**, and then select a product.
2. In the Parent Product related list, select **New**.
3. Select a parent product based on the hierarchical information specified in the product’s Criterion Information section.
    
    For example, in Product D’s Criterion section, Product A is the Category level, Product B is Sub Category, and Product C is the Brand. Product B is the parent of Product C, Product A is the parent of Product B, and Product C is the parent for Product D.
4. Provide the validity period of the association within the time frame of the promotion or order.
    
    Only the products with a valid parent role on the process’s commit date or current date are shown in the hierarchy.
5. For structure type, select **Sales**.
6. Save your changes.