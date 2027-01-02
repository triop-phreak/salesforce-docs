---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0f7ec3786605ac29a71293bea3c03023c73e29d530b07874c24624af1ef5065
title: Insurance Group Plan Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-group-plan-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cccade3ea61fb23c29f94560a099eea7c67712a0ce5534b4beef62c0bd6e10b
products:
  - Insurance
---

# Insurance Group Plan Input

Input representation for group census member plans and their coverages.

## JSON Example


```nolang
{
  "plans": {
    "values": [
      {
        "planId": "8ckxx000000000001",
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
              "planId": "8ckxx000000000002",
              "attributes": {
                "values": [
                  {
                    "attributeCode": "COVERAGE_TIER",
                    "attributeValue": "Employee Only"
                  }
                ]
              }
            },
            {
              "productCode": "01txx000000000001"
            }
          ]
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributes`|[Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-attribute-input.md)|Attributes for this plan or coverage. These values override plan-level default attribute values before they are sent to the [Salesforce CPQ ](https://www.salesforce.com/in/sales/cpq/what-is-cpq/) configurator for rule evaluation.|Optional|68.0|
|`coverages`|[Insurance Group Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.md)|Coverages that are associated with this plan.|Optional|65.0|
|`planId`|String|ID of the contract group plan or coverage.|Required|65.0|
|`productCode`|String|Insurance product code used for coverages when contract group plan ID isn't available. This parameter is valid only within the `coverages` property.|Optional|68.0|

