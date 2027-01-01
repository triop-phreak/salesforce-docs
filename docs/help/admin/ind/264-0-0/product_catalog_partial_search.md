---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb7ff93d640d6a8803829ab74c74f10b1583a205059dc492b41c9a3cfc8722e1
title: Partial Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_partial_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_partial_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffa37e8b4832cf9a9f51c129d9b59c593be6c516db47ea50a0dfb49688c6993b
description: Partial search helps you find products by entering an incomplete product code or product SKU. It matches the term that you enter to any part of the product code or product SKU, ignoring special characters such as hyphens, underscores, spaces, periods, and slashes.
products:
  - Revenue Cloud
release: "264"
---
# Partial Search

Partial search helps you find products by entering an incomplete product code or product SKU. It matches the term that you enter to any part of the product code or product SKU, ignoring special characters such as hyphens, underscores, spaces, periods, and slashes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Partial search works on Product Code and Product SKU fields, if they're marked as searchable. To make the fields searchable, see [Configure Searchable Fields & Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&release=264.0.0&type=5 "Specify the indexed fields and attributes you want to be searchable by sales reps and customers to find relevant products.").

- Searches don't require SKU or sku prefixes to return Product SKU results. For example, searching for "12345" returns "SKU-12345".
- Searches don't need special characters such as hyphens, underscores, periods, and slashes. For example, searching for "1234567" returns "SKU-1234567".
- Search terms must include at least 3 characters for optimal results.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

If a product Titanium Pro 2026 has the product SKU LP-X1C-2025 and the product code TPX1C:

  
| **Search Term** | **Matches** | **Description** |
| --- | --- | --- |
| X1C | Product SKU | Matches the middle of the SKU |
| 2025 | Product SKU | Matches the end of the SKU |
| LP | Product SKU | Matches the beginning of the SKU |
| TPX or X1C | Product Code | Matches the product code |

- **[Configure Partial Search](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_partial_search.htm&release=264.0.0&type=5)**  
    Find products more efficiently by searching with partial product codes or product SKUs.