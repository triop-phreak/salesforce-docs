---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad39ff1511859cc210d5f468c58ea704ab960717bafd0dd56672fcdfb2fbc4a4
title: Find Products with Prefix Matching and Partial Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_catalog_find_products_with_prefix_matching_and_partial_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_find_products_with_prefix_matching_and_partial_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d273fb472c953143249df53978a6dc006dbce29623e147729a3d8d72ac794863
description: Index and Search now support prefix matching for Product Name or Product Code, or Product SKU fields when marked as searchable. For more flexibility, partial search helps sales reps find products by typing any portion of Product Code or Product SKU, including the beginning, middle, or end, without needing exact formatting or delimiters.
products:
  - Cross Cloud
release: "264"
---
# Find Products with Prefix Matching and Partial Search

Index and Search now support prefix matching for Product Name or Product Code, or Product SKU fields when marked as searchable. For more flexibility, partial search helps sales reps find products by typing any portion of Product Code or Product SKU, including the beginning, middle, or end, without needing exact formatting or delimiters.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth, Revenue Cloud Advanced, or Revenue Cloud Billing license.

**How:** Prefix search is enabled by default when Product Name, Product Code, or Product SKU fields are marked as searchable in Index and Search Configuration. To turn on partial search, from the Product Catalog Management home page, click **Index and Search Configuration**, and then click **Index Settings**. In the Search section, turn on partial search.