---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 076459cde1c6b9afb244dd094d649fbbdd330574f81d78771c0c4e6ee33dbdd3
title: Bulk API Query
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-bulk-query-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-bulk-query-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 354ca5cfa4c203dcdd0b481fae566d4974acb025f02d0b2da28dd945d18b7002
products:
  - Salesforce Platform
---

# Bulk API Query

Use bulk query to efficiently query large data sets and reduce the number of API requests. A bulk query can retrieve up to 15 GB of data, divided into 15 files of 1 GB each. The data formats supported are CSV, XML, and JSON.

Bulk API query limits are described in [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm) in the *Salesforce Developer Limits and Allocations Quick Reference*

-   **[How Bulk Queries Are Processed](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-bulk-query-processing.md)**  


    The bulk query workflow begins when you create a bulk query job and add one or more batches to the query job. When a bulk query is processed, Salesforce attempts to execute the query. If the query doesn’t execute within the standard 2-minute timeout limit, the job fails and a QUERY_TIMEOUT error is returned. In this case, rewrite a simpler query, and resubmit the batch.

-   **[Use Bulk Query](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-using-bulk-query.md)**  


    When you add a batch to a bulk query job, the Content-Type in the header for the request must be `text/csv`, `application/xml`, or `application/json`, depending on the content type specified when the job was created. The actual SOQL statement supplied for the batch is in plain text format.

-   **[PK Chunking](https://developer.salesforce.com/docs/platform/api-asynch/guide/headers/async-api-headers-enable-pk-chunking.md)**  


    Use the primary key (PK) chunking request header to enable automatic PK chunking for a bulk query job. PK chunking splits bulk queries on large tables into chunks based on the record IDs, or primary keys, of the queried records.

-   **[Walk Through a Bulk Query Sample](https://developer.salesforce.com/docs/platform/api-asynch/guide/code/asynch-api-code-curl-walkthrough.md)**  


    This code sample uses cURL to query several account records.

-   **[Walk Through a Bulk Query Sample Using PK Chunking](https://developer.salesforce.com/docs/platform/api-asynch/guide/code/asynch-api-code-curl-walkthrough-pk-chunking.md)**  


    This code sample uses cURL to perform a bulk query with PK chunking enabled on several account records.


