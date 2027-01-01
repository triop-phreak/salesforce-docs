---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c74aa2f738590fc97eb61560fcfeee7de97c6276d9ae232f9e39599507f816c
title: Product Catalog Management Set Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_set_up_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39c4f8c5b5f0963bfd640771f874aec1cb9a20a4f2c379b03be948f7204cba1a
description: Product Catalog Management includes different permission sets for users. These users or personas perform various roles in implementing and managing your product portfolio. Configure your users to use Product Catalog Management and assign permission sets so that the users can access catalogs, products, attributes, rules, context definitions, product bundles, and more. To complete the setup of Product Catalog Management, adjust the page layout and field access on the product object.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management Set Up

Product Catalog Management includes different permission sets for users. These users or personas perform various roles in implementing and managing your product portfolio. Configure your users to use Product Catalog Management and assign permission sets so that the users can access catalogs, products, attributes, rules, context definitions, product bundles, and more. To complete the setup of Product Catalog Management, adjust the page layout and field access on the product object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

- **[Set Up Objects for Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_objects_for_pcm.htm&release=264.0.0&type=5)**  
    To complete the setup of Product Catalog Management, adjust the page layout and field access on the product catalog objects.
- **[Record Sharing in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_record_sharing_in_product_catalog_management.htm&release=264.0.0&type=5)**  
    Set up record sharing and grant all runtime users of Product Catalog Management read access to all child records and related object records for a given product.
- **[Create Product Specifications in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_specification.htm&release=264.0.0&type=5)**  
    With Product Catalog Management, you can define a specification type for the products that are unique to your industry. A product specification type is associated with a product specification record type.
- **[Customize and Extend the Product Catalog Management Home Page](https://help.salesforce.com/s/articleView?id=ind.product_catalog_customize_and_extend_the_product_catalog_management_home_page.htm&release=264.0.0&type=5)**  
    Manage attributes, products, catalogs, and rules on the Product Catalog Management app’s home page. Your admin can use the Lightning App Builder to customize and extend the home page for your users.
- **[Translate Product Catalog Data](https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_translation.htm&release=264.0.0&type=5)**  
    Display product catalog data in the user’s configured language with data translation. Localize key Product Catalog Management (PCM) objects so buyers and sales teams can search, filter, and browse in their preferred language, improving accuracy and adoption.
- **[Configure the Product Catalog Management Cache](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_prodoct_catalog_management_cache.htm&release=264.0.0&type=5)**  
    Store frequently requested product details in a dedicated cache for faster retrieval. You can then access product details without reloading them from the source every time. When product details change, the system detects the updates and regenerates the cache. If a user requests information for a product that isn’t in the cache, the system fetches the information from the database and saves it to the cache for future requests.
- **[Configure Decimal Support for Unit-Level Prices](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_decimal_support_for_unit_level_prices.htm&release=264.0.0&type=5)**  
    Improve pricing accuracy by configuring up to six decimal places for unit-level rate and currency fields. Show precise values for unit prices, list prices, and discounts across product discovery, quote, and order pages. Standard summary and total fields retain their default decimal settings.
- **[Turn On List Price from Cache](https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_list_price_from_cache.htm&release=264.0.0&type=5)**  
    To retrieve product details faster, cache list prices from price book entries with the product details.
- **[Turn On Price Book Filtering](https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_price_book_filtering.htm&release=264.0.0&type=5)**  
    Price book filtering addresses incomplete product results in large catalogs when the price book and catalog overlap are minimal. Price book filtering retrieves only the products that are associated with the selected price book, so you see relevant results without going through the entire catalog.
- **[Product Discovery Setup](https://help.salesforce.com/s/articleView?id=ind.qocal_product_discovery_setup.htm&release=264.0.0&type=5)**  
    To populate the information that users see when they use Product Discovery, select a context definition, and if necessary, select a qualification procedure and a pricing procedure.