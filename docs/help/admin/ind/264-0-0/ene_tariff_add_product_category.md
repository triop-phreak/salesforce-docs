---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1487c5a90051e371787b8f6029a38451c0e766e0627dad23e9b57a281037e860
title: Add a New Product Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_tariff_add_product_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_tariff_add_product_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9b2b8b50afa439d80dda5158e5eb009b3625ccd2513a1fe59d3dbd7236efc97
description: Add new categories to the user interface for products, such as Water, for customers to use.
products:
  - Energy and Utilities
release: "264"
---
# Add a New Product Category

Add new categories to the user interface for products, such as Water, for customers to use.

Before you begin, download the [CatalogCategoryConfigDT\_sample](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CatalogCategoryConfigDT_sample_csv.zip) CSV file.

1. [Create Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&language=en_US).
2. [Assign Products to Catalog Categories in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&language=en_US).
3. Configure decision tables.
    1. Go to **Business Rule Engine**.
    2. Select **Lookup Tables** and then select **New**.
    3. Select **Decision Table** and then select **Next**.
    4. Select **Default** in **Application Usage**.
    5. Select **Catalog Category ConfigDT** from the template name, which will auto-populate.
    6. Add the API name to **Catalog ToCategoryAndService Type Decision Table**, and then select **save and next**.
    7. Select **finish** and then upload the **CatalogCategoryConfigDT\_sample** file.
    8. Wait for the upload to complete and then select **Activate**.