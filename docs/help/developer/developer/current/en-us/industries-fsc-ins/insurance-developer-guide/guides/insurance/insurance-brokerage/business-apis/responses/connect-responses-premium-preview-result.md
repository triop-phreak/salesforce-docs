---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52657ddfd02cec35912182024a5bd89529f7ca421b0b8ebdfac7383174068c9b
title: Premium Preview Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-premium-preview-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-premium-preview-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab74dad7914bfa2c31b1a39d34b70ace18ad22bdf139f52da740c8ab315a403d
products:
  - Insurance
---

# Premium Preview Result

Output representation of the rolled-up premium amounts or per-node errors for one policy-hierarchy node.

## JSON Example


```nolang
{
  "recordId": "0YTxx000000004rGAA",
  "errors": [],
  "name": "Draft State Premium Dummy Policy -1",
  "amounts": {
    "standardPremium": 2164,
    "standardFee": 25,
    "standardTax": 15,
    "standardCommission": 0,
    "totalStandard": 2204,
    "termPremium": 2164,
    "termFee": 25,
    "termTax": 15,
    "termCommission": 0,
    "totalTerm": 2204
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`amounts`|[Premium Preview Amounts](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-premium-preview-amounts.md)|Rolled-up standard and term premium amounts for this hierarchy node. Shows `null` when the node fails and errors are returned instead.|Small, 68.0|68.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|Per-node errors for this reference, such as `INVALID_API_INPUT` when the record isn’t in the policy hierarchy or `INSUFFICIENT_ACCESS`. `Null` when the node computed successfully. A per-node error doesn’t fail the entire request.|Small, 68.0|68.0|
|`name`|String|Name of the policy for which the premium amount is calculated.|Small, 68.0|68.0|
|`recordId`|String|ID of the policy-hierarchy node these amounts (or errors) belong to. Matches the requested reference, or the policy root when`references` is omitted.|Small, 68.0|68.0|

