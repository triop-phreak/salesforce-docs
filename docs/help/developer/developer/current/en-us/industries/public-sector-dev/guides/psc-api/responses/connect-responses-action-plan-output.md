---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68da02346ce2c8a21f8dd049d8eaced1f18ad2a8465aebcf09309a3fb7b84c00
title: Action Plan Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-action-plan-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-action-plan-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bf581960020ba5633c7969ea29b011488f8410c41fa335aff9e87d689361e49
products:
  - Public Sector
---

# Action Plan Output

Output representation of an Action Plan record.

## JSON Example


```nolang
{
   "statusCode":"200",
   "actionPlanId":"1stTP000000000aYAA",
   "message":"Action plan created successfully",
   "isSuccess":true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionPlanId`|String|ID of the created action plan.|Small, 57.0|57.0|
|`isSuccess`|Boolean|Indicates whether the create request is successful (`true`) or not (`false`).|Small, 57.0|57.0|
|`message`|String|Message of the request that provides information about the request execution status.|Small, 57.0|57.0|
|`statusCode`|String|Status code of the create request.|Small, 57.0|57.0|

