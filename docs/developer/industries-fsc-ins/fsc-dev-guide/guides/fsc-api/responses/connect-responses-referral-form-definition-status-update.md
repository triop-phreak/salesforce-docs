---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6f7e74d48e205047426341f274fcacc39cd8fdeab496a827916120cf215b5be
title: Referral Form Definition Status Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-definition-status-update.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-definition-status-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fcb2422a59c716cf31d2284ed6b73d642afa342e8b039f8dc219d2ddc0630cf
products:
  - Financial Services
---

# Referral Form Definition Status Update

Output representation returned after a referral form configuration definition is activated or deactivated. The API response includes the definition ID, its new active state, the HTTP status, and the overall success flag.

## JSON Example


```nolang
{
  "success": true,
  "message": "Intake definition updated successfully",
  "httpStatus": 201,
  "definitionId": "a0X5g000000ABcD",
  "isActive": true
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`definitionId`|String|ID of the referral form configuration definition whose status was updated.|Big, 67.0|67.0|
|`httpStatus`|Integer|HTTP status code returned by the API for the request.|Big, 67.0|67.0|
|`isActive`|Boolean|Indicates whether the referral form configuration definition is activated (`true`) or deactivated (`false`).|Big, 67.0|67.0|
|`success`|Boolean|Indicates whether the status update was applied successfully (`true`) or not (`false`).|Big, 67.0|67.0|

