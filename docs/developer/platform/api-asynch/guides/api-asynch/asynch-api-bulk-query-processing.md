---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 247069780fc1f6cfcb5352fd322cf4d7d221c3d4422dac8ec1970a4bd86e9dde
title: How Bulk Queries Are Processed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-bulk-query-processing.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-bulk-query-processing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df484d4fe7d8d3c9fcbf8195046c30114d23ff87a51d1456a920ba46e1cf730
products:
  - Salesforce Platform
---

# How Bulk Queries Are Processed

The bulk query workflow begins when you create a bulk query job and add one or more batches to the query job. When a bulk query is processed, Salesforce attempts to execute the query. If the query doesn’t execute within the standard 2-minute timeout limit, the job fails and a QUERY_TIMEOUT error is returned. In this case, rewrite a simpler query, and resubmit the batch.

If the query succeeds, Salesforce attempts to retrieve the results. If the results exceed the 1GB file size limit or take longer than 5 minutes to retrieve, the completed results are cached and another attempt is made. After 30 attempts, the job fails and the error message “Retried more than thirty times” is returned. In this case, consider using the PK Chunking header to split the query results into smaller chunks. If the attempts succeed, the results are returned and stored for 7 days.

This flowchart depicts how bulk queries are processed.

![How bulk queries are processed](https://developer.salesforce.com/media/api-asynch/bulk_query_process_flow0.png)

**See Also**  


-   [Use Bulk Query](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-using-bulk-query.md)
-   [PK Chunking](https://developer.salesforce.com/docs/platform/api-asynch/guide/headers/async-api-headers-enable-pk-chunking.md)
-   [Walk Through a Bulk Query Sample](https://developer.salesforce.com/docs/platform/api-asynch/guide/code/asynch-api-code-curl-walkthrough.md)

