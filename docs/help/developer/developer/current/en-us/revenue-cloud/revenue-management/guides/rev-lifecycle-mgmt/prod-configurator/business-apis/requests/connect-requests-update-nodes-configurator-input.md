---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e1d9c0d3c06922f8739c8e82a35858ab38c9cee6d979e9c4597097580f0be3b
title: Configurator Update Nodes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-update-nodes-configurator-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-update-nodes-configurator-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 084153333b78f714cc7c61398811e0ba2cffa4328276e15c7bf7c8758f8f88d6
products:
  - Revenue Cloud
---

# Configurator Update Nodes Input

Input representation of the request to update the nodes in a product configuration.

## JSON Example


```nolang
{
    "configuratorOptions": {
        "executePricing": true,
        "returnProductCatalogData": true,
        "qualifyAllProductsInTransaction": true,
        "validateProductCatalog": true,
        "validateAmendRenewCancel": true,
        "executeConfigurationRules": true,
        "addDefaultConfiguration": true
    },
    "qualificationContext": {
        "accountId": "001xx0000000001AAA",
        "contactId": "003xx00000000D7AAI"
    },
    "contextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
    "updatedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"],
            "updatedAttributes": {
                "Quantity": 5
            }
        }
    ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`updated​Nodes`|[Configurator Updated Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-updated-node-input.md)[]|List of the nodes to be updated.|Required|60.0|

