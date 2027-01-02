---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93d9091b2ac8007b521c061393af3cb2c68be5cc090f41ce5ff86fb58d0f75ce
title: Configurator Delete Nodes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-delete-nodes-configurator-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-delete-nodes-configurator-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ac411675e10378720440a76a024a1dbcd9a2377b3eea7f1462831ed00bf22b
products:
  - Revenue Cloud
---

# Configurator Delete Nodes Input

Input representation of the request to delete nodes from a product configuration.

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
    "deletedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"]
        }
    ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`deleted​Nodes`|[Configurator Deleted Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-deleted-node-input.md)[]|List of the nodes to be deleted.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|

