---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9f2adac725deb2d564c614aab69a5cb0cdf2289efef678dcb200cc1528b62ff
title: Batch Retry Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/headers/async-api-headers-disable-batch-retry.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-disable-batch-retry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 461328098bf61d2e818faf16e1808bef4a5a11e0cd6c604d066ae22cdccef677
products:
  - Salesforce Platform
---

# Batch Retry Header

Use `Sforce-Disable-Batch-Retry` to disable retries on unfinished batches.

When you create a bulk job, the Batch Retry request header lets you disable retries for unfinished batches included in the job. Use this header to limit the batch processing time for batches that consistently time out.

## Header Field Name and Values

**Field name:** `Sforce-Disable-Batch-Retry`

**Field values:**

-   `TRUE`. Unfinished batches in this job aren’t retried.
-   `FALSE`. Unfinished batches in this job are retried the standard number of times (15 for bulk queries and 10 for bulk uploads). If the header isn’t provided in the request, this is the default value.

**Example:** `Sforce-Disable-Batch-Retry: TRUE`

