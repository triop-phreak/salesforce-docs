---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e95721419b64e86a212c2a832cc43dedc4f4ea8d3704fa8a1702121cae796ac0
title: Create a Variation Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_variation_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d094b6007483897f024e55382661ecad6bd7d9f975751a1c270b9ce728a373e2
description: Define specific, sellable configurations of a parent product. Each variation product represents a unique set of attribute values and has its own product code.
products:
  - Revenue Cloud
release: "264"
---
# Create a Variation Product

Define specific, sellable configurations of a parent product. Each variation product represents a unique set of attribute values and has its own product code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172345e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172345e64 ">To create a variation parent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172345e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

Consider a variation product that is a child of a Phone variation parent. The variation product uses the Phone specification attribute set, which includes these attributes: color (Red, Green, Blue), Memory (128 GB. 256 GB, 512 GB), and display (1024 pixels, 2048 pixels). An example of a variation product can be a phone with the values Red, 128 GB, and 1024pixels.

1. From the Product Catalog Management home page, click **Products**.
2. Click the variation parent that you want to create variation products for.
3. Click the **Variations** tab.
4. Click **Create Variation**.
5. Select the variation attributes. For example, Red, 256 GB, 1024 pixels.
6. Enter a name. For example, Phone red-128GB.
7. Save your work.
    
    To create more variation products, repeat steps 4 through 7. For example, you can add more variations, such as Phone green-128GB, phone blue-256GB, and many more.