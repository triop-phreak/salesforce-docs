---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4413143f3bc492b3bb8c16c90a8e97c785efaef88fc05e89c1dd98d002ccd202
title: Product Discovery Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_product_browsing_experience_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_product_browsing_experience_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a9ead430c579f0b7cd523c4e4c495c686fd27206a6e662c73d72441e87167d
description: Product Discovery provides Product List, Product Details, Product Bundle Details, and Product Attribute Details components that you can add to pages on supported Salesforce Lightning Apps and Experience Cloud sites. To provide easy access to these components, some Salesforce Apps also use a tailored version of these components.
products:
  - Revenue Cloud
release: "264"
---
# Product Discovery Lightning Components

Product Discovery provides Product List, Product Details, Product Bundle Details, and Product Attribute Details components that you can add to pages on supported Salesforce Lightning Apps and Experience Cloud sites. To provide easy access to these components, some Salesforce Apps also use a tailored version of these components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Product Discovery Lightning Components

  
| Component | Description | Supported Pages |
| --- | --- | --- |
| Product List | Shows products, product categories, product eligibility, and pricing. Users can search and filter products. | Catalog |
| Product Details | Shows product images, price, and description. Users can select a buying option, select quantity, and configure and add products. | Product |
| Product Bundle Details Component | Shows products in a bundle along with their quantity and pricing information. | Product |
| Product Attribute Details Component | Shows product attributes. Users can specify attribute values. | Product |

Some apps also use tailored versions of Product Discovery components. For example, in the Revenue Lifecycle Management app, the View Catalogs quick action on account record pages and the Browse Catalogs quick action on quote and order use tailored versions of these components.

## Considerations When Adding Product Discovery Components

- In Salesforce Lightning Service Console, you can add Product Discovery components only to the supported pages. In Experience Cloud sites, you can add these components to any page.
- In Salesforce Lightning Service Console, you can add Product Discovery components only to supported end user apps. For example, you can add components to the Revenue Cloud app.
- In console apps, when your users click the View Catalogs quick action on account pages to open a catalog page, the account ID is passed to the catalog page. Product Discovery considers this account information to determine the eligibility of the products shown on the catalog page. However, in standard apps, the account ID isn’t passed to the catalog page. See [How Are Console Apps Different from Standard Apps?](https://help.salesforce.com/s/articleView?id=service.console2_standard_nav_vs_console_nav.htm&type=5&language=en_US)

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Locate the Unique ID of a Record in Salesforce](https://help.salesforce.com/s/articleView?id=000385008&type=1&language=en_US)