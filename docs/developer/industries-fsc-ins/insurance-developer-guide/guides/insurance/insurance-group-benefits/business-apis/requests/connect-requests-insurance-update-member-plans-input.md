---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 173bd34427dc57d227b3244f491f12185851ceb9fde8aeef5b2c6a1eb67c37d1
title: Insurance Update Member Plans Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-update-member-plans-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-update-member-plans-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1e4198f3c0055b8d12e5db5299bd85cbea50093efbd0758e33f382dda84415d
products:
  - Insurance
---

# Insurance Update Member Plans Input

Input representation for updating the plans that are associated with a census member.

## JSON Example


```nolang
{
  "addedPlans": {
    "values": [
      {
        "contractGroupPlanId": "0rgSG0000000e8jYAA"
      },
      {
        "contractGroupPlanId": "0rgSG0000000eALYAY"
      }
    ]
  },
  "upsertedPlans": {
    "contractGroupPlanId": "0rgxx00000000OEAAY",
    "attributes": {
      "values": [
        {
          "attributeCode": "Deductible",
          "attributeValue": "0"
        }
      ]
    }
  },
  "deletedPlans": {
    "values": [
      "0rgSG0000000eALYAY",
      "0rgSG0000000e8jYAA"
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addedPlans`|[Group Census Member Plan Input[]](connect-requests-group-census-member-plan-input.md)|List of plans to add to the member.|Optional|65.0|
|`deletedPlans`|String[]|List of group census member plan IDs to delete.|Optional|65.0|
|`upsertedPlans`|[Group Census Member Plan Input[]](connect-requests-group-census-member-plan-input.md)|List of existing member plans to update or add if they don't exist, including attribute-level changes to plans the member already has.|Optional|65.0|

