---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aafef66956d6962959fe6f0cb489d5114f2165585ac943714e7e4dc4fb6b3f6e
title: Configuration Load Instance Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-load-configuration-instance-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-load-configuration-instance-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ace543bce9f85e75af5411f4664770205767fcabf1a6a9b9605060c28e6c10e
products:
  - Revenue Cloud
---

# Configuration Load Instance Input

Input representation of the request to load a product configuration instance.

## JSON Example


```nolang

{
    "configuratorOptions": 
      {
        "addDefaultConfiguration": true,
        "executeConfigurationRules": true,
        "executePricing": true,
        "qualifyAllProductsInTransaction": true,
        "validateAmendRenewCancel": true,
        "validateProductCatalog": true
    },
    "qualificationContext": {
        "accountId": "001DU000001nHUGYA2"
    },
    "transactionId": "0Q0DU0000000XoN0AU"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-options-input.md)|List of the configurator options to execute.|Optional|60.0|
|`context​Mapping​Id`|String|ID of the context mapping record.|Optional|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`transaction​Id`|String|Transaction ID of the header entity that’s used to create a session. For example, a Quote or an Order.|Required|60.0|

