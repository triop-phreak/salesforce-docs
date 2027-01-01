---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ded448c6adb697200aa7674adc45d5e9e2bf721ed8dfbf0b98ef832eb7eb32ea
title: Assign a Parent to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_add_parent_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_parent_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba4b7673e1f01e5f4b9e8d2a64d12a1bedaefd3d03a4cbb28b46fe6d1eee26df
description: Assign a parent to a product or product group node to build the product hierarchy, and set the time period the relationship is valid for.
products:
  - Consumer Goods
release: "264"
---
# Assign a Parent to a Product

Assign a parent to a product or product group node to build the product hierarchy, and set the time period the relationship is valid for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85363e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85363e66 ">To add a parent to a product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85363e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Generally, the product hierarchy information is fetched from an ERP system to the product hierarchy object, but you can also manually define the parent for products and product groups.

When you assign a parent, specify the time period for which the relationship is valid.

1. From the App Launcher, find and select **Product**, and then select a product.
2. In the Parent Product related list, click **New**.
3. Select a parent product based on the hierarchical information specified in the product’s Criterion Information section.
    
    For example, in Product D’s Criterion section, Product A has the Category level, Product B is Sub Category, and Product C is Brand, make Product B the parent for Product C, Product A the parent for Product B, and Product C the parent for Product D.
4. Enter the dates of the association’s validity period within the time frame of the promotion and account plan.
    
    Only the products that have a valid parent role on the promotion’s commit date or current date are shown in the hierarchy.
5. For structure type, select **Sales**.
6. Save your changes.