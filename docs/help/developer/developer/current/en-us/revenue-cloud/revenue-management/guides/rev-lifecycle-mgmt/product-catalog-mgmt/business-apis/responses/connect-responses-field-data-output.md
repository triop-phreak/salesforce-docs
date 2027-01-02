---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39891b6650ca448d0ed708be43b9c4b037a0f7b865d1e997d63c4351ccf7f128
title: Field Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-field-data-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-field-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 434e5490a0dcf61d3175e9da8061b2cbc7812fc952a3aefe743e0152d3e17c07
products:
  - Revenue Cloud
---

# Field Data

Output representation of the field data.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode​ToErrorMap`|Map\<String, [Unit Of Measure Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-error-output.md)>|Error codes mapped to their details.|Small, 63.0|63.0|
|`fieldApiName`|String|Unique API Name of the field.|Small, 63.0|63.0|
|`isRounding​Applicable`|Boolean|Indicates whether data rounding is applicable to the decimal (`true`) or not (`false`).|Small, 63.0|63.0|
|`original​Value`|String|Original value of the field.|Small, 63.0|63.0|
|`rounded​Value`|String|Rounded field value that corresponds to the original value, if data rounding is applicable.|Small, 63.0|63.0|
|`unitOf​MeasureId`|String|ID of the unit of measure record that’s associated to the field.|Small, 63.0|63.0|

