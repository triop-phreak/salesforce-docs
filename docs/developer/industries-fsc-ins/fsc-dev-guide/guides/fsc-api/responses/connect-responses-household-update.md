---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0adfe0ae8204c4327d54463ca10be89da09f537b0c4c5dc89c47b7e5c7b4cd33
title: Household Update Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-update.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36b40e0bda52ee17741f6600cd25544d4460e3d0a752880a7e8c907237b9b12e
products:
  - Financial Services
---

# Household Update Response

Output representation of the result of updating a household by adding members and relationships, including the household account ID and whether the operation succeeded.

## JSON Example


```nolang
{
  "householdAccountId": "001RO000002Kn4BYAS",
  "isSuccess": true,
  "errorMessage": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Error message when the operation fails.|Big, 68.0|68.0|
|`householdAccountId`|String|ID of the household account that's updated.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 68.0|68.0|

