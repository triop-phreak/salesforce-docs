---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bc5536fd0264a3bdee55058d7a2e38db2623f1c9e0bb9d8f8da845a71792a17
title: Get Tariff Configurations (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/resources/connect-resources-eu-tariff-configs.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-eu-tariff-configs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eb2620e2e6aaaef67fd90c9827b738c36546f10e87ad1fdf7f36bef3ccb1ae8
products:
  - Energy and Utilities
---

# Get Tariff Configurations (GET)

Retrieve tariff comparison configuration metadata, including attributes, catalogs, and consumption parameters.

## Resource


```nolang
/connect/eu-sales/tariff-configs
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/eu-sales/tariff-configs
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

67.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`catalogCode`|String|Catalog code used to scope returned tariff configuration data.|Optional|67.0|
|`categoryCode`|String|Category code used to narrow tariff configuration results.|Optional|67.0|
|`includeAttributes`|Boolean|When true, includes tariff attribute metadata in the response.|Optional|67.0|
|`serviceType`|String|Service type filter, such as Electricity or Gas.|Optional|67.0|

## Response Body for GET

[Commodity Config Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/responses/connect-responses-commodity-config-response.md)

