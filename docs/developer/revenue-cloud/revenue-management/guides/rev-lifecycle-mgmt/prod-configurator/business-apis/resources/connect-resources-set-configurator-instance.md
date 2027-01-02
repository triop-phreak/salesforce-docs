---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 331aae1eb15697571558f61bdbee518293fdfd43e02794362b8ad013c2a2c1dd
title: Configuration Set Instance (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-set-configurator-instance.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-set-configurator-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcc912c7c733d8c979e60e4cd97d7480a9f830d3389d8f222dec6c2bdd1a83d3
products:
  - Revenue Cloud
---

# Configuration Set Instance (POST)

Set a product configuration instance. This API is used in scenarios where the configuration instance is available in a different database than Salesforce and the product catalog management data is in Salesforce.

## Resource


```nolang
/connect/cpq/configurator/actions/set-instance
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/set-instance
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "configuratorOptions": {
    "addDefaultConfiguration": true,
    "executeConfigurationRules": true,
    "executePricing": false,
    "qualifyAllProductsInTransaction": false,
    "validateAmendRenewCancel": false,
    "validateProductCatalog": false
  },
  "contextMappingId": "11jEk000017YdyUIAS",
  "qualificationContext": {
    "accountId": "001DU000001nHUGYA2"
  },
  "transaction": "{\"Quote\":[{\"QuoteLineItem\":[{\"businessObjectType\":\"QuoteLineItem\",\"id\":\"qli_1\"},{\"businessObjectType\":\"QuoteLineItem\",\"id\":\"qli_2\"},{\"businessObjectType\":\"QuoteLineItem\",\"id\":\"qli_3\"},{\"businessObjectType\":\"QuoteLineItem\",\"id\":\"qli_4\"}],\"businessObjectType\":\"Quote\",\"id\":\"aJSdm0000003m3JGAQ\"}]}"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-options-input.md)|List of the configurator options to execute.|Optional|60.0|
|`context​MappingId`|String|ID of the context mapping record.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`transaction`|String|Transaction JSON payload representing an object in an external system that’s used to create a session.|Required|60.0|

## Response Body for POST

[Configuration Set Instance](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-set-configuration-instance-output.md)

