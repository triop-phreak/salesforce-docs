---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5835a45dabb6941aa2597d9d935e05d5dcb9832c56d1850a820059c245d6b4a
title: Configuration Get Instance (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-get-configurator-instance.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-configurator-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d059de495d949ded74fa3b872162f552c621017370f55520d6ffbc57f137130
products:
  - Revenue Cloud
---

# Configuration Get Instance (POST)

Fetch the JSON representation of a product configuration. Use the response to display the details of the product configuration instance on the Salesforce user interface, or save the product configuration instance to an external system.

## Resource


```nolang
/connect/cpq/configurator/actions/get-instance
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/get-instance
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
|`contextId`|String|Transaction context ID of the product configuration instance that’s to be fetched.|Required|60.0|

## Response Body for POST

[Configuration Get Instance](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-get-configuration-instance-output.md)

