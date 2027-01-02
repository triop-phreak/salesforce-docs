---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 137fea26a2f0089b265a0d11345103d8241bb5d0a4ed0ae5b71f25851cfe66b0
title: Member Override Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-member-override-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-override-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58d5aff91615736b3f768151c69dfa8bf3bd2d15ff317e8a300a64b56a4c4063
products:
  - Insurance
---

# Member Override Input

Input representation of a single member override, including the member, product or quote line item, operation, and any overridden attributes.

## JSON Example


```nolang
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributes`|[Override Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-override-attribute-input.md)[]|List of overridden attributes to apply to the plan or coverage.|Optional|68.0|
|`memberId`|String|ID of the group census member that receives the override.|Optional|68.0|
|`operation`|String|Type of override operation. Valid values are `UPSERT` and `DELETE`.|Optional|68.0|
|`productId`|String|ID of the product associated with the coverage or plan being overridden.|Optional|68.0|
|`quoteLineItemId`|String|ID of the quote line item for which a coverage is updated or deleted.|Optional|68.0|

