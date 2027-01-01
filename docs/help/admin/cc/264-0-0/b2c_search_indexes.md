---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd3c0e1bce1edecf399f65fa1b29bfe97e6be75470cc256942addd4b642a1ac3
title: Search Indexes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_indexes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_indexes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87ef6ea74aaf1c40326bdf1fa9b00e376013928a3f8310a245d33b06138200cd
description: B2C Commerce search indexes provide the data used to perform storefront searches. Expect to rebuild your indexes whenever you update product or content data, so that the data in the index is as current as possible.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Indexes for B2C Commerce

B2C Commerce search indexes provide the data used to perform storefront searches. Expect to rebuild your indexes whenever you update product or content data, so that the data in the index is as current as possible.

B2C Commerce search indexes use data from the following indexes: Product, Spelling, Content, Synonym, Suggest, Availability, and Active data.

There are two ways to update a search index:

- Scheduled indexing: updates every search feature available on the storefront. Rebuild an index manually or schedule it to be rebuilt daily. Rebuilding indexes requires time and resources, and can take anywhere from a few minutes to several hours, depending on the size of the storefront product data and the complexity of the search configuration. However, daily index rebuilds are recommended to keep indexes from fragmenting.
- Incremental indexing: only updates some search features. Specific actions trigger index updates, such as a change to product data. The index is updated in near real time with the change.

Search index rebuilding processes in Business Manager are run sequentially in case one index relies on another. When no changes to the index are detected a search index is not updated.

- **[Index Creation](https://help.salesforce.com/s/articleView?id=cc.b2c_index_creation.htm&release=264.0.0&type=5)**  
    B2C Commerce search indexes use data from these indexes: Product, Spelling, Content, Synonym, Suggest, Availability, and Active data.
- **[Updating Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_updating_indexes.htm&release=264.0.0&type=5)**  
    If you change your B2C Commerce search configuration, rebuild the appropriate index to see the changes in your storefront.
- **[Generate Search Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_search_indexes.htm&release=264.0.0&type=5)**  
    In B2C Commerce Business Manager you can create stop words and synonyms, modify guided search ranking, view statistics, view index documents along with their indexed fields, and rebuild indexes. You can also manage the capabilities of full text search indexes.
- **[Configure Search Index Language Options](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_search_index_language_options.htm&release=264.0.0&type=5)**  
    B2C Commerce indexes all allowed site locales by default. To reduce indexing times and overall resource consumption, exclude locales from indexing that don't have a particular set of data. You can also upload an extra dictionary for more directed and appropriate search results.
- **[View Search Index Details in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_view_search_index_details.htm&release=264.0.0&type=5)**  
    Use the search index General and Statistics pages in Business Manager to assess the overall health, settings, and content of your B2C Commerce storefront's search indexes. Confirm that your catalog is fully indexed, monitor the size and age of the indexes, and troubleshoot why specific products or search terms don't appear in storefront search results.
- **[Search Index General Page for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_index_general.htm&release=264.0.0&type=5)**  
    The General page for a B2C Commerce search index reports the overall health and settings of the index.
- **[Search Index Statistics Page for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_index_statistics.htm&release=264.0.0&type=5)**  
    The Statistics page for a B2C Commerce search index reports the content of the index.
- **[Run Queries in the Search Index Query Testing Tool](https://help.salesforce.com/s/articleView?id=cc.b2c_running_queries_on_the_product_index.htm&release=264.0.0&type=5)**  
    Enter a search phrase to run a query in the B2C Commerce Search Index Query Testing tool to learn how each processor handles the phrase, the relevance score, and how the score is derived. Use the search index execution plan viewer to trigger the guided search parser with a phrase.
- **[Test a Search Query with Query Intelligence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_query_intelligence.htm&release=264.0.0&type=5)**  
    Run a test search phrase to understand how B2C Commerce interprets the query, evaluates relevance signals, and ranks products so that you can improve search results for your storefront. Troubleshoot why a search returns unexpected products or check the effect of synonyms and sorting rules before shoppers see them.
- **[Query Intelligence Results in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_query_intelligence_results.htm&release=264.0.0&type=5)**  
    Query Intelligence shows how B2C Commerce search ranked products and interpreted a test search phrase, so that you can troubleshoot unexpected results.
- **[Create a Search Index Rebuild Schedule](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_search_index_rebuild_schedule.htm&release=264.0.0&type=5)**  
    Use an index schedule to rebuild an index automatically and regularly in B2C Commerce.
- **[Incremental Indexing](https://help.salesforce.com/s/articleView?id=cc.b2c_incremental_indexing.htm&release=264.0.0&type=5)**  
    B2C Commerce indexes can be configured to rebuild incrementally, when product or category assignments are updated or on a schedule. If you enable incremental indexing for an index, then the index is automatically updated whenever a change is made to the products, content, or search configuration underlying the index. Changes to the index are available 30 seconds after a merchant makes a change. Incremental indexing can be enabled or disabled for each index type on each instance, but applies to all locales on the instance.

#### See Also

- [Rebuild Search Indexes (Video)](https://salesforce.vidyard.com/watch/WeAGCMnGAWyTkEqgXJpdWh)