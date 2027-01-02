---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a70334cf68c41bfb486a5cf08d6b1c3310d9b49d5bd5163c4953c1e80cfade8
title: Content Type Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/headers/async-api-headers-content-type.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-content-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cf521326a8f790fac95d3aaea386b2a84e1e388dd4e27919c9905ec047029b0
products:
  - Salesforce Platform
---

# Content Type Header

Use the Content Type header to specify the format for your request and response. Set the value of this header to match the `contentType` of the job you’re working with.

For jobs with a `contentType` of CSV, XML is used as the response format except in the case of bulk query results, which are returned in CSV. To ensure that you retrieve responses in JSON, create a job with a `contentType` of JSON and use JSON for your batch payloads. To ensure that you retrieve responses in XML, create a job with a `contentType` of XML or CSV, and use the same format for your batch payloads.

If the job’s `contentType` is unavailable, for example, when you create a job or when you submit a request with a bad job ID, the response respects the value of this header. If this header isn’t included, the response defaults to XML.

## Header Field Name and Values

**Field name:** `Content-Type`

**Field values:**

-   `application/json` (JSON is the preferred format.)
-   `application/xml` (XML is the preferred format.)
-   `text/csv` (CSV is the preferred format. Except for bulk query results, responses are returned in XML.)

**Example:** `Content-Type: application/json`

