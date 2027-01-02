---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ce8c73283f4507fc1274e292852958d9c5547935e6d7c504a8af1b8d63d02bc
title: Insurance Plans Eligibility Update Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-plans-eligibility-patch-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-plans-eligibility-patch-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbbc71e0ffc91b3730a242d7edc5ea95fc68d36eddee8f5e38debf3a2c0b8507
products:
  - Insurance
---

# Insurance Plans Eligibility Update Context Input

Input representation for checking plan eligibility by updating an existing context.

## JSON Example


```nolang
{
  "contextId": "42ce00ea6a44dcc0d308ba1ea7c4c9bb455bd14bb0405ff03dca1b5371c42cda",
  "addedPlans": {
    "values": [
      {
        "planId": "0rgIU0000002WZIYA2",
        "attributes": {
          "values": [
            {
              "attributeCode": "AGE_BAND",
              "attributeValue": "18-25"
            }
          ]
        },
        "coverages": {
          "values": [
            {
              "planId": "0rgIU0000002WZIYA2",
              "attributes": {
                "values": [
                  {
                    "attributeCode": "COVERAGE_TIER",
                    "attributeValue": "Employee Only"
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  },
  "deletedPlans": {},
  "updatedPlans": {}
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addedPlans`|[Insurance Group Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.md)|List of contract group plans to add to the member's enrollment for eligibility checking.|Optional|66.0|
|`contextId`|String|ID of the context.|Optional|66.0|
|`deletedPlans`|[Insurance Group Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.md)|List of contract group plans to remove from the member's enrollment.|Optional|66.0|
|`updatedPlans`|[Insurance Group Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.md)|List of contract group plans to update during member enrollment.|Optional|66.0|

