---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b899c86d31344806a3e277d1ece2661c284ec62898e5fa1b37d8a9e40486a642
title: Product Rating Post Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-product-rating-post-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-product-rating-post-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0317a203db8362b2e99cb9d967850be016b864101342473e9f083255a8df4ffd
products:
  - Insurance
---

# Product Rating Post Input

Input representation of the product rating details.

## JSON Example


```nolang
{
  "transactionType": "AutoTransactionType",
  "additionalFields": {
    "QuoteAccount": "001ZM000002ZNnBYAW"
  },
  "ratingOptions": {
    "executeConfigurationRules": false
  },
  "ratingInputs": [
    {
      "productCode": "auto",
      "instanceKeys": [
        "Auto1"
      ],
      "attributes": {
        "Make": "BMW",
        "AutoValue": "20000",
        "Year": "2024",
        "Model": "SUV"
      }
    },
    {
      "productCode": "comprehensive",
      "instanceKeys": [
        "Auto1",
        "Comprehensive"
      ],
      "attributes": {
        "Limit": "2000",
        "Deductible": "100"
      }
    }
  ],
  "rootProductCodes": [
    "auto-ECO1x",
    "auto-ECO2x"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|Map\<String, Object>|Map of additional fields that must be updated in the quote context.|Required if the generated context ID is used to issue a policy|63.0|
|`effectiveDate`|String|Date used to find the active pricing procedure for pricing. The default value is the current date.|Optional|63.0|
|`ratingInputs`|[Rating Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-input-node.md)[]|JSON that contains the attribute values of each context node.|Required|63.0|
|`ratingOptions`|[Rating Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-options-input.md)[]|Options for rating.|Optional|63.0|
|`rootProductCodes`|String []|Root product codes that are used with the `ratingInputs` to create rating result. The created rating result is used as request in the insurance product rating API.|Optional|66.0|
|`transactionType`|String|Name of the transaction processing type.|Required|63.0|

