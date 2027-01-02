---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2523d4ac991ffb74ad00325f3808e0a0abd1f2c0b2ae47f8d29d6c0646782d49
title: Insurance Contract Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-contract-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5670b1412e61767ffd7049f5a7ca879dae66254f99aa8bd3d511b8f0e942016a
products:
  - Insurance
---

# Insurance Contract Item Input

Input representation of the details, such as object, product path, and field values to extend a contract when issuing it from a quote.

## JSON Example


```nolang
{
  "entity": "ContractGroupPlan",
  "productPath": "dentalBasic",
  "fields": {
    "data": [
      {
        "key": "EnrollmentEndDate",
        "value": "2025-12-31"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`entity`|String|API name of the object to apply the additional field values to, such as Contract, InsuranceContract, or ContractGroupPlan.|Optional|68.0|
|`fields`|[Apex String](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-apex-string.md)[]|List of key-value pairs that represent the fields and their values for the entity.|Optional|68.0|
|`productPath`|String|Product path that identifies where in the contract structure the additional fields apply.|Optional|68.0|

