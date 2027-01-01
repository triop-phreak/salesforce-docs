---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9166329afd8f8162ac2822619c6c216524719d574c2e9ef764fa5449c4ec4a98
title: Set the Display Order of Catalog Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_set_the_display_order_of_catalog_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_the_display_order_of_catalog_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18a5aee89d75d93ac37793f36f18e3173377644f728fab4b90a6b66af1505d52
description: Define the display order of catalog categories by assigning numeric sort order values. Use null, negative, zero, or positive numbers to control which categories appear first, in the middle, or last.
products:
  - Revenue Cloud
release: "264"
---
# Set the Display Order of Catalog Categories

Define the display order of catalog categories by assigning numeric sort order values. Use null, negative, zero, or positive numbers to control which categories appear first, in the middle, or last.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

1. Open a catalog and click **Categories**.
2. Click **Edit**.
3. To determine the sort order of the category, in the Sort Order field, enter a numeric value.
    1. Leave the field blank (null) to display the category before all defined values.
    2. Enter a negative number to display the category after null values but before zero and positive values.
    3. Enter 0 to display the category after null and negative values but before positive values.
    4. Enter a positive number to display the category last in the sequence.
4. Save your changes.