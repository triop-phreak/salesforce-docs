---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6a3c881ea550342196af73554226ba54f2757b5abfdf9fc1f4073f0ff303bdf
title: Configuration Set Instance Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-set-configuration-instance-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-set-configuration-instance-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b531c174d09dc836de85d35a2c0a3836a8c6b12172942e6124552863bd4570c
products:
  - Revenue Cloud
---

# Configuration Set Instance Input

Input representation of the request to set a product configuration instance.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-options-input.md)|List of the configurator options to execute.|Optional|60.0|
|`context​MappingId`|String|ID of the context mapping record.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`transaction`|String|Transaction JSON payload representing an object in an external system that’s used to create a session.|Required|60.0|

