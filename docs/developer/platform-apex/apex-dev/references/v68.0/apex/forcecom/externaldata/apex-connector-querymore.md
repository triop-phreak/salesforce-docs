---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 042549225badbd30ec9519d20af18f3ba81efbcb3d5563a023359cb1e0710d26
title: queryMore with the Apex Connector Framework
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-querymore.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-querymore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fd5c263fa3f8c93ba79e66dc9a2882e4cede3fb8495de401c091733c8fa5bc4
products:
  - Salesforce Platform
---

# queryMore with the Apex Connector Framework

Custom adapters for Salesforce Connect don’t automatically support the `queryMore` method in API queries. However, your implementation must be able to break up large result sets into batches and iterate over them by using the `queryMore` method in the SOAP API. The default batch size is 500 records, but the query developer can adjust that value programmatically in the query call.

To support `queryMore`, your implementation must indicate whether more data exists than what’s in the current batch. When the Lightning Platform knows that more data exists, your API queries return a `QueryResult` object that’s similar to the following.



```nolang
{
         "totalSize" => -1,
              "done" => false,
    "nextRecordsUrl" => "/services/data/v32.0/query/01gxx000000B5OgAAK-2000",
           "records" => [
        [   0] {
            "attributes" => {
                "type" => "Sample__x",
                 "url" =>
                     "/services/data/v32.0/sobjects/Sample__x/x06xx0000000001AAA"
            },
            "ExternalId" => "id0"
        },
        [   1] {
            "attributes" => {
                "type" => "Sample__x",
                 "url" =>
                     "/services/data/v32.0/sobjects/Sample__x/x06xx0000000002AAA"
            },
…
}
```

- **[Support queryMore by Using Server-Driven Paging by Using Server-Driven Paging](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-querymore-server-driven-paging.md)**


    With server-driven paging, the external system controls the paging and ignores any batch boundaries or page sizes that are specified in queries. To enable server-driven paging, declare the `QUERY_PAGINATION_SERVER_DRIVEN` capability in your `DataSource.Provider` class.

- **[Support queryMore by Using Client-Driven Paging](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-querymore-client-driven-paging.md)**


    With client-driven paging, you use `LIMIT` and `OFFSET` clauses to page through result sets.
