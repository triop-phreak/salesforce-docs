---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8afa59dc0e4fa292f4c60146aa72a31d20d55aab7f0ccecee5e39081726f9c21
title: Support queryMore by Using Server-Driven Paging by Using Server-Driven Paging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-querymore-server-driven-paging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-querymore-server-driven-paging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b21d821bdc1019ff1666aea146e273c4102856a5ef2aa0f7bc3e1b94b6efde0
products:
  - Salesforce Platform
---

# Support queryMore by Using Server-Driven Paging by Using Server-Driven Paging

With server-driven paging, the external system controls the paging and ignores any batch boundaries or page sizes that are specified in queries. To enable server-driven paging, declare the `QUERY_PAGINATION_SERVER_DRIVEN` capability in your `DataSource.Provider` class.

When the returned `DataSource.TableResult` doesn’t contain the entire result set, the `TableResult` must provide a `queryMoreToken` value. The query token is an arbitrary string that we store temporarily. When we request the next batch of results, we pass the query token back to your custom adapter in the `DataSource.QueryContext`. Your Apex code must use that query token to determine which rows belong to the next batch of results.

When your custom adapter returns the final batch, it must not return a `queryMoreToken` value in the `TableResult`.

The Apex Connector Framework doesn't support server-driven pagination for list views.

**See Also**

- [queryMore with the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-querymore.md)
