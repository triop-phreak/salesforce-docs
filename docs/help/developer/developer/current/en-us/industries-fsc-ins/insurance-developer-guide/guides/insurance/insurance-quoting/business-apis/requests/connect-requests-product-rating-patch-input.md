---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a3abb117efd828c3ba6b03c340899d4639ec2bf4d46c69db0c5c5abda0dcaf5
title: Product Rating Patch Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-product-rating-patch-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-product-rating-patch-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af1411d1fd4052ad3a1a3a5342dbb98792bca71f06eacaeec5b2e617107dbb92
products:
  - Insurance
---

# Product Rating Patch Input

Input representation of product rating update details.

## JSON Example


```nolang
{
  "contextId": "a49103b233638b918217c74eced69220e534e160c3d3d35bc8cf6608515aeab3",
  "ratingOptions": {
    "executePricing": true,
    "executeConfigurationRules": false
  },
  "updatedNodes": [
    {
      "instanceKeys": [
        "AutoSilver",
        "BMW",
        "Tim1"
      ],
      "productCode": "driver",
      "attributes": {
        "DriverAccidentPoints": 1,
        "AgeFirstLicensed": 50,
        "DriverMVRPoints": 1
      },
      "targetRecords": [
        "003DR000002ov8NYAQ",
        "001DR000003avQCYAY"
      ]
    }
  ],
  "addedNodes": [
    {
      "instanceKeys": [
        "AutoSilver",
        "Tesla"
      ],
      "productCode": "auto",
      "attributes": {
        "Year": "2022",
        "Model": "Y"
      }
    },
    {
      "instanceKeys": [
        "AutoSilver",
        "Tesla",
        "collision1"
      ],
      "productCode": "collision",
      "attributes": {
        "Limit": 500,
        "Deductible": 1000
      }
    },
    {
      "instanceKeys": [
        "AutoSilver",
        "Tesla",
        "Driver1"
      ],
      "productCode": "driver",
      "attributes": {
        "DriverAccidentPoints": 5,
        "AgeFirstLicensed": 30,
        "DriverMVRPoints": 1
      },
      "targetRecords": [
        "003DR000002oxCfYAI",
        "001DR000003azdpYAA"
      ]
    },
    {
      "instanceKeys": [
        "AutoSilver",
        "Audi",
        "Collision2"
      ],
      "productCode": "collision",
      "attributes": {
        "Limit": 500,
        "Deductible": 1000
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addedNodes`|[Rating Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-input-node.md)[]|List of added nodes.|Optional|63.0|
|`additionalFields`|Map\<String, Object>|Map of additional fields that must be updated in the quote context.|Optional|63.0|
|`contextId`|String|Context ID.|Required|63.0|
|`deletedNodes`|[Rating Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-input-node.md)[]|List of deleted nodes.|Optional|63.0|
|`effectiveDate`|String|Date used to find the active pricing procedure for pricing. The default value is the current date.|Optional|63.0|
|`ratingDate`|String|Date that's used to find the active pricing procedure.|Optional|63.0|
|`ratingOptions`|[Rating Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-options-input.md)[]|Options for rating.|Optional|63.0|
|`updatedNodes`|[Rating Input Node](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-input-node.md)[]|List of updated nodes.|Optional|63.0|

