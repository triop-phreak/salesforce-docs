---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58f8397794869d676159a51a952eef679cac65f5cdaed65445162a1181649329
title: Content Type Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/reference/bulk-api-2-0-content-type-header.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-content-type-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d39d16b779668c5ab51b9c633171ab35aa5839ec9dd6676293e6d7d01282a35
products:
  - Salesforce Platform
---

# Content Type Header

Use the `Content-Type` header to specify the format for your Bulk API 2.0 request. Set the value of this header to match the `contentType` of the body of your request.

## Header Field Name and Values

**Field name:** `Content-Type`

**Field values:**

-   `text/csv`
-   application/json
-   application/xml

**Example:** `Content-Type: application/json`

