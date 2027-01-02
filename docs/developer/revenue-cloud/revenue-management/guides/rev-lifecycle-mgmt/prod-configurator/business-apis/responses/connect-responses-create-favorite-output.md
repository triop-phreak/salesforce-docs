---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c56b3c0ffe1306a0bf7804254cc6565a5949a563d46c7850d6a69cdd86db3c9
title: Configuration Record Save
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-create-favorite-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-create-favorite-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dfe18475c01bb65106500970295e8832addfbf0c652c2f19c8ab1c0b0bda4a0
products:
  - Revenue Cloud
---

# Configuration Record Save

Output representation of the details of a saved configuration.

## JSON Example

This example shows a sample when the save operation is successful.


```nolang
{
  "errors": [],
  "id": "1Nyxx0000004CNYCA2"
}
```

This example shows a sample when the save operation has errors.


```nolang
{
  "errors": [{
  "code": "INTERNAL_SERVER_ERROR",
  "message": "INVALID_REFERENCEOBJECTID"
}]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configuration-list-error-response.md)|List of errors that contains a message and an error code.|Small, 63.0|63.0|
|`id`|String|ID of the configuration that's saved. This property isn't shown if the operation has errors.|Small, 63.0|63.0|

