---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86fbfca6ccef5085853a798a6f1d5f7f780f6b0cace25d85ca1f2e46335ee997
title: Rating Input Node
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-rating-input-node.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-input-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4537b89b2d6f6ab6015d977b20b8a2732393ccbc1fa4734295021cbeaf2d8f9
products:
  - Insurance
---

# Rating Input Node

Input representation of details of context node.

## JSON Example


```nolang
{
  "ratingInputs": [
    {
      "instanceKeys": [
        "AutoRoot"
      ],
      "productCode": "AUTOROOT",
      "attributes": {
        "Deductible": 1000
      }
    },
    {
      "instanceKeys": [
        "AutoRoot",
        "Audi"
      ],
      "productCode": "AUTO",
      "attributes": {
        "Mileage": 20000
      }
    },
    {
      "instanceKeys": [
        "AutoRoot",
        "Audi",
        "Tom"
      ],
      "productCode": "DRIVER",
      "attributes": {
        "DriverAge": 50,
        "DriverAccident": 0
      },
      "targetRecords": [
        "003xx000004WkvEAAS"
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|Map\<String, Object>|Map of additional fields that must be updated in the quote context.|Optional|63.0|
|`attributes`|Map\<String, Object>|Map of attributes key-value pairs that's used to determine pricing.|Optional|63.0|
|`instanceKeys`|String[]|List of instance keys for context path.|Required|63.0|
|`productCode`|String|Unique code to identify a product.|Required|63.0|
|`reusable`|Boolean|Indicate whether the node is reusable across multiple roots (`true`) or not (`false`).|Optional|66.0|
|`targetRecords`|String[]|List of target records.|Optional|63.0|

