---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e4bdc010c84eeb1068e017f1f6ccf34e3ce78b81a574b75a4bdf5d54e191ba6
title: Process Member Benefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-process-member-benefits.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-process-member-benefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5245738868b39a05dea867193f0e9ce231d4fe48c2775de66783ea51604cf9f
products:
  - Loyalty Management
---

# Process Member Benefit

Process the benefit action associated with the benefit that is assigned to a loyalty program member.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processMemberBenefitAction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`MemberBenefitId`|ID|Required. ID of the member associated with the benefit.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{ 
      "MemberBenefitId":"0lMxx0000A000001EAA"
   }]
}
```

**Sample Response**


```nolang
{
   "actionName":"executeMemberBenefit",
   "errors":null,
   "isSuccess":true,
}
```

