---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8eaefabfef267458690a85f4b2fe259a61252138ca8a8764cb85764134c7df6
title: Configurator Update Nodes (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-update-nodes.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-update-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c9c66fba52cc371a74d78e5a1462f6244286d16c4539d5a7d09feddc626bf7f
products:
  - Revenue Cloud
---

# Configurator Update Nodes (POST)

Update nodes in a product configuration.

## Resource


```nolang
/connect/cpq/configurator/actions/update-nodes
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/update-nodes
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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`updated​Nodes`|[Configurator Updated Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-updated-node-input.md)[]|List of the nodes to be updated.|Required|60.0|

## Response Body for POST

[Configurator Update Nodes](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-update-nodes-configurator-output.md)

