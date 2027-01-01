---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fbb7b5fa32b64db4ee71918edef1a045e2f032c0c450ac4f0b78b86fd50165f
title: Add an Attribute Set to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_att_set_to_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_att_set_to_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a17ca5bd96c9c23d2c191990141562eb66e4498ddded51a8deeb25963768068
description: You can add an attribute set to one or more products, but you can associate a product with only one attribute set.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add an Attribute Set to a Product

You can add an attribute set to one or more products, but you can associate a product with only one attribute set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Make sure that the attribute set is already created. You can associate an attribute set to more than one product, but a product can be associated with only one attribute set.

1. Create a variation parent product.
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Select **Merchandising** | **Products**.
    3. From the page dropdown menu, select **Create Variation Parent**.
    4. Click the **Product Attribute Set** field, and select the attribute set to associate with this product.
    5. Enter the variation parent details, and save your work.
2. Create a variation of the parent product. You can create variations only from products in the Variation Parent product class. We recommend that you don’t modify custom picklist values of an attribute set after it’s associated with a variation product and store.
    1. From Product Workspace, click the variation parent product that you created or any product in the Variation Parent product class.
    2. Select the **Variations** tab, and click **Create Variation**.
    3. Enter the variation attribute details and the product details.
    4. Save your changes.
3. Assign the variation parent product to a category. The parent product’s variations inherit the category assignments from the parent.
    1. From the product, select the **Related** tab.
    2. Go to the Categories related list.
    3. To add the variation parent product to a category, click **Assign**.
4. Assign an entitlement policy to the variation parent product and to each of its variations.
    1. From the product, select the **Variations** tab.
    2. Select the variation products that you want to assign.
    3. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/options_16x16.png) and then select Add to Entitlement Policy.
    4. Save your changes.
5. Assign price books to the variation parent product and to each of its variations.
    1. From the product, select the **Variations** tab.
    2. Select the variation products that you want to assign.
    3. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/options_16x16.png) and then select Add to Price Book.
    4. Save your changes.

#### See Also

- [Product Variations and Attributes](https://help.salesforce.com/s/articleView?id=commerce.comm_var_att_intro.htm&release=264.0.0&type=5 "Use variations to extend the range of products that you offer in your B2B store. For example, add size and color options to a tee shirt. Configure variations to be searchable in your stores and available in multiple languages.")