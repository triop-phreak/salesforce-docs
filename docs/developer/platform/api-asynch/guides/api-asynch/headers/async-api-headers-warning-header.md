---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d146d4f84d75480510e68b34167d3877d61bb130468b5aaa2d68d6682c6e2401
title: Warning Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/headers/async-api-headers-warning-header.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-warning-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3057328ce394d95a4c43287ce7d39d21320018c92057f1fd2b8e9cd678164744
products:
  - Salesforce Platform
---

# Warning Header

This header is returned if there are warnings, such as the use of a deprecated version of the API.

## Header Field Name and Values

**Field name:** `Warning`

**Field values:**

-   `warningCode`
-   `warningMessage`

For warnings about deprecated API versions, the `warningCode` is 299.

**Example:** `Warning: 299 - "This API is deprecated and will be removed by Summer '22. Please see https://help.salesforce.com/articleView?id=000351312 for details."`

