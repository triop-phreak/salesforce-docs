---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 554a412eb4e254579f446ee01bc34f4239afe4256a582097e2c7225b25710a4c
title: Search Index Statistics Page for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_index_statistics.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_index_statistics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d65cb4f83711d718886385b6a018ce3c4f2438a58d8f5ea862ea256faac61f5
description: The Statistics page for a B2C Commerce search index reports the content of the index.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Index Statistics Page for B2C Commerce

The Statistics page for a B2C Commerce search index reports the content of the index.

## Index Summary

Indexed Elements is the number of documents (products) in the currently active index. Compare this count to the number of products you expect in your catalog to confirm that the index is complete. A lower count can indicate that some products aren't searchable or that a build didn't finish.

## Index Fields

Use the search box to find indexed fields by name and confirm whether a particular attribute is included in the product index.

## Term Frequency

Enter a field name and select **Load Terms** to see the indexed terms for that field and how many there are (Total Terms). Use term frequency to troubleshoot why a search query doesn't match a product. For example, confirm that the index includes an expected keyword for a field. Page through large term lists or show all terms.

## Dictionaries

If the index uses dictionaries (for example, for search suggestions), they're listed by locale.

- Locale – Locale the dictionary applies to.
- Terms – Number of dictionary entries for that locale.
- Size – Size of the dictionary on disk.
- Analyze – Link to inspect the dictionary's terms.

#### See Also

- [Search Indexes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_indexes.htm&release=264.0.0&type=5 "B2C Commerce search indexes provide the data used to perform storefront searches. Expect to rebuild your indexes whenever you update product or content data, so that the data in the index is as current as possible.")
- [Generate Search Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_search_indexes.htm&release=264.0.0&type=5 "In B2C Commerce Business Manager you can create stop words and synonyms, modify guided search ranking, view statistics, view index documents along with their indexed fields, and rebuild indexes. You can also manage the capabilities of full text search indexes.")
- [Configure Searchable Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_searchable_attributes.htm&release=264.0.0&type=5 "When a search query is entered in B2C Commerce, only product or content attributes that are configured as searchable attributes are searched, and only products or content assets that contain the search term in a searchable attribute are returned in search results. If the searched term is contained in an attribute that isn't a searchable attribute, the product isn't returned in the search results.")