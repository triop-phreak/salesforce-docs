---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f98aff1d7d778e9a2fe48f74a712b167ed94fce702e0dd35bd549ece4d80f430
title: Limit Info Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/headers/headers-api-usage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/headers-api-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65d7e1782012b43a5a202ce4524da2b74e629ff90b479b38a55e06760f87b1fd
products:
  - Salesforce Platform
---

# Limit Info Header

This response header is returned in each request to REST API (except for calls to the Versions URI, `/`, which do not count towards your org’s limit). You can use the information to monitor API limits.

## Header Field Name and Values

-   **Field name**: `Sforce-Limit-Info`
-   **Field values**: `api-usage`—Specifies the daily API usage for the organization against which the call was made. The first number is the number of API calls used, and the second number is the API limit for the organization.

    The values returned in the header represent standard REST API limits and usage, except when calls are made using Salesforce Functions. Calls made using Salesforce Functions draw from a Functions-specific allocation.

-   **Example**: `Sforce-Limit-Info: api-usage=10018/100000; api-bursts=1/750` `Sforce-Limit-Info: api-usage=10018/100000`

**See Also**  


-   [*Salesforce Functions Guide*: Functions Limits](https://developer.salesforce.com/docs/platform/functions/guide/limits.html)

