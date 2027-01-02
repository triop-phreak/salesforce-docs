---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36e19384a8907840b4b5f72a5f2ef2e7644c0551914af7fbc4de9e529e6e1e01
title: Insurance Plans Eligibility Create Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-plans-eligibility-post-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-plans-eligibility-post-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07144982b2db1516a1232fc8e0c69da5bcee9934dda125ded426a4c1ace9d49c
products:
  - Insurance
---

# Insurance Plans Eligibility Create Context Input

Input representation for checking plan eligibility by creating a new context.

## JSON Example


```nolang
{
  "plans": {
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
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`plans`|[Insurance Group Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.md)|Contract group plans for initial eligibility validation.|Optional|66.0|

