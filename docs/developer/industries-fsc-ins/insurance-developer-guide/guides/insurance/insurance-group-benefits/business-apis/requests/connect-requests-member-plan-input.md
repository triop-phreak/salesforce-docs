---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22d7d5693bf4eb9f7d9101a93eae89cc881e3ae672dd2ce46d3a907436be93ee
title: Member Plan Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-member-plan-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e690c31ecddc7104a24b60773465d3b11c7062119d26300545708f1ce334bd13
products:
  - Insurance
---

# Member Plan Input

Input representation of an insurance plan to add or update for a group census member.

## JSON Example


```nolang
{
  "contractGroupPlanId": "0gpxx0000000001AAA",
  "name": "Gold Tier Medical Plan",
  "attributes": [
    {
      "attributeCode": "COVERAGE_TIER",
       "attributeValue": "Family"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributes`|[Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-attribute-input.md)[]|Overridden attribute values to apply to this plan for the member.|Optional|68.0|
|`contractGroupPlanId`|String|ID of the contract group plan the member is being enrolled into. Specify this property for on-contract coverage. For off-contract coverage, use `productCode` and `rootProductCode` instead.|Optional|68.0|
|`groupCensusMemberId`|String|ID of the group census member the plan belongs to.|Optional|68.0|
|`id`|String|ID of an existing group census member plan. Specify this property when you update an existing plan.|Required to update plan|68.0|
|`name`|String|Name of the group census member plan.|Optional|68.0|
|`productCode`|String|Product code of the off-contract coverage when no contract group plan ID is supplied.|Optional|68.0|
|`rootProductCode`|String|Product code of the root product to which the off-contract coverage belongs.|Optional|68.0|

