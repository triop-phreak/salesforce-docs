---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0215f21f02eb79ecc6c1d8d26a47595cc2248547c05ae64abced7ae06e89f0be
title: Search Index General Page for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_index_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_index_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 994991f309c46110636f0e19800ed946d87d3a4ace1d60096e01b871b842ddb3
description: The General page for a B2C Commerce search index reports the overall health and settings of the index.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Index General Page for B2C Commerce

The General page for a B2C Commerce search index reports the overall health and settings of the index.

## Index Summary

- Indexed Elements – Number of indexed elements.
- Index Size – Size of the index on disk.
- Index Version – Date and time the active index was built.
- Indexer Version – Version of the indexer used.
- Index Location – Where the index is stored.
- Index Open Since – When the current index version was loaded.

## Index Settings

- Scheduled Index Rebuild – Whether the index is rebuilt on a schedule (full rebuild).
- Incremental Index Updates – Whether product changes are applied to the index incrementally between full rebuilds.
- Indexing Mode – Determines how much data the index stores.
    - Compact - Production – The index stores only the data needed to serve search and omits additional field data to keep the index lean. Use this mode for production instances.
    - Verbose - Development – The index stores extra field data so you can inspect indexed elements and troubleshoot search results. Use this mode for sandbox or development instances.

## Index History

- Duration of Last Index Rebuild – How long the most recent index build took.
- Available Index Versions – Previous index versions by date, time, and size. To reactivate a prior version, select it and apply your changes.

#### See Also

- [Search Indexes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_indexes.htm&release=264.0.0&type=5 "B2C Commerce search indexes provide the data used to perform storefront searches. Expect to rebuild your indexes whenever you update product or content data, so that the data in the index is as current as possible.")
- [Generate Search Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_search_indexes.htm&release=264.0.0&type=5 "In B2C Commerce Business Manager you can create stop words and synonyms, modify guided search ranking, view statistics, view index documents along with their indexed fields, and rebuild indexes. You can also manage the capabilities of full text search indexes.")
- [Configure Searchable Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_searchable_attributes.htm&release=264.0.0&type=5 "When a search query is entered in B2C Commerce, only product or content attributes that are configured as searchable attributes are searched, and only products or content assets that contain the search term in a searchable attribute are returned in search results. If the searched term is contained in an attribute that isn't a searchable attribute, the product isn't returned in the search results.")