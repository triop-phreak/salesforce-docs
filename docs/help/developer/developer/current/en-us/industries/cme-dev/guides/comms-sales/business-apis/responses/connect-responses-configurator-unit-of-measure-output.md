---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71ec936d818be332f4e8f92405554bcc70e3ba657a7811313a74c82a6df1ba02
title: Configurator Unit Of Measure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-configurator-unit-of-measure-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-unit-of-measure-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa3f086d79f00e6e1f2c4c651a2ef6d1724854f7c9c6a757392a07390822156
products:
  - Industry Solutions
---

# Configurator Unit Of Measure

Output representation of the details of the unit of measure record.

## JSON Example


```nolang
{
  "unitOfMeasure": {
    "id": "0hEXR00000000BJ2AY",
    "name": "Litres",
    "roundingMethod": "Down",
    "scale": 2,
    "unitCode": "Ltrs"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the unit of measure record.|Small, 63.0|63.0|
|`name`|String|Name of the unit of measure record.|Small, 63.0|63.0|
|`rounding​Method`|String|Rounding method associated with the unit of measure record.|Small, 63.0|63.0|
|`scale`|Integer|Scale associated with the unit of measure record.|Small, 63.0|63.0|
|`unitCode`|String|Unit code associated with the unit of measure record.|Small, 63.0|63.0|

