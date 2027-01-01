---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd2422315c2922fddaa2692c97f3d0f2c7dbe8c36c9c408263dc74f72b3d83d4
title: Create Attribute Categories in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_dyn_create_attribute_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attribute_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb258b4245ae2749987c2805812d0d176fb8aab8a200889bd8db65cdba8bcf38
description: Organize product attributes into logical groups called attribute categories. Attribute categories help users easily find and use the right attributes when they create product classifications. You can assign attributes individually or through an attribute category to product classifications.
products:
  - Revenue Cloud
release: "264"
---
# Create Attribute Categories in Revenue Cloud

Organize product attributes into logical groups called attribute categories. Attribute categories help users easily find and use the right attributes when they create product classifications. You can assign attributes individually or through an attribute category to product classifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114966e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114966e64 ">To create attribute categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114966e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

Attribute categories aren't required, but they can help you to organize complex sets of attributes. Let's explore an example.

Computer memory comes in all kinds of RAM chips like 8GB DDR3, 16GB DDR4, and so on. Imagine you have dozens of these options availabe to sell. To help your sales reps locate these attributes quickly, create an attribute category called Memory and assign all the individual attibutes for memory to it. That way your reps can find all memory options in one conveinent place.

Now that you've seen an example, here's how to create an attribute category:

1. From the Product Catalog Management app’s home page, click **Attribute Categories**.
2. From the Attribute Categories list view, click **New**.
3. In the New Attribute Category window, enter these field values:
    1. Enter a name and description for the attribute category.
    2. Enter a unique code for the attribute category.
4. Save your changes.

## Assign Attributes to Attribute Categories in Revenue Cloud

After creating your attributes, you can group attributes by assigning them to attribute categories. You can then assign these attribute categories to product classifications to quickly assign the entire group of attributes.

1. From the Product Catalog Management app’s home page, click **Attribute Categories**.
2. From the Attribute Categories list view, click the attribute category to which you want to assign attributes.
3. In the related list for an attribute category, from the Attributes section, click **Assign**.
4. Select one or more attributes from the list or search for attributes and then click **Assign**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can assign only active attributes to an attribute category.
    
    ![The related tab under an attribute category with the Assign button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_assign_attributes_to_attribute_category.png)
5. You can also use the Attributes section within the Attribute Category related list to unassign attributes from an attribute category.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Before you unassign attributes from an attribute category, make sure that the attribute to attribute category combination isn’t used by any product classification or product.
    
    1. Use Related Product Classification Attributes and Related Product Attributes related lists to determine the product classifications or products to which such attributes are assigned.
    2. Delete these attributes from the product classification or products, and then unassign the attributes from the category.