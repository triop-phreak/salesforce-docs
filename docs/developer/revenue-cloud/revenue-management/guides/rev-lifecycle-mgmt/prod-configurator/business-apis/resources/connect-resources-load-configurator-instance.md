---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b55523bf722aba499703de2d3e8bd5a4539534d60cbe71aa92a60edbd73bf349
title: Configuration Load Instance (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-load-configurator-instance.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-load-configurator-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afa2dc4071259d1e50e571ba2e36586e1ca6b28e196b225e5b1a7b0530bb0c8c
products:
  - Revenue Cloud
---

# Configuration Load Instance (POST)

Create a session for the product configuration instance using the transaction ID. Get the session ID that includes the results of actions, such as configuration rules, qualification rules, and pricing management.

## Resource


```nolang
/connect/cpq/configurator/actions/load-instance
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/load-instance
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-options-input.md)|List of the configurator options to execute.|Optional|60.0|
|`context​Mapping​Id`|String|ID of the context mapping record.|Optional|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`transaction​Id`|String|Transaction ID of the header entity that’s used to create a session. For example, a Quote or an Order.|Required|60.0|

## Response Body for POST

[Configuration Load Instance](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-load-configuration-instance-output.md)

