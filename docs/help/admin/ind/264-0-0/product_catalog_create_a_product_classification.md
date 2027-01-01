---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a5b052b5b4ccafe8c6f06fe6522c02345c2bc10b54b815dd42f43bba013fd2
title: Create a Product Classification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_product_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e9527430110fb7a8832d70cb1b32a9559f6bb61056c3353bd275cbe0cd5aab4
description: A product classification is a template that you use to create products with similar characteristics. Product classifications are the primary tool for assigning attributes to products.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Classification

A product classification is a template that you use to create products with similar characteristics. Product classifications are the primary tool for assigning attributes to products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154849e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154849e59 ">To create a product classification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154849e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. On the Product Classifications list view page, click **New**.
    
    ![A new product classification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_new_product_classification.png)
3. In the New Product Classification window, enter the product classification name, code, and status.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can change the status of a draft product classification to active, however you can change the status of an active product classification only to inactive.
4. Save your changes.

After you create a product specification, you can assign attributes to it. See [Assign Attributes to a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&release=264.0.0&type=5 "After you create a Product Classification, assign attributes to it. You can assign individual attributes to a product classification or a collection of attributes through attribute categories.").

#### See Also

- [Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&release=264.0.0&type=5 "Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit.")
- [Dynamic Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&release=264.0.0&type=5 "Attributes are the key characteristics or properties of products. Define your attributes, and then assign them to your products using product classifications.")