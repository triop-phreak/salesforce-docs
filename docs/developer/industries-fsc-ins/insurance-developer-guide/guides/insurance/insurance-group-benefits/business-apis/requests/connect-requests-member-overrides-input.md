---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a226316ef8d9854f5e92a2efa4150d11befa8db36de547234becaf356621e9e
title: Member Overrides Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-member-overrides-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-overrides-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e963eb44d8ad5881ae23ca6583c3a2ca914964529e667977f6fd875940a1bb3e
products:
  - Insurance
---

# Member Overrides Input

Input representation of the member overrides to upsert or clone on a root quote line item, including an optional context ID and target member IDs for clone operations.

## JSON Example


```nolang
{
  "contextId": "1cuxx0000004C92EAA",
  "overrides": [
    {
      "memberId": "0r6xx000000001aEAA",
      "operation": "UPSERT",
      "productId": "01txx0000004C92AAE",
      "quoteLineItemId": "0QLxx0000004CtoCAE",
      "attributes": [
        {
          "attributeId": "a0Axx0000004C92EAA",
          "attributeValue": "1500"
        }
      ]
    }
  ],
  "targetMemberIds": [
    "0r6xx000000002bEAA"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|Optional context ID if the UI already configured the overrides.|Optional|68.0|
|`overrides`|[Member Override Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-override-input.md)[]|List of member overrides to apply.|Optional|68.0|
|`targetMemberIds`|String[]|IDs of the group census members that receive the cloned override configuration. Use this property with the `action=clone` request parameter.|Optional|68.0|

