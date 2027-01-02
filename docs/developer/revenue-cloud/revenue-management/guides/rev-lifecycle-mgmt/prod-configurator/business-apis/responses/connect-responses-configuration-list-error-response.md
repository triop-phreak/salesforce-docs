---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2528d4f1f05825a2f3513c9511de3700a39129b9a50c7765ddee8a548ac49fbc
title: Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configuration-list-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configuration-list-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17e0319d2839142d5b19b4bdeba8d3b8ccc10aa5848739447ee134ce28fc9045
products:
  - Revenue Cloud
---

# Error Response

Output representation of the details of the error.

## JSON Example


```nolang
{
  "errors": [
    {
      "code": "BAD_REQUEST",
      "message": "MISSING_REFERENCEOBJECTID"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code of the error.|Small, 63.0|63.0|
|`message`|String|Description of the error.|Small, 63.0|63.0|

