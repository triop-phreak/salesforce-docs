---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0544be07b7af23d88743c88d3ec14ca9dffd1bcebaaa51b43a5570e6fd0b6f98
title: Product Catalog Management Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_catalog_management_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b041891f4f4426c395ad9d2571664d647eddb7881a048ebecba629eadfd9e2c
description: Before you plan and create products, attributes, and a bundled product hierarchy in Product Catalog Management, make sure that you’re aware of the capabilities and limits.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management Limits

Before you plan and create products, attributes, and a bundled product hierarchy in Product Catalog Management, make sure that you’re aware of the capabilities and limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Product Classification Limits

- You can create up to 10,000 products by using a single product classification.
- A product classification hierarchy can have up to 3 levels of subclassifications. At each level, a parent classification can have up to 5 child subclassifications. For example, a root classification such as Electronics can have up to 5 subclassifications (Audio, Video, Computing, Mobile, Accessories), and each of those can have up to 5 subclassifications of its own.
- A simple or bundle product can have up to 200 dynamic attributes. As a best practice, limit the attribute count for better performance.

## Product Bundle Limits

- A product bundle hierarchy can have up to 3 levels of nesting (root product, child group, and nested child group).
- A product bundle can have up to 200 bundle components total across all groups and levels.
- A bundle includes up to 200 lines, including the root product. This means a single quote line item or order line item for a bundle supports up to 199 associated child items.
- A product bundle hierarchy can have up to 600 attribute overrides in total, including all bundle components.
- A product bundle hierarchy can have up to 10 product component overrides.
- A product bundle hierarchy can have up to 10 group component overrides.

## Category and Catalog Limits

- A category hierarchy can have up to 5 levels, excluding the root category.
- A category can have up to 1,800,000 products.
- You can search catalogs with up to 20 million products using the product field search option.

## Indexing Limits

- You can select a combined total of up to 87 searchable and filterable fields and attributes. There is no specific limit for each type, provided the combined total doesn't exceed 87.
- You can index up to 1,000,000 products. To increase this limit, contact Salesforce Customer Support.
- You can partially index up to 2,000 products.

## Product Discovery Limits

- You can select up to 20 products. To increase this limit to 100 products, contact Salesforce Customer Support.

## API Limits

- The Bulk Product Details API can take up to 100 product IDs in the request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note With Indexed product feature enabled, when defining constraints from product definition, the Add Item lookup displays all products as opposed to displaying the current product. You must search for the product to add to the Constraint Model.

## Large Transaction Limits

- Apex Pricing isn’t supported when using a procedure plan with product discovery.
- Qualification within product details is unavailable if the configurator invokes product discovery to retrieve those details.
- Large transactions require the use of Product Catalog Management Cache. Because Product Catalog Management Cache doesn’t support localization, your organization can’t have data translation enabled while using Large transactions.
- Due to the mandatory use of Product Catalog Management Cache, Field-Level Security (FLS) and Record-Level Security (RLS) aren’t supported in Large transactions.
- Large transactions support Advanced decision tables. Modifying the pricing procedure to use Standard or Custom decision tables is unsupported and will cause the procedure to fail.