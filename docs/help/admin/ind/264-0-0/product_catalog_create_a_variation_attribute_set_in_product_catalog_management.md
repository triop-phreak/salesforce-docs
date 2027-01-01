---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d9c0cbc2b763f402ba9ded34035cbdcd00b7c5bfc692e02ae74ee0a6ce8bbee
title: Create a Variation Attribute Set in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_variation_attribute_set_in_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_attribute_set_in_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bcdeb57c6c834bc480dfd393ea21b1ff91aa9d135e322e3de77aa724ad4cf3c
description: Group product attributes, such as size or color, into an attribute set to apply them to products efficiently. Because a product can have multiple attributes, applying a set to one or more products rather than assigning individual attributes provides consistency across products.
products:
  - Revenue Cloud
release: "264"
---
# Create a Variation Attribute Set in Product Catalog Management

Group product attributes, such as size or color, into an attribute set to apply them to products efficiently. Because a product can have multiple attributes, applying a set to one or more products rather than assigning individual attributes provides consistency across products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250245e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250245e64 ">To create a variation attribute set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250245e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

To create an attribute set, first create the individual product attributes, and then group them. For example, if your variation parent is a phone that uses the attributes color, memory, and display. Grouping these attributes means that you only assign a single attribute set to the product instead of three separate attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- You can include up to 5 variation attributes in an attribute set.
- You can't modify an attribute set after adding it to a product.

1. Create a product attribute set.
    1. From the object management settings for product attributes, go to Fields and Relationships.
    2. Click **New**.
    3. Select **Picklist**, and then click **Next**.
    4. Enter the details.
        
        - Enter a name. For example, color.
        - Select **Enter values, each value separated by a new line**.
        - Enter the attribute values. For example, red, green, and blue.
    5. Click **Next**.
    6. Set field-level security for the picklist field, and then click **Next**.
    7. Save your work.
        
        To create more product attributes, repeat step 1.
2. Create a variation attribute set.
    1. From the Product Catalog Management home page, click **Variation Attribute Set**.
    2. Click **New**.
    3. Enter the details.
        
        - Enter a name. For example, phone specifications.
        - Select the fields that you want to add to the attribute set. For example, select color and memory.
        - For **Group By**, select **None**.
    4. Save your work.

#### See Also

- [Create a Variation Parent](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_parent.htm&release=264.0.0&type=5 "Group related product variants and simplify your catalog management. The parent variant stores shared attributes across a product’s different variants to eliminate redundant data entry for admins. Sales reps go to this parent variant in product discovery before selecting the exact specifications a customer needs.")
- [Create a Variation Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_product.htm&release=264.0.0&type=5 "Define specific, sellable configurations of a parent product. Each variation product represents a unique set of attribute values and has its own product code.")