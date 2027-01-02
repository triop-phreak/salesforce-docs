---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3315e59a5082e27982b6ed7889fdf9b486e17c81605fe179b899b29fe6a701d1
title: Bulk API 2.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/bulk-api-2-0.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36f66b00fe32898778ab105bc8790b770ee04d00185d1c007f1b44284da62b83
products:
  - Salesforce Platform
---

# Bulk API 2.0

Perform ingest and query operations with Salesforce Bulk API 2.0. The REST-based Bulk API 2.0 provides a programmatic option to asynchronously insert, upsert, query, or delete large datasets in your Salesforce org. This API is enabled by default for Performance, Unlimited, Enterprise, and Developer Editions. The API Enabled permission must be enabled on the profile assigned to users accessing an org or data via the API.

-   **[How Requests Are Processed](https://developer.salesforce.com/docs/platform/api-asynch/guide/introduction/how-requests-are-processed.md)**  


    Bulk API 2.0 ingest jobs allow you to upload records to your org by using a CSV file representation. Bulk API 2.0 query jobs return records based on the specified query. A Bulk API 2.0 job specifies which object is being processed (for example, Account or Opportunity) and what type of action is being used (insert, upsert, update, or delete). You process a set of records by creating a job that contains one or more batches.

-   **[Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/api-asynch/quickstart/asynch-api-quickstart.md)**  


    Get up and running with Bulk API 2.0 by sending a few requests to Salesforce. This Quick Start takes you from setting up a basic environment to inserting, upserting, and querying records using Bulk API 2.0. Experience how to use Bulk API 2.0 via cURL in a free Salesforce Developer Edition org by authenticating and following the examples.

-   **[Bulk API 2.0 Ingest](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-ingest.md)**  


    With Bulk API 2.0, you can insert, update, upsert, or delete large data sets. Prepare a comma-separated value (CSV) file representation of the data you want to upload, create a job, upload job data, and let Salesforce take care of the rest within your org.

-   **[Bulk API 2.0 Query](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-query/query-bulk-api-2-0.md)**  


    Bulk query jobs enable asynchronous processing of SOQL queries. They’re designed to handle queries that return large amounts of data (2,000 records or more).

-   **[Headers](https://developer.salesforce.com/docs/platform/api-asynch/guide/reference/bulk-api-2-0-headers-intro.md)**  


    These are custom HTTP request and response headers that are used for Bulk API 2.0.

-   **[Limits](https://developer.salesforce.com/docs/platform/api-asynch/guide/introduction/bulk-common-limits.md)**  


    Learn about the importance of limits, and compare the limits and allocations of Bulk API 2.0 and Bulk API. For Bulk API 2.0, we simplified limits, which are available to clients via the REST API `/limits` endpoint.

-   **[Bulk API 2.0 Older Documentation](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-older-documentation.md)**  


    Find versions of the Bulk API 2.0 documentation released prior to Summer ’21 (API version 52.0).

-   **[Bulk API 2.0 End-of-Life Policy](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-end-of-life.md)**  


    See which Bulk API 2.0 versions are supported, unsupported, or unavailable.


