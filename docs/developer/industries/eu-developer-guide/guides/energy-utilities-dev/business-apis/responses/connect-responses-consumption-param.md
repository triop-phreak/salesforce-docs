---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1588aa2f6e18c2cfb2b12d0bf1376f11e0436f60e4c55bbfdc092068dd60542
title: Consumption Parameter Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-consumption-param.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-consumption-param.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6207ef210139ddafb23f5ff1d61e249fa4116d4418e303046b6544dbbb3346b2
products:
  - Energy and Utilities
---

# Consumption Parameter Details

Inspect supported consumption parameter names, frequencies, and units used in tariff comparison.

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`acceptableUOMs`|String[]|Allowed units of measure for this consumption parameter.|Optional|67.0|
|`frequencyList`|String[]|Supported frequencies, such as Annual or Monthly.|Optional|67.0|
|`name`|String|Name of the consumption parameter.|Optional|67.0|
|`serviceType`|String|Service type associated with this parameter.|Optional|67.0|

