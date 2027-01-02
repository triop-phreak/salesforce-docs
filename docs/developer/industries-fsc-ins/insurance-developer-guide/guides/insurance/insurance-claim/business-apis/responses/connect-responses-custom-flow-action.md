---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd04f37d3790c8d4ae8b2db631b33f3d73fac0c3957c158b2db15ce97e4063c4
title: Claim Payment Detail Custom Flow Action Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-custom-flow-action.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-custom-flow-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8be5e6f3651c960d569738cf47aaa1d5dc3c8589f41a838f0b16fa247a840315
products:
  - Insurance
---

# Claim Payment Detail Custom Flow Action Item

Output representation of a custom flow action configured for a claim coverage payment detail status.

## JSON Example


```nolang
{
  "flowId": "2aFxx0000000001AAA",
  "apiName": "Cancel_Payment_Flow",
  "label": "Cancel Payment",
  "canRun": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiName`|String|API name of the flow. Returned only when the user can run the flow.|Big, 68.0|68.0|
|`canRun`|Boolean|Indicates whether the current user can run the flow (`true`) or not (`false`).|Big, 68.0|68.0|
|`flowId`|String|ID of the flow record configured as the custom action.|Big, 68.0|68.0|
|`label`|String|Label of the flow. Returned only when the user can run the flow.|Big, 68.0|68.0|
