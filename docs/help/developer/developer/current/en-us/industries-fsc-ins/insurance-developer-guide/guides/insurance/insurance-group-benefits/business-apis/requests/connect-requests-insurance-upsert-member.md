---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1863605aba1f50e87e0fdc92921517cbfbfffa21d725539162fb62be79a2b4f0
title: Insurance Upsert Member Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-upsert-member.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-upsert-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0dba83c3e1a472a55f257cf093f717a99c32110b54f68f15fdfa44adf1f4444
products:
  - Insurance
---

# Insurance Upsert Member Input

Input representation of a group census member and the additional field values to apply during an upsert operation.

## JSON Example


```nolang
{
  "memberId": "0YLxx0000004C92EAG",
  "fields": [
    {
      "key": "Status__c",
      "value": "Active"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|[Apex String](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-apex-string.md)[]|Key-value pairs that specify the additional field values to apply to the specified member.|Optional|68.0|
|`memberId`|String|Unique identifier of the member. This value associates the additional field values with the corresponding member.|Optional|68.0|

