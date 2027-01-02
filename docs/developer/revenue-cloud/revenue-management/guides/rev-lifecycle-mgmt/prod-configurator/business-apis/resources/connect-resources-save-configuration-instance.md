---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c07b7d7fab26642cf9481130cc50c5d738622647584ad6073fa3aa6b2d0882e3
title: Configuration Save Instance (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-save-configuration-instance.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-save-configuration-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 755b67b65c8d02245d97e0756c6a5739fca050b481e27e74c0826b6a0a9bed0d
products:
  - Revenue Cloud
---

# Configuration Save Instance (POST)

Save a configuration instance after a successful product configuration.

Use the Configuration Save Instance API to save the changes to the source after a successful configuration. For example, save changes to the quote line item of a product, which is the source used to load the configuration.

## Resource


```nolang
/connect/cpq/configurator/actions/save-instance
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/save-instance
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang

{
"contextId": "008d27d7-e004-4906-a949-ee7d7c323c77"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|Transaction context ID of the product configuration instance that’s to be saved.|Required|60.0|

## Response Body for POST

[Configuration Save Instance](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-save-configuration-instance-output.md)

