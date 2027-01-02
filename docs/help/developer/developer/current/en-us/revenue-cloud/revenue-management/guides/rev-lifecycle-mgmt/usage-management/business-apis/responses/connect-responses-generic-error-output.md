---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ab34661543ecabba7b7a2060bc455ac20f6aeb91b3a5deb651cc8a64467c040
title: Generic Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-generic-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-generic-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b940e1b0266becba198e43ba36fc4416a60edf575c5941dc151452fe3043368
products:
  - Revenue Cloud
---

# Generic Error Details

Output representation of the error details encountered during the API request.

## JSON Example


```nolang
{
  "data": [],
  "error": {
    "errorCode": "INVALID_API_INPUT",
    "message": "Liable summary IDs cannot be null or empty."
  },
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Error code that represents the type of error.|Big, 67.0|67.0|
|`message`|String|Detailed error message that specifies the cause of failure.|Big, 67.0|67.0|

