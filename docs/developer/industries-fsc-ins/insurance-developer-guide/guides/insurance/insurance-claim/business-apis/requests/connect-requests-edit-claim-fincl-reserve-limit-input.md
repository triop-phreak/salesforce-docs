---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89932a111518ced6a929231d6d84291a3f690fe2267204435e9f12961248e560
title: Edit Claim Financial Reserve Limit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-edit-claim-fincl-reserve-limit-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-edit-claim-fincl-reserve-limit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da59e9ef3f4a4cf3410823de906043690f02a00e85974ab9b0aac097b422db6b
products:
  - Insurance
---

# Edit Claim Financial Reserve Limit Input

Input representation for editing a claim reserve limit record.

## JSON Example


```nolang
{
  "changeDescription": "Increased the reserve limit for the current term.",
  "effectiveEndDate": "2026-12-31",
  "effectiveStartDate": "2026-01-01",
  "enforcementMode": "Block",
  "isActive": true,
  "name": "Product Loss Reserve Limit",
  "reserveAmount": 150000.00
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`change​Description`|String|Reason for editing the claim financial reserve limit. The description is saved in the claim financial reserve limit change log record created for the version.|Optional|68.0|
|`effectiveEnd​Date`|String|Date on which the reserve limit expires. The date must be in ISO 8601 `yyyy-MM-dd` format. You can't change this date after the reserve limit record has consumption details.|Optional|68.0|
|`effectiveStart​Date`|String|Date on which the reserve limit becomes effective. The date must be in ISO 8601 `yyyy-MM-dd` format. You can't change this date after the reserve limit record has consumption details.|Optional|68.0|
|`enforcement​Mode`|String|Specifies the action to take when the reserve limit is exceeded. Valid values are `Warning` and `Block`.|Optional|68.0|
|`isActive`|Boolean|Indicates whether the claim reserve limit is active (`true`) or not (`false`). You cannot deactivate a reserve limit with existing consumption.|Optional|68.0|
|`name`|String|Name of the claim financial reserve limit record.|Optional|68.0|
|`reserveAmount`|Double|Reserve limit amount. The amount can't be less than the amount already consumed.|Optional|68.0|

