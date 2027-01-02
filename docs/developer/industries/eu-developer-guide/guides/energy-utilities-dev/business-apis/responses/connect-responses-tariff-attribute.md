---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2aae3cc450e82c784111ea641a3c9d81ebdbffc4097f76a102e1f5857833fc1
title: Tariff Attribute Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-tariff-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-tariff-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faf4e4add9e11e41ac4eceda7cab92224aac8b3d9a8c3c02a3f19db2d5f07873
products:
  - Energy and Utilities
---

# Tariff Attribute Details

Review tariff attribute definitions, accepted values, and mapping metadata used by tariff comparison.

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`acceptableUOMs`|String[]|Allowed units of measure for this attribute.|Optional|67.0|
|`acceptableValues`|String[]|Allowed values for the attribute.|Optional|67.0|
|`applicableServiceType`|String[]|Service types for which this attribute is applicable.|Optional|67.0|
|`isMandatory`|Boolean|Indicates whether the attribute is required.|Optional|67.0|
|`isPriceImpacting`|Boolean|Indicates whether the attribute affects pricing.|Optional|67.0|
|`label`|String|Display label for the attribute.|Optional|67.0|
|`mappings`|[Tariff Attribute Mapping Details[]](connect-responses-tariff-attribute-mapping.md)|Mapping metadata for this attribute.|Optional|67.0|
|`productAttributeCode`|String|Attribute code as defined in PCM.|Optional|67.0|
|`type`|String|Applicable attribute type.|Optional|67.0|

