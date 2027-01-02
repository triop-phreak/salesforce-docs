---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02f549f2cd1a08205cd254af4c3a9440334222eb97296015b0187744916b0c48
title: External Policy Coverage Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-external-policy-coverage-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-coverage-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e03bbca4692a26826444853711d69d6b07ad18de4dc802970d02948380da299e
products:
  - Insurance
---

# External Policy Coverage Input

Input representation of a coverage node for an external insurance policy.

## JSON Example


```nolang
{
  "instanceKey": "cov-medpay",
  "parentInstanceKey": "a-1",
  "productCode": "medPay",
  "attributes": [
    {
      "apiName": "Limit",
      "value": "50000"
    },
    {
      "apiName": "Deductible",
      "value": "500"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[External Policy Additional Field Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-additional-field-input.md)[]|Additional standard or custom field values for the insurance policy coverage record.|Optional|68.0|
|`attributes`|[External Policy Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-attribute-input.md)[]|List of attributes of the coverage.|Optional|68.0|
|`instanceKey`|String|Unique key that identifies this coverage within the request.|Required|68.0|
|`parentInstanceKey`|String|Instance key of the parent node. The coverage is associated with the insurance policy when this field is empty or omitted.|Optional|68.0|
|`productCode`|String|Unique product code of this coverage's child Product2 record.|Optional|68.0|

