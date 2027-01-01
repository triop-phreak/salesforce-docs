---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d904a5700c520b6666c7af8ae149565b0b05e8109e8ac598d0cbb60e7fa07f0d
title: SKU Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_sku_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_sku_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3425b664477c9c082c3dcbbc29b88314573626d22a62d4c64ff19adb28b27a9d
description: SKU search helps customers quickly find products by searching for SKUs. In B2B stores, you can enable partial SKU search, which allows buyers to find products even when they enter incomplete or unformatted SKUs in a search query. Partial SKU search isn’t available in D2C stores.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# SKU Search

SKU search helps customers quickly find products by searching for SKUs. In B2B stores, you can enable partial SKU search, which allows buyers to find products even when they enter incomplete or unformatted SKUs in a search query. Partial SKU search isn’t available in D2C stores.

**SKU Search Without Partial SKU Search Enabled**

By default, SKU search requires that a customer enter a full SKU to successfully find a product. This behavior is the only option for D2C stores and is how B2B stores handle SKU search when the partial SKU feature is disabled.

- Searches that begin with “sku:” or “SKU:” and include one or more SKUs, return exact matches only. The SKU(s) entered in the query must exactly match the SKU(s) in the catalog. If the inputs are separated by white space, multiple SKU searches are supported
- If the search doesn’t begin with "sku:" or "SKU:", results could include data from fields other than Product Code and Product SKU.
- Searches that don’t begin with “sku:” or "SKU:", can include up to 300 SKUs instead of the usual 32 terms.
- Searches must include hyphens and dashes in the SKUs in order to get accurate results.

**SKU Search With Partial SKU Search Enabled**

If you enable the partial SKU feature in a B2B store, buyers can search for only partial SKUs to successfully find a product. This option isn’t available in D2C stores.

- Searches don’t have to begin with “SKU” or “sku” in order to return SKU results. For example, if a customer searches for "12345", the system returns"SKU-12345".
- Searches don't have to include hyphens, underscores, periods, forward slashes, or backward slashes to return SKU results. For example, if the SKU is SKU-1234567, a search for "1234567" returns the correct SKU.
- Partial search isn't available if the search includes multiple SKUs. For example, if a customer searches for "12345, 67890", the system doesn't perform a partial match for each SKU.
- Partial SKU search applies only if the search includes at least three characters, and fewer than 12 characters.

- **[Enable Partial SKU Search in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_enable_partial_sku.htm&release=264.0.0&type=5)**  
    Reduce "no results found" errors by enabling buyers to locate products using incomplete or unformatted SKUs. For example, buyers can search for a product with SKU "SKU:123-57-ABC" by entering "ABC", "57-AB", "1235", or "123-5". The search query matches the terms buyers enter to parts of the SKU, ignoring hyphens, underscores, spaces, periods, or slashes.