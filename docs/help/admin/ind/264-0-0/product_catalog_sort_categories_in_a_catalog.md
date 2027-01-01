---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7c9e070a9ec39d8d706f2471bb9014c7980c431c60180f96412096604a437a2
title: Sort Categories in a Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_sort_categories_in_a_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_sort_categories_in_a_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4b41d40633fd691925c048c72b7853ddf626a5c571427b41dd5a120013a099a
description: Make the browsing experience consistent and predictable for your buyers by defining category display order in Product Catalog Management (PCM) at design time. The same order appears in Product Discovery (PD) at runtime.
products:
  - Revenue Cloud
release: "264"
---
# Sort Categories in a Catalog

Make the browsing experience consistent and predictable for your buyers by defining category display order in Product Catalog Management (PCM) at design time. The same order appears in Product Discovery (PD) at runtime.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Unsorted categories can confuse users and slow product discovery. Adding sort order values ensures a consistent browsing experience and lets catalog admins prioritize categories without custom workarounds.

- Categories sort in the sequence: null → negative → zero → positive.
- If all categories have a null sort order, they’re listed by creation time in descending order (newest first).
- If two or more categories share the same sort order value, they’re listed by creation timestamp in descending order (newest first).
- Editing a category doesn’t change its position unless you change its sort order.

Suppose your hardware catalog contains these categories:

- Desktop (Sort Order = null, created on Jan 1)
- Tablet (Sort Order = –1, created on Feb 1)
- Laptop (Sort Order = 0, created on Mar 1)
- Monitor (Sort Order = 1, created on Apr 1)
- Printer (Sort Order = null, created on May 1)

When users browse the catalog, the categories appear in this order:

1. Printer (null, newest created among nulls)
2. Desktop (null, older null)
3. Tablet (–1, negative)
4. Laptop (0)
5. Monitor (1, positive)

- **[Set the Display Order of Catalog Categories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_the_display_order_of_catalog_categories.htm&release=264.0.0&type=5)**  
    Define the display order of catalog categories by assigning numeric sort order values. Use null, negative, zero, or positive numbers to control which categories appear first, in the middle, or last.