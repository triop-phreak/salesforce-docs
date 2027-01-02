---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5f78294d00b804578fcb1c1b467aa9fe610d38f94ee7c0f31a43d9c296247d1
title: Support queryMore by Using Client-Driven Paging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-querymore-client-driven-paging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-querymore-client-driven-paging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9a19604f981d3c09e12b7b4c65b4dacfff8cb4ff4ad56a15cbde31afd28a859
products:
  - Salesforce Platform
---

# Support `queryMore` by Using Client-Driven Paging

With client-driven paging, you use `LIMIT` and `OFFSET` clauses to page through result sets.

If the external system can return the total size of the result set for each query, declare the `QUERY_TOTAL_SIZE` capability in your `DataSource.Provider` class. Make sure that each search or query returns the `totalSize` value in the `DataSource.TableResult`. If the total size is larger than the number of rows that are returned in the batch, we generate a `nextRecordsUrl` link and set the `done` flag to `false`. We also set the `totalSize` in the `TableResult` to the value that you supply.

If the external system can’t return the total size for each query, don’t declare the `QUERY_TOTAL_SIZE` capability in your `DataSource.Provider` class. Whenever we do a query through your custom adapter, we ask for one extra row. For example, if you run the query `SELECT ExternalId FROM Sample LIMIT 5`, we call the `query` method on the `DataSource.Connection` object with a `DataSource.QueryContext` that has the `maxResults` property set to 6. The presence or absence of that sixth row in the result set indicates whether more data is available. We assume, however, that the data set we query against doesn’t change between queries. If the data set changes between queries, you might see repeated rows or not get all results.

Ultimately, accessing external data works most efficiently when you retrieve small amounts of data and the data set that you query against changes infrequently.

**See Also**

- [queryMore with the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-querymore.md)
