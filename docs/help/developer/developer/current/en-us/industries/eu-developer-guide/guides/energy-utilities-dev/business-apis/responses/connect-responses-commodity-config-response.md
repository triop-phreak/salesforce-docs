---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 883135ab2f924b7b864ad35124e1a6921d630373f1889930ef5ca8cc3223d84f
title: Commodity Config Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-commodity-config-response.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-commodity-config-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa72edd2513979de153b52bb38324a34c8562bbd8281ada8977d9b5732d5f9c3
products:
  - Energy and Utilities
---

# Commodity Config Response

Inspect the tariff comparison configuration payload, including attributes, catalogs, consumption parameters, and error details.

## JSON Example


```nolang

{
  "success": true,
  "attributes": [],
  "commodityCatalogList": [],
  "consumptionParamList": [],
  "errors": []
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`attributes`|[Tariff Attribute Details[]](connect-responses-tariff-attribute.md)|Tariff attributes used for comparison and configuration.|Optional|67.0|
|`commodityCatalogList`|[Commodity Catalog Details[]](connect-responses-commodity-catalog.md)|Catalog and category structure used by tariff comparison.|Optional|67.0|
|`consumptionParamList`|[Consumption Parameter Details[]](connect-responses-consumption-param.md)|Consumption parameters supported for comparison.|Optional|67.0|
|`errors`|Object[]|List of errors returned for invalid or incomplete requests.|Optional|67.0|
|`success`|Boolean|Indicates whether configuration retrieval succeeded.|Optional|67.0|

