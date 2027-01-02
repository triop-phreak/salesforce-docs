---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d948d593082d1de070deeca933d3d70dcdc838f9ffd8a4956435ac72d0edfa71
title: Insurance Group Adjustment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-group-adjustment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-adjustment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e80ee6b2bc22545310b9e9049cdc54f3db830b39f3e1c818884e61febe42993
products:
  - Insurance
---

# Insurance Group Adjustment Input

Input representation of the optional flow and repricing settings used to submit a bulk mid-term adjustment request for a group census. The source group census is supplied as the `{censusId}` path parameter.

## JSON Example


```nolang
{
  "flowApiName": "Process_Group_Census_Member_Data",
  "shouldReprice": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowApiName`|String|API name of the custom flow to use for bulk member data processing for adjustment operations. If not specified, the default flow is used.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the API uses the premiums from the existing Group Census Member Plan records instead of recalculating them. The default value is `true`.|Optional|68.0|

