---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 646998654a7c265fdad4ff0bdd4093d6fc692183af51b6c24133e90d9dc89b24
title: Download Provider (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-download-provider.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-download-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1689e1f201f2fa4a97c6964b5eceee743d4130471b46c76ecce823af8eb822d8
products:
  - Life Sciences
---

# Download Provider (POST)

Download Health Care provider data from an external system to a Salesforce org after a search is performed.

## Resource


```nolang
/connect/life-sciences/commercial/download-provider
```

## Available Version

66.0

## HTTP Methods

POST

## Properties

|Property Name|Type|Description|Required|Available Version|
|-------------|----|-----------|--------|-----------------|
|`country​Code`|String|The country code where the search was performed.|Required|66.0|
|`data​source`|String|The external data source, such as One Key.|Optional|66.0|
|`entity​Type`|String|The type of entity, such as individual or workplace.|Required|66.0|
|`external​Id`|String|The unique external ID from the search response.|Required|66.0|
|`in​Contract`|Boolean|Indicates whether the record is currently in contract.|Optional|66.0|

## Response Body for POST

[Download Provider Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-download-provider-output.md)

