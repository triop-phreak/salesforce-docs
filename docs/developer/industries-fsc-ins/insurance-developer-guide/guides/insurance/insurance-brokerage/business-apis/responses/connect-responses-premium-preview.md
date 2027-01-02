---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b219744eebd8db8e6810c7d18e541514728ca94772f8cad80c7bc98f7028742
title: Premium Preview Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-premium-preview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-premium-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 855a7461c8e73317496065fcf41866ff79e8e1cd6ac812fe347513f9dc50eef5
products:
  - Insurance
---

# Premium Preview Response

Output representation of the details of the draft-state premium preview results for an insurance policy, including per-node rolled-up amounts and any errors.

## JSON Example

This example shows a whole-policy preview success response when `references` is omitted.


```nolang
{
  "errors": [],
  "policyId": "0YTfiP000000FdNGBU",
  "results": [
    {
      "amounts": {
        "standardCommission": 0,
        "standardFee": 0,
        "standardPremium": 3000,
        "standardTax": 0,
        "termCommission": 0,
        "termFee": 0,
        "termPremium": 3000,
        "termTax": 0,
        "totalStandard": 3000,
        "totalTerm": 3000
      },
      "errors": [],
      "name": "Draft State Premium Dummy Policy -1",
      "recordId": "0YTfiP000000FdNGBU"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|Error details for the entire request, such as `NOT_FOUND`, batch-limit failures, or proration failures that stop the request. Shows `null` on success.|Small, 68.0|68.0|
|`policyId`|String|ID of the insurance policy the premium preview is computed for.|Small, 68.0|68.0|
|`results`|[Premium Preview Result []](connect-responses-premium-preview-result.md)|Per-node computed results in request order. When the `references` parameter is omitted or empty, this list contains a single entry for the policy root. All premium amounts are shown in this list. The response doesn’t include top-level total fields.|Small, 68.0|68.0|

