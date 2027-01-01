---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 516f51c41c711ac48f021fb28ee0faa8def158b1cbaec3ceb9a613eed2adb870
title: Customize the Assortment Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_customize_assortment_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_customize_assortment_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ef7b5c859e417bfaffe9b087bc7ae0336ccc26429cc3b9e845628d34dd0a6b
description: The Products grid of a product assortment shows the products included in the assortment. Based on your requirement, you can customize the grid—add columns, change the order of the columns, and configure search criterion.
products:
  - Consumer Goods
release: "264"
---
# Customize the Assortment Page

The Products grid of a product assortment shows the products included in the assortment. Based on your requirement, you can customize the grid—add columns, change the order of the columns, and configure search criterion.

Fields from the TPMAssortmentGridFields field set appear in the Product grid. To see information that can’t be displayed using existing fields of the Product or Assortment Product objects, create fields for these objects. For generic product information, create fields in the Product object. For assortment-related information, create fields in the Assortment Product object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

To add the Special Price column to the grid, add the Special Price field to the TPMAssortmentGridFields field set of the Assortment Products object. To overwrite the default characteristics of the Special Price column, use the custom metadata settings. In the custom metadata settings, if the sort value is specified as 6, the Special Price column is displayed in the fifth position of the grid, between Active and Category columns.

By default, the Category column also has sort value 6, and is the fifth column before the Special Price column is added. Because the system doesn’t override the sort value, the Special Price column appears in the fifth position, and the Category column becomes the sixth column. To make the Special Price column as the sixth column and the Category column as the fifth column, define a new custom metadata for the Category column with sort value as 5.

You can also change the number of products shown in the Product Grid of an assortment and add a Visualforce page to add products to an assortment.

- **[Customize the Product Grid](https://help.salesforce.com/s/articleView?id=ind.tpm_task_adding_columns_to_a_product_assortment.htm&release=264.0.0&type=5)**  
    Based on your requirement, you can customize the product grid—add columns, change the order of the columns, and configure search criterion.
- **[Customize the Number of Products in the Product Grid](https://help.salesforce.com/s/articleView?id=ind.tpm_customization_task_customize_pagination_list.htm&release=264.0.0&type=5)**  
    Add a custom setting to change the page-size options available in the Records per page list on the Assortment page's Products grid.
- **[Customize the Product Assortments Lightning Page](https://help.salesforce.com/s/articleView?id=ind.tpm_customization_task_customize_addition_product_to_products_assortment.htm&release=264.0.0&type=5)**  
    Create a Visualforce page for adding products to a planning assortment, then add it to the Product Assortments Lightning page.