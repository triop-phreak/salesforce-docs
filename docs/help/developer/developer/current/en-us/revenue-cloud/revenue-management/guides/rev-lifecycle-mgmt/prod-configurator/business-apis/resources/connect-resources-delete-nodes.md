---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24cf1da674c7cb4fd82a1e84f039d9d48f30c52bab764853be13c5fb6897295d
title: Configurator Delete Nodes (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-delete-nodes.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-delete-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb81d53c4c5d87d72466236fb547f692e80f5c6dfbeab512403b8bb391fd95ad
products:
  - Revenue Cloud
---

# Configurator Delete Nodes (POST)

Delete nodes from a product configuration.

## Resource


```nolang
/connect/cpq/configurator/actions/delete-nodes
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/delete-nodes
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
    "deletedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"]
        }
    ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`deleted​Nodes`|[Configurator Deleted Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-deleted-node-input.md)[]|List of the nodes to be deleted.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|

## Response Body for POST

[Configurator Delete Nodes](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-delete-nodes-configurator-output.md)

