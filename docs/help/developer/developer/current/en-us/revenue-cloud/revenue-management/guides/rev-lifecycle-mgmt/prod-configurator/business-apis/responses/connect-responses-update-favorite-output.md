---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 455872a8f4f208837cef602c8eb73deae8c445f67558269e94c54b219c48994a
title: Configuration Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-update-favorite-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-update-favorite-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73a941d0525d1e830c5ffd103beee22cd5c8a138e370db507cec06f56feedfb0
products:
  - Revenue Cloud
---

# Configuration Update

Output representation of the details of the updated configuration.

## JSON Example

This example shows a sample when the update operation is successful.


```nolang
{
  "errors": [],
  "success": true
}
```

This example shows a sample when the update operation has errors.


```nolang
{
  "errors": [
    {
      "code": "INTERNAL_SERVER_ERROR",
      "message": "INVALID_REFERENCEOBJECTID"
    }
  ],
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configuration-list-error-response.md)|List of errors that contains a message and an error code.|Small, 63.0|63.0|
|`success`|Boolean|Indicates whether the update operation is successful (`true`) or not (`false`)|Small, 63.0|63.0|

