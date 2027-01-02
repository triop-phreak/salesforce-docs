---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28b0c95f95268eb0bc61e56dece78314dbeaf0e6f8e23415ad52d66dac01a432
title: Working with Searches and Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/using-resources-working-with-searches-and-queries.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/using-resources-working-with-searches-and-queries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78b52b36379b30ea0d60be50e0c7fd09896d0914c8716517a61877eae01b741e
products:
  - Salesforce Platform
---

# Working with Searches and Queries

The examples in this section use REST API resources to search and query records using Salesforce Object Search Language (SOSL) and Salesforce Object Query Language (SOQL), and other search APIs.

For more information on SOSL and SOQL see the [SOQL and SOSL Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/).

-   **[Execute a SOQL Query](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-query.md)**  


    Use the Query resource to execute a SOQL query that returns all the results in a single response, or if needed, returns part of the results and a locator used to retrieve the remaining results.

-   **[Execute a SOQL Query that Includes Deleted Items](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-queryall.md)**  


    Use the QueryAll resource to execute a SOQL query that includes information about records that have been deleted because of a merge or delete. Use QueryAll rather than Query, because the Query resource will automatically filter out items that have been deleted.

-   **[Get Feedback on Query Performance (Beta)](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-query-explain.md)**  


    To get feedback on how Salesforce executes your query, report, or list view, use the Query resource along with the `explain` parameter. Salesforce analyzes each query to find the optimal approach to obtain the query results. Depending on the query and query filters, Salesforce uses an index or internal optimization. To return details on how Salesforce optimizes your query, without actually running the query, use the `explain` parameter. Based on the response, decide whether to fine-tune the performance of your query, like adding filters to make the query more selective.

-   **[Search for a String](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-search.md)**  


    Use the Search resource to execute a SOSL search or use the Parameterized Search resource to execute a simple RESTful search without SOSL.

-   **[Get the Default Search Scope and Order](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-retrieve-search-scope-order.md)**  


    Use the Search Scope and Order resource to retrieve the default global search scope and order for the logged-in user, including any pinned objects in the user’s search results page.

-   **[Get Search Result Layouts for Objects](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-retrieve-search-layouts.md)**  


    Use the Search Result Layouts resource to retrieve the search result layout configuration for each object specified in the query string.

-   **[Get Relevant Items](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-get-relevant-items.md)**  


    Use the Relevant Items resource to retrieve a list of relevant items.


