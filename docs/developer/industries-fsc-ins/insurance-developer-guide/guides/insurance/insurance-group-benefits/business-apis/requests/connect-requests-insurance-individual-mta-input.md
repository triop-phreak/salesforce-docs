---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36f7d2d2adf417fa4bc8c68b8f6aab8a64b5db96d91946492dd771bc3fd8ce2a
title: Individual Mid-Term Adjustment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-individual-mta-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-individual-mta-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf99320ddaa721524dde5b4e68e1ec995bcee13c1f7e857e8b7c57cda398eefa
products:
  - Insurance
---

# Individual Mid-Term Adjustment Input

Input representation for applying a mid-term adjustment to a group census member's insurance policies.

## JSON Example


```nolang
{
  "flowName": "MyAdjustmentFlow",
  "plans": [
    "0gpp00000004C9wAAE"
  ],
  "shouldReprice": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of an optional custom flow to run as part of the mid-term adjustment. If you don't specify a value, the default flow is used.<br/>The default value is Process Group Census Member Data.|Optional|68.0|
|`plans`|String[]|IDs of the root contract group plans to adjust for the member. If not specified, the API adjusts every plan that the member is currently subscribed to.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the API uses the premiums from the existing Group Census Member Plan records instead of recalculating them. The default value is `true`.|Optional|68.0|

