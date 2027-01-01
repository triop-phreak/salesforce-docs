---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7214ed6b30f12fb37369805248862978b95b47572c8cff88999ff8040eab6c
title: Data Translation Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_data_translations_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_translations_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6972aba68242396f3350506316c7cf48b44cf017df2dd1d0a0dd9d8c4f23536c
description: There are limitations to where translated product details appear when you use data translation in Product Catalog Management.
products:
  - Revenue Cloud
release: "264"
---
# Data Translation Limits

There are limitations to where translated product details appear when you use data translation in Product Catalog Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

- When you use Browse Catalog from quotes and orders, the last modified date isn’t shown for any catalogs.
- Asset names aren’t translated in the Managed Asset Viewer when a translated catalog is enabled.
- If a Product Attribute Definition (PAD) override is present, translations aren’t supported for that attribute. Searches use only the base value.
- For dynamic attributes, only picklist types support translations. Attributes of other types (such as text) use only base values.
- A full reindex is required in these cases:
    - When partial indexing is disabled. The system automatically determines when this applies.
    - When translations for custom field labels are added, removed, or updated.
    - When translations for enum fields (dynamic, static, or multi-select) are added, removed, or updated.
- In all other scenarios, partial indexing can be used.
- When translations aren’t available for a language, search results fall back to the base values.