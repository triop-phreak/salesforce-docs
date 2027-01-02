---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01c737cc3fa5b2e15565aca713d08dcfafb3f3036132c160a6941c4baba8243c
title: Verify Custom Chunking Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/function/verify-chunking-results.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/verify-chunking-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01cf5f5ad32c74136bfba2430ff638a16c03e044bd489aaf36498f27486ca723
products:
  - Data 360
---
# Verify Custom Chunking Results

After your search index has run and reached a Ready status, verify that your custom chunking function produced the expected chunks. Inspect the chunk data in Data Explorer and, optionally, validate search behavior by using a retriever and Prompt Builder.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| Permission Sets Needed                         |                                                        |
| ---------------------------------------------- | ------------------------------------------------------ |
| To verify custom chunking results in Data 360: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

## Prerequisites

- A search index that uses your custom chunking function and has run successfully, meaning Search Index Last Run Status is **Ready**.

**tip:** Chunking runs only on content that was successfully ingested into the source you selected for the search index. If you expected chunks from a document, for example, a PDF, but see none, verify that the document uploaded and ingested successfully into that data source before the search index ran. A failed or incomplete upload means there is no content for the function to chunk.

## View Chunked Data in Data Explorer

1. Open the search index record and note the Chunk Data Model Object name listed on the page.

2. In Data Explorer, select the appropriate data space, object type as Data Model Object, and the data model object name that corresponds to the chunk data model object from your search index.

3. Open a row to view the chunk data and confirm that text, sequence numbers, and citations match what your custom function is designed to produce. Check that each chunk retains the context you intended (for example, a section heading with its content, or a product name with its description). Contextually coherent chunks lead to more accurate search and AI retrieval.



## See Also

- [Query Code Extension Logs by Using Query Editor](https://developer.salesforce.com/docs/data/data-cloud-code-ext/query-logs-queryeditor.md)
- [Migrate Custom Function to Production](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-custom-function-to-production.md)
