---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7775558ca0b1209210512e210b5f4b5b0d2a520bee48c86cf1b71a999f68cad
title: Referral Form Configuration Definition Delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-management-delete-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-management-delete-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd3832de4a3d11e47bf204158f4ffb31a27db384a37de5f5d6f54bee66f121c9
products:
  - Financial Services
---

# Referral Form Configuration Definition Delete

Output representation of the details after a referral form configuration definition is deleted. The API response includes the deleted definition ID, the HTTP status, a message, and the overall success flag.

## JSON Example


```nolang
{
  "success": true,
  "httpStatus": 200,
  "message": "Definition deleted successfully",
  "deletedDefinitionId": "a0X5g000000ABcD"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`deletedDefinitionId`|String|ID of the referral form configuration definition that's deleted.|Big, 67.0|67.0|
|`httpStatus`|Integer|HTTP status code that the API returns.|Big, 67.0|67.0|
|`message`|String|Human-readable message that describes the API behavior.|Big, 67.0|67.0|
|`success`|Boolean|Indicates whether the record is deleted successfully (`true`) or not (`false`).|Big, 67.0|67.0|

